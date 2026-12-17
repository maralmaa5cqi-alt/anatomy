export interface BackgroundPreset {
  id: string;
  nameMn: string;
  nameEn: string;
  hex: string;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  { id: 'slate-light', nameMn: 'Цайвар саарал', nameEn: 'Arctic Gray', hex: '#F1F5F9' },
  { id: 'pure-white', nameMn: 'Цэвэр цагаан', nameEn: 'Pure White', hex: '#FFFFFF' },
  { id: 'warm-ivory', nameMn: 'Дулаан цайвар', nameEn: 'Warm Ivory', hex: '#F5F2EB' },
  { id: 'deep-slate', nameMn: 'Шөнийн хөх', nameEn: 'Midnight Navy', hex: '#0F172A' },
  { id: 'obsidian', nameMn: 'Гүн хар', nameEn: 'Obsidian', hex: '#090D16' },
  { id: 'deep-teal', nameMn: 'Гүн номин', nameEn: 'Deep Emerald', hex: '#0C1F1D' },
];

export function isDarkColor(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  // Relative perceptual luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.52;
}

const processedImageCache = new Map<string, string>();

/**
 * Flood-fills exterior background pixels (either bright off-white paper or pure black void)
 * from image borders and open background seeds so both main anatomy images share any
 * user-selected background color cleanly.
 */
export async function processTransparentImage(
  src: string,
  keyMode: 'light' | 'dark'
): Promise<string> {
  const cacheKey = `${keyMode}:${src}`;
  const cached = processedImageCache.get(cacheKey);
  if (cached) return cached;

  const img = await loadImage(src);
  const width = img.naturalWidth || img.width;
  const height = img.naturalHeight || img.height;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return src;

  ctx.drawImage(img, 0, 0, width, height);
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const total = width * height;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);

  const matchesBg = (idx: number): boolean => {
    const p = idx * 4;
    const r = data[p];
    const g = data[p + 1];
    const b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (keyMode === 'dark') {
      return max < 22;
    }
    // Neutral bright paper background (protects warm cream bones & interior skin)
    return min > 224 && max - min < 22;
  };

  // Use a preallocated Int32Array queue for fast, GC-free BFS
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const trySeed = (x: number, y: number) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const idx = y * width + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (matchesBg(idx)) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed all 4 borders
  for (let x = 0; x < width; x++) {
    trySeed(x, 0);
    trySeed(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    trySeed(0, y);
    trySeed(width - 1, y);
  }

  // Extra interior background seeds for gaps between limbs/ribs/vertebrae on the exploded poster
  if (keyMode === 'light') {
    const interiorSeeds: [number, number][] = [
      [0.24, 0.14],
      [0.33, 0.20],
      [0.72, 0.18],
      [0.64, 0.21],
      [0.65, 0.30],
      [0.49, 0.27],
      [0.54, 0.29],
      [0.42, 0.38],
      [0.58, 0.38],
      [0.44, 0.44],
      [0.56, 0.44],
      [0.35, 0.65],
      [0.65, 0.65],
      [0.23, 0.72],
      [0.49, 0.74],
      [0.60, 0.74],
      [0.37, 0.84],
      [0.63, 0.84],
    ];
    for (const [fx, fy] of interiorSeeds) {
      trySeed(Math.round(fx * width), Math.round(fy * height));
    }
  } else {
    // Seed dark gaps between the 9 standing figures
    for (let i = 1; i <= 8; i++) {
      trySeed(Math.round((i / 9) * width), Math.round(0.06 * height));
      trySeed(Math.round((i / 9) * width), Math.round(0.94 * height));
    }
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % width;
    const y = (idx - x) / width;

    if (x > 0) trySeed(x - 1, y);
    if (x + 1 < width) trySeed(x + 1, y);
    if (y > 0) trySeed(x, y - 1);
    if (y + 1 < height) trySeed(x, y + 1);
  }

  // Apply transparency + 1px soft feathering on foreground boundary pixels
  for (let idx = 0; idx < total; idx++) {
    if (isBg[idx]) {
      data[idx * 4 + 3] = 0;
    } else {
      const x = idx % width;
      const y = (idx - x) / width;
      let bgNeighbors = 0;
      if (x > 0 && isBg[idx - 1]) bgNeighbors++;
      if (x + 1 < width && isBg[idx + 1]) bgNeighbors++;
      if (y > 0 && isBg[idx - width]) bgNeighbors++;
      if (y + 1 < height && isBg[idx + width]) bgNeighbors++;
      if (bgNeighbors > 0) {
        const p = idx * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const edgeNeutral =
          keyMode === 'dark'
            ? Math.max(r, g, b) < 42
            : Math.min(r, g, b) > 205 && Math.max(r, g, b) - Math.min(r, g, b) < 28;
        if (edgeNeutral) {
          data[p + 3] = Math.round(255 * (1 - bgNeighbors * 0.18));
        }
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  const resultUrl = canvas.toDataURL('image/png');
  processedImageCache.set(cacheKey, resultUrl);
  return resultUrl;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

export type AtlasId = 'exploded' | 'lineup';

export type OverlayVisibility = 'labels' | 'boxes' | 'clean';

export type WorkspaceMode = 'explore' | 'quiz';

export type ActiveSection = 'home' | 'atlas' | 'catalog' | 'purpose' | 'quiz';

export type Language = 'mn' | 'en';

export type ThemeId =
  | 'sky-light'
  | 'warm-sand'
  | 'midnight-dark'
  | 'emerald-dark'
  | 'violet-slate';

export type ExplanationDepth = 'simple' | 'detailed';

export interface HotspotRect {
  /** Left position in % (0-100) relative to image width */
  x: number;
  /** Top position in % (0-100) relative to image height */
  y: number;
  /** Width in % (0-100) relative to image width */
  w: number;
  /** Height in % (0-100) relative to image height */
  h: number;
  /** Whether this rect covers a printed label/name or the anatomical illustration */
  kind: 'label' | 'organ';
}

export interface OrganMetric {
  label: string;
  value: string;
}

export interface PosterCardOverlay {
  x: number;
  y: number;
  w: number;
  h: number;
  titleMn: string;
  shortDescMn: string;
}

export interface PosterStaticPlate {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  titleMn: string;
  linesMn: string[];
  align?: 'left' | 'center';
  targetOrganId?: string;
}

export interface OrganEntry {
  id: string;
  atlasId: AtlasId;
  order: number;
  nameMn: string;
  shortNameMn?: string;
  systemMn: string;
  accentColor: string;
  summaryMn: string;
  functionsMn: string[];
  factsMn: string[];
  metrics: OrganMetric[];
  healthTipMn: string;
  connectedIds: string[];
  /** IDs of detailed organ diagrams (from the 14 attached organ images) */
  detailDiagramIds: string[];
  /** Label tag coordinates (percentage of image) for floating Mongolian name badge */
  tagPosition: {
    x: number;
    y: number;
    align?: 'left' | 'center' | 'right';
  };
  /** Optional Mongolian card replacing English text directly on the poster */
  posterCard?: PosterCardOverlay;
  /** Clickable regions on the image */
  hotspots: HotspotRect[];
}

export interface DiagramMaskRect {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Optional Mongolian replacement text if the mask replaces a title/footer */
  titleMn?: string;
  subtitleMn?: string;
  /** Optional custom fill color matching local organ surface (e.g. skin tone) */
  tone?: 'auto' | 'skin';
}

export interface DiagramLabelPlate {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  targetX?: number;
  targetY?: number;
  labelMn: string;
  descriptionMn: string;
  fontSize?: 'xs' | 'sm';
}

export interface OrganDiagram {
  id: string;
  titleMn: string;
  subtitleMn: string;
  imagePath: string;
  aspectRatioClass: string;
  theme: 'light' | 'dark' | 'paper';
  masks: DiagramMaskRect[];
  labels: DiagramLabelPlate[];
}

export interface QuizQuestion {
  id: string;
  atlasId: AtlasId;
  mode: 'locate' | 'multiple-choice';
  promptMn: string;
  targetOrganId: string;
  options?: {
    id: string;
    labelMn: string;
  }[];
  explanationMn: string;
}

export interface StoredProgress {
  studiedIds: string[];
  quizCorrectIds: string[];
  quizAttempts: number;
  bestStreak: number;
  bestGameScore?: number;
}

export interface FeedbackEntry {
  id: string;
  rating: number;
  category: 'image' | 'explanation' | 'game' | 'other';
  message: string;
  createdAt: string;
}

export interface NoteEntry {
  id: string;
  title: string;
  content: string;
  organId?: string;
  organName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  organName?: string;
  isError?: boolean;
}


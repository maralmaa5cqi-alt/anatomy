import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface TutorHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

interface OrganContextPayload {
  name: string;
  system: string;
  simpleText?: string;
  detailedText?: string;
}

interface TutorRequestBody {
  message?: string;
  lang?: 'mn' | 'en';
  depth?: 'simple' | 'detailed';
  organContext?: OrganContextPayload | null;
  history?: TutorHistoryItem[];
}

let cachedClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (cachedClient) return cachedClient;
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  cachedClient = new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  return cachedClient;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/tutor', async (req, res) => {
    const body = (req.body || {}) as TutorRequestBody;
    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const lang: 'mn' | 'en' = body.lang === 'en' ? 'en' : 'mn';
    const depth: 'simple' | 'detailed' = body.depth === 'detailed' ? 'detailed' : 'simple';

    if (!message) {
      res.status(400).json({
        error:
          lang === 'en'
            ? 'Please enter a question for the Anatomy Tutor.'
            : 'Асуултаа бичиж илгээнэ үү.',
      });
      return;
    }

    if (message.length > 1500) {
      res.status(400).json({
        error:
          lang === 'en'
            ? 'Question is too long (max 1500 characters).'
            : 'Асуулт хэт урт байна (хамгийн ихдээ 1500 тэмдэгт).',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          lang === 'en'
            ? 'Gemini API key is not configured in environment secrets.'
            : 'Туслах багшийн API түлхүүр тохируулагдаагүй байна.',
      });
      return;
    }

    const organCtx = body.organContext;
    const organBlock = organCtx
      ? lang === 'en'
        ? `\nCurrent topic the student is viewing: ${organCtx.name} (${organCtx.system}). Summary: ${organCtx.simpleText || ''}`
        : `\nСуралцагчийн одоо үзэж буй эрхтэн/тогтолцоо: ${organCtx.name} (${organCtx.system}). Товч мэдээлэл: ${organCtx.simpleText || ''}`
      : '';

    const systemInstruction =
      lang === 'en'
        ? `You are a friendly Human Anatomy & Physiology Teacher inside an interactive atlas app. Adapt to "${depth}" depth (${depth === 'simple' ? 'everyday analogies' : 'anatomical precision'}). Reply concisely in 2-3 short paragraphs (about 70-110 words), clear plain text without markdown asterisks (** or #), and never claim to diagnose medical conditions.${organBlock}`
        : `Та хүний биеийн анатоми заадаг найрсаг туслах багш. Зөвхөн цэвэр монгол хэлээр, гадаад үггүйгээр, "${depth === 'simple' ? 'энгийн жишээтэй' : 'анатомийн дэлгэрэнгүй'}" түвшинд 2–3 богино өгүүлбэр буюу 70–110 үгэнд багтаан товч ойлгомжтой хариулна уу. ** болон # тэмдэглэгээ бүү ашиглаарай. Эмнэлгийн онош тавихгүй.${organBlock}`;

    const recentHistory = Array.isArray(body.history)
      ? body.history.slice(-6).filter((h) => h && typeof h.text === 'string' && h.text.trim())
      : [];

    const historyTranscript =
      recentHistory.length > 0
        ? recentHistory
            .map((h) =>
              `${h.role === 'user' ? (lang === 'en' ? 'Student' : 'Суралцагч') : lang === 'en' ? 'Teacher' : 'Багш'}: ${h.text.trim()}`
            )
            .join('\n') + '\n'
        : '';

    const fullInput = `${historyTranscript}${lang === 'en' ? 'Student' : 'Суралцагч'}: ${message}`;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    try {
      const interactionPromise = ai.interactions.create({
        model: 'gemini-3.5-flash-lite',
        input: fullInput,
        system_instruction: systemInstruction,
        store: false,
      });

      const timeoutPromise = new Promise<never>((_resolve, reject) => {
        timeoutId = setTimeout(() => {
          reject(new Error('Tutor request timeout'));
        }, 35000);
      });

      const interaction = await Promise.race([interactionPromise, timeoutPromise]);

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error:
            lang === 'en'
              ? 'The tutor did not return a response. Please try again.'
              : 'Багшаас хариулт ирсэнгүй. Дахин оролдоно уу.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const isAbort =
        err instanceof Error && (err.name === 'AbortError' || /abort|timeout/i.test(err.message));
      const status = isAbort
        ? 504
        : typeof err === 'object' &&
            err !== null &&
            'status' in err &&
            typeof (err as { status: unknown }).status === 'number'
          ? (err as { status: number }).status
          : 500;
      const errMsg =
        err instanceof Error ? err.message : 'Unexpected Gemini API error';
      console.error('[POST /api/tutor] error:', status, errMsg);
      res.status(status >= 400 && status < 600 ? status : 500).json({
        error:
          lang === 'en'
            ? `Could not reach Anatomy Tutor (${status}). Please try again.`
            : `Туслах багштай холбогдоход алдаа гарлаа (${status}). Дахин оролдоно уу.`,
      });
    } finally {
      clearTimeout(timeoutId);
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

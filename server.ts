import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

type Tone = 'plain' | 'business' | 'legal';

interface ClauseInput {
  id: string;
  sectionNumber: string;
  title: string;
  risk: string;
  fullText: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidTone(value: unknown): value is Tone {
  return value === 'plain' || value === 'business' || value === 'legal';
}

const TONE_INSTRUCTIONS: Record<Tone, string> = {
  plain:
    'Write in clear, everyday plain English for a non-lawyer founder. Keep sentences short and direct.',
  business:
    'Write as a concise commercial risk summary focusing on cash flow, liability exposure, and negotiation leverage.',
  legal:
    'Write in precise legal-analyst prose citing doctrines, obligations, and remedies directly from the contract text.',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ask-scenario', async (req: Request, res: Response) => {
    try {
      const question = sanitizeString(req.body?.question, 600);
      const contractTitle = sanitizeString(req.body?.contractTitle, 200) || 'Contract';
      const tone: Tone = isValidTone(req.body?.tone) ? req.body.tone : 'plain';
      const rawClauses = Array.isArray(req.body?.clauses) ? req.body.clauses : [];

      if (!question) {
        res.status(400).json({ error: 'Please enter a contract question.' });
        return;
      }

      const clauses: ClauseInput[] = rawClauses.slice(0, 30).map((c: Record<string, unknown>) => ({
        id: sanitizeString(c?.id, 64),
        sectionNumber: sanitizeString(c?.sectionNumber, 32),
        title: sanitizeString(c?.title, 160),
        risk: sanitizeString(c?.risk, 20),
        fullText: sanitizeString(c?.fullText, 2000),
      }));

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'GEMINI_API_KEY is not configured yet. Please add your API key in Settings > Secrets and restart the server.',
          code: 'MISSING_API_KEY',
        });
        return;
      }

      const clauseContext = clauses
        .map(
          (c) =>
            `[ID: ${c.id} | Section ${c.sectionNumber} | ${c.title} | Risk: ${c.risk}]\n${c.fullText}`
        )
        .join('\n\n');

      const systemInstruction = [
        'You are ClauseLens, a citation-backed contract analysis engine.',
        `Answer the user's question strictly using the provided clauses from "${contractTitle}".`,
        TONE_INSTRUCTIONS[tone],
        'Do not invent clauses or external facts. Cite the exact matching clause IDs from the provided text.',
        'Include a brief reminder that this is AI-assisted analysis, not formal legal advice, only if relevant.',
      ].join(' ');

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: `CONTRACT CLAUSES:\n${clauseContext}\n\nUSER QUESTION:\n${question}`,
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              answer: {
                type: 'string',
                description: 'Direct, evidence-backed answer tailored to the requested tone.',
              },
              riskImplication: {
                type: 'string',
                enum: ['high', 'caution', 'safe'],
                description: 'Overall risk severity of the scenario based on the clauses.',
              },
              citedClauseIds: {
                type: 'array',
                items: { type: 'string' },
                description: 'IDs of the clauses from CONTRACT CLAUSES that directly support this answer.',
              },
            },
            required: ['answer', 'riskImplication', 'citedClauseIds'],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({ error: 'Received an empty response from the analysis service.' });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        answer?: unknown;
        riskImplication?: unknown;
        citedClauseIds?: unknown;
      };

      const validIds = new Set(clauses.map((c) => c.id));
      const citedIds = Array.isArray(parsed.citedClauseIds)
        ? parsed.citedClauseIds
            .filter((id): id is string => typeof id === 'string' && validIds.has(id))
            .slice(0, 4)
        : [];

      const risk =
        parsed.riskImplication === 'high' ||
        parsed.riskImplication === 'caution' ||
        parsed.riskImplication === 'safe'
          ? parsed.riskImplication
          : 'caution';

      res.json({
        answer: sanitizeString(parsed.answer, 4000),
        riskImplication: risk,
        citedClauseIds: citedIds,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error.';
      const status =
        typeof err === 'object' &&
        err !== null &&
        'status' in err &&
        typeof (err as { status?: unknown }).status === 'number'
          ? (err as { status: number }).status
          : 500;

      if (status === 400 || status === 403 || /API_KEY_INVALID|PERMISSION_DENIED/i.test(message)) {
        res.status(status === 403 ? 403 : 400).json({
          error:
            'Your Gemini API key could not be verified. Please check GEMINI_API_KEY in Settings > Secrets.',
          code: 'INVALID_API_KEY',
        });
        return;
      }

      if (status === 429 || /RESOURCE_EXHAUSTED/i.test(message)) {
        res.status(429).json({
          error:
            'API quota reached. Please check your Gemini API key quota in Settings > Secrets.',
          code: 'QUOTA_EXCEEDED',
        });
        return;
      }

      console.error('ClauseLens /api/ask-scenario error:', message);
      res.status(502).json({
        error: 'Unable to complete live contract analysis right now. Please try again.',
      });
    }
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ClauseLens server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

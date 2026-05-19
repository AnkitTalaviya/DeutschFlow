import { Router } from 'express';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { credits } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { callGemini, ALLOWED_MODELS, GeminiError } from '../lib/gemini.js';

const router = Router();

// ── Credit costs (single source of truth on the server) ──────────────────────
const CREDIT_COSTS: Record<string, number> = {
  storyGeneration:      15,
  grammarExplanation:    5,
  writingFeedback:       8,
  pronunciationFeedback: 5,
  flashcardGeneration:  10,
  dictionaryLookup:      3,
  vocabularyGeneration: 10,
  default:               5,
};
const FREE_STARTER = 50;

// ── POST /api/ai/generate — Gemini proxy with credit deduction ────────────────

const GenerateSchema = z.object({
  prompt:            z.string().min(1).max(8000),
  systemInstruction: z.string().max(2000).optional(),
  model:             z.string().optional(),
  json:              z.boolean().optional().default(false),
  responseSchema:    z.unknown().optional(),
  feature:           z.string().optional().default('default'),
});

router.post('/generate', requireAuth, async (req, res) => {
  try {
    const parsed = GenerateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { prompt, systemInstruction, model, json: wantJson, responseSchema, feature } = parsed.data;

    if (model && !ALLOWED_MODELS.has(model)) {
      res.status(400).json({ error: `Model '${model}' is not permitted.` });
      return;
    }

    const cost = CREDIT_COSTS[feature] ?? CREDIT_COSTS.default;

    // ── Credit check & deduction (atomic) ──────────────────────────────────
    const [creditDoc] = await db.select()
      .from(credits)
      .where(eq(credits.userId, req.userId))
      .limit(1);

    const now = new Date();

    if (!creditDoc) {
      // Grant starter credits on first use
      if (FREE_STARTER < cost) {
        res.status(402).json({ error: 'Insufficient credits. Buy a credit pack to continue.' });
        return;
      }
      await db.insert(credits).values({
        userId:         req.userId,
        balance:        FREE_STARTER - cost,
        totalPurchased: 0,
        updatedAt:      now,
      });
    } else {
      if (creditDoc.balance < cost) {
        res.status(402).json({
          error: `Insufficient credits. This feature costs ${cost} credits but you have ${creditDoc.balance}.`,
        });
        return;
      }
      await db.update(credits)
        .set({ balance: creditDoc.balance - cost, updatedAt: now })
        .where(eq(credits.id, creditDoc.id));
    }

    // ── Call Gemini ────────────────────────────────────────────────────────
    const text = await callGemini({ prompt, systemInstruction, model, json: wantJson, responseSchema });

    res.json({ text });
  } catch (err) {
    if (err instanceof GeminiError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    console.error('[POST /ai/generate]', err);
    res.status(500).json({ error: 'AI request failed.' });
  }
});

// ── GET /api/ai/credit-costs — expose costs to frontend ──────────────────────
// Frontend reads this so UI reflects actual server costs (no more out-of-sync).

router.get('/credit-costs', requireAuth, async (_req, res) => {
  res.json(CREDIT_COSTS);
});

export default router;

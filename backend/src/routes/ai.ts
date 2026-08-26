import { Router } from 'express';
import { z } from 'zod';
import { requireAuth } from '../middleware/auth.js';
import { ALLOWED_MODELS } from '../lib/gemini.js';
import { AIProviderError } from '../lib/ai-errors.js';
import { executeAIRequest, CREDIT_COSTS, InsufficientCreditsError } from '../lib/ai-gateway.js';
import { logger } from '../lib/logger.js';
import {
  getCachedResponse,
  setCachedResponse,
  claimIdempotencyKey,
  releaseIdempotencyKey,
  parseIdempotencyKey,
} from '../middleware/idempotency.js';

const router = Router();

// ── POST /api/ai/generate — AI proxy with automatic provider routing ──────────
// Provider selection order (handled by ai-gateway):
//   1. User's own Gemini key (free)
//   2. Platform DeepSeek key (deducts credits; model chosen per feature)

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

    // ── Idempotency: return cached response for retried requests ────────────
    const idempotencyKey = parseIdempotencyKey(
      req.headers['x-idempotency-key'] as string | undefined,
    );
    if (idempotencyKey) {
      const cached = await getCachedResponse(req.userId, idempotencyKey);
      if (cached) {
        res.setHeader('X-Idempotent-Replayed', 'true');
        res.json(cached);
        return;
      }
      // Claim the key so a concurrent request with the same key can't also
      // execute (and double-deduct credits). Losers should retry — by then the
      // winner's response is cached and replays.
      const claimed = await claimIdempotencyKey(req.userId, idempotencyKey);
      if (!claimed) {
        res.status(409).json({
          error: 'A request with this idempotency key is already being processed. Please retry shortly.',
        });
        return;
      }
    }

    // ── Route through gateway (user key → platform key) ─────────────────────
    let result;
    try {
      result = await executeAIRequest({
        userId:            req.userId,
        prompt,
        systemInstruction,
        model,
        json:              wantJson,
        responseSchema,
        feature,
        ip:                req.ip,
        cid:               req.correlationId,
      });
    } catch (err) {
      // Release the claim so the client can retry this key after a transient
      // failure (credits were already refunded inside the gateway on Gemini errors).
      if (idempotencyKey) await releaseIdempotencyKey(req.userId, idempotencyKey);
      throw err;
    }

    const responseBody = {
      text:     result.text,
      provider: result.provider,
    };

    if (idempotencyKey) {
      await setCachedResponse(req.userId, idempotencyKey, responseBody as Record<string, unknown>);
    }

    res.json(responseBody);
  } catch (err) {
    if (err instanceof InsufficientCreditsError) {
      res.status(402).json({
        error: `Insufficient credits. This feature costs ${err.cost} credits but you have ${err.balance}. Add your own Gemini API key for free usage, or purchase more credits.`,
      });
      return;
    }
    if (err instanceof AIProviderError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    logger.error('ai:generate failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'AI request failed.' });
  }
});

// ── GET /api/ai/credit-costs — expose costs to frontend ──────────────────────

router.get('/credit-costs', requireAuth, (_req, res) => {
  res.json(CREDIT_COSTS);
});

export default router;

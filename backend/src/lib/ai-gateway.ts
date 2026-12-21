/**
 * AI provider gateway — routes on where the key came from, and the two sources are
 * deliberately different vendors.
 *
 * Flow:
 *   1. User has active key  → call GEMINI with their own key (free, no deduction)
 *      on failure            → fall through to step 2
 *   2. Platform             → atomically deduct credits, call DEEPSEEK
 *      on DeepSeek failure   → refund credits, rethrow
 *
 * Gemini is BYOK-only: there is no Gemini platform key any more, so credits buy
 * DeepSeek and nothing else. That also means step 2 has no fallback — a DeepSeek
 * outage must refund rather than quietly bill for a second vendor.
 *
 * The platform key is read from DEEPSEEK_API_KEY env var only — never from DB or client.
 * Which DeepSeek model a feature gets is decided by model-router.ts.
 */

import { eq, sql } from 'drizzle-orm';
import { db } from '../db/client.js';
import { credits, userApiKey, aiUsageLog } from '../db/schema.js';
import { callGemini } from './gemini.js';
import { callDeepSeek, DeepSeekError } from './deepseek.js';
import { estimateCostMicroUsd } from './ai-pricing.js';
import { resolveModel } from './model-router.js';
import { AIProviderError } from './ai-errors.js';
import { decrypt } from './crypto.js';
import { logger } from './logger.js';
import { logSecurityEvent } from './security-events.js';

export const FREE_STARTER = 50;

export const CREDIT_COSTS: Record<string, number> = {
  storyGeneration:      15,
  grammarExplanation:    5,
  grammarQuiz:           5,  // split from grammarExplanation for routing; same price
  // 5, not 8: generateText() shipped without a feature tag, so writing feedback has
  // always billed `default`. Correcting the tag without correcting this number would
  // be a silent price rise for a feature users already use.
  writingFeedback:       5,
  pronunciationFeedback: 5,
  flashcardGeneration:  10,
  dictionaryLookup:      3,
  vocabularyGeneration: 10,
  conversationStart:    15,  // flat charge per conversation session
  conversation_turn:     0,  // turns are pre-paid at session start
  scenarioGeneration:    0,  // free — folded into the /start fee; regenerate UX is cost-free
  tutorMessage:          3,  // one question, however many model calls the agent needs
  default:               5,
};

export class InsufficientCreditsError extends Error {
  constructor(public readonly balance: number, public readonly cost: number) {
    super(`Insufficient credits. Need ${cost}, have ${balance}.`);
    this.name = 'InsufficientCreditsError';
  }
}

export interface GatewayOptions {
  userId:            string;
  prompt:            string;
  systemInstruction?: string;
  model?:            string;
  json?:             boolean;
  responseSchema?:   unknown;
  feature:           string;
  ip?:               string;
  cid?:              string;
}

export interface GatewayResult {
  text:             string;
  provider:         'user_key' | 'platform_key';
  creditsDeducted:  number;
}

/**
 * Deduct credits for a feature without making a Gemini API call.
 * Use this when the credit charge is for a session/resource (e.g. conversation start),
 * not for a specific AI generation request. BYOK users pay 0; platform-key users
 * are charged atomically the same way as executeAIRequest.
 */
export async function deductCreditsOnly(opts: {
  userId:  string;
  feature: string;
  ip?:     string;
  cid?:    string;
}): Promise<{ creditsDeducted: number; provider: 'user_key' | 'platform_key' }> {
  const { userId, feature, ip, cid } = opts;
  const cost = CREDIT_COSTS[feature] ?? CREDIT_COSTS.default;

  // BYOK check — no credits needed if user has an active key
  const keyRow = await db.select({ id: userApiKey.id, isActive: userApiKey.isActive, encryptedKey: userApiKey.encryptedKey })
    .from(userApiKey)
    .where(eq(userApiKey.userId, userId))
    .limit(1)
    .then(rows => rows[0] ?? null);

  if (keyRow?.isActive && keyRow.encryptedKey) {
    // Validate the key is decryptable (same check as executeAIRequest)
    try { decrypt(keyRow.encryptedKey); } catch {
      logger.warn('ai-gateway:deduct-only:decrypt-failed', { userId, cid });
    }
    // Key exists and is active — treat as BYOK, no charge
    logger.info('ai-gateway:deduct-only:byok', { userId, feature, cid });
    return { creditsDeducted: 0, provider: 'user_key' };
  }

  // Platform path — deduct credits atomically, no AI call
  const platformKey = process.env.DEEPSEEK_API_KEY;
  if (!platformKey) {
    throw new DeepSeekError('No AI provider available. Add your own Gemini API key to continue.', 503);
  }

  if (cost === 0) return { creditsDeducted: 0, provider: 'platform_key' };

  const now = new Date();
  await db.transaction(async (tx) => {
    const [row] = await tx.select()
      .from(credits)
      .where(eq(credits.userId, userId))
      .for('update')
      .limit(1);

    const balance = row?.balance ?? FREE_STARTER;

    if (balance < cost) {
      logSecurityEvent({ type: 'credit_insufficient', userId, ip, cid, details: { feature, cost, balance } });
      throw new InsufficientCreditsError(balance, cost);
    }

    if (row) {
      await tx.update(credits)
        .set({ balance: balance - cost, updatedAt: now })
        .where(eq(credits.id, row.id));
    } else {
      await tx.insert(credits).values({ userId, balance: FREE_STARTER - cost, totalPurchased: 0, updatedAt: now });
    }
  });

  // No model was called, so there are no tokens and no provider cost — 0 rather than
  // null, because this genuinely cost the application nothing to serve.
  db.insert(aiUsageLog).values({
    userId, provider: 'platform_key', feature, model: 'none',
    creditsDeducted: cost, success: true, durationMs: 0,
    estimatedCostMicroUsd: 0,
  }).catch(() => {});

  logger.info('ai-gateway:deduct-only:platform', { userId, feature, cost, cid });
  return { creditsDeducted: cost, provider: 'platform_key' };
}

/** Proof that credits were taken, and everything refundCharge() needs to give them back. */
export interface CreditCharge {
  userId:  string;
  feature: string;
  cost:    number;
}

/**
 * Take a feature's price up front, for callers that run the model themselves.
 *
 * executeAIRequest() charges, calls and refunds in one step because it makes exactly one
 * provider call. An agent makes several, streams while it works, and only knows at the
 * end whether the learner got an answer — so it needs the charge and the refund as two
 * separate moves. Same row lock as above, so two tabs cannot spend one balance twice.
 *
 * Unlike deductCreditsOnly() this writes no usage row: the caller knows the real tokens
 * and logs one row for the whole run.
 */
export async function chargeCredits(opts: {
  userId: string; feature: string; ip?: string; cid?: string;
}): Promise<CreditCharge> {
  const { userId, feature, ip, cid } = opts;
  const cost = CREDIT_COSTS[feature] ?? CREDIT_COSTS.default;
  const now  = new Date();

  await db.transaction(async (tx) => {
    const [row] = await tx.select()
      .from(credits)
      .where(eq(credits.userId, userId))
      .for('update')
      .limit(1);

    const balance = row?.balance ?? FREE_STARTER;

    if (balance < cost) {
      logSecurityEvent({ type: 'credit_insufficient', userId, ip, cid, details: { feature, cost, balance } });
      throw new InsufficientCreditsError(balance, cost);
    }

    if (row) {
      await tx.update(credits)
        .set({ balance: balance - cost, updatedAt: now })
        .where(eq(credits.id, row.id));
    } else {
      await tx.insert(credits).values({ userId, balance: FREE_STARTER - cost, totalPurchased: 0, updatedAt: now });
    }
  });

  return { userId, feature, cost };
}

/** Never throws: a failed refund is logged loudly, and must not hide the original error. */
export async function refundCharge(charge: CreditCharge): Promise<void> {
  await db.update(credits)
    .set({ balance: sql`${credits.balance} + ${charge.cost}`, updatedAt: new Date() })
    .where(eq(credits.userId, charge.userId))
    .catch((err) => {
      logger.error('ai-gateway:refund-failed', { userId: charge.userId, feature: charge.feature, cost: charge.cost }, err);
    });
}

export async function executeAIRequest(opts: GatewayOptions): Promise<GatewayResult> {
  const { userId, feature, ip, cid } = opts;
  const cost     = CREDIT_COSTS[feature] ?? CREDIT_COSTS.default;
  const startMs  = Date.now();

  // ── 1. Try user's own API key (no credit cost) ──────────────────────────────
  const keyRow = await db.select()
    .from(userApiKey)
    .where(eq(userApiKey.userId, userId))
    .limit(1)
    .then((rows) => rows[0] ?? null);

  if (keyRow?.isActive && keyRow.encryptedKey) {
    let decryptedKey: string | null = null;
    try {
      decryptedKey = decrypt(keyRow.encryptedKey);
    } catch {
      logger.warn('ai-gateway:decrypt-failed', { userId, cid });
    }

    if (decryptedKey) {
      const keyStartMs = Date.now();
      try {
        const { text, usage } = await callGemini({ ...opts, apiKey: decryptedKey });

        // Non-blocking lastUsedAt update
        db.update(userApiKey)
          .set({ lastUsedAt: new Date() })
          .where(eq(userApiKey.id, keyRow.id))
          .catch(() => {});

        db.insert(aiUsageLog).values({
          userId,
          provider:        'user_key',
          feature,
          model:           opts.model ?? 'default',
          creditsDeducted: 0,
          success:         true,
          durationMs:      Date.now() - keyStartMs,
          // Tokens are recorded for visibility; the cost is 0 because the learner's
          // own key paid for it. What it cost THEM is not ours to record.
          inputTokens:           usage.inputTokens,
          outputTokens:          usage.outputTokens,
          cachedInputTokens:     usage.cachedInputTokens,
          estimatedCostMicroUsd: estimateCostMicroUsd('user_key', opts.model ?? 'default', usage),
        }).catch(() => {});

        logger.info('ai-gateway:user-key-success', { userId, feature, cid });
        return { text, provider: 'user_key', creditsDeducted: 0 };
      } catch (err) {
        // Key failed (invalid, quota exceeded, 4xx) — fall through to platform key
        logger.warn('ai-gateway:user-key-failed', {
          userId, feature, cid,
          status: err instanceof AIProviderError ? err.status : 'unknown',
        });
        db.insert(aiUsageLog).values({
          userId,
          provider:        'user_key',
          feature,
          model:           opts.model ?? 'default',
          creditsDeducted: 0,
          success:         false,
          errorCode:       err instanceof AIProviderError ? String(err.status) : 'error',
          durationMs:      Date.now() - keyStartMs,
        }).catch(() => {});
      }
    }
  }

  // ── 2. Platform key (DeepSeek) — requires credits ───────────────────────────
  const platformKey = process.env.DEEPSEEK_API_KEY;
  if (!platformKey) {
    throw new DeepSeekError('No AI provider available. Add your own Gemini API key to continue.', 503);
  }

  // Atomically verify + deduct credits before the provider call (prevents TOCTOU)
  let creditRowId: number | null = null;
  const now = new Date();

  try {
    await db.transaction(async (tx) => {
      const [row] = await tx.select()
        .from(credits)
        .where(eq(credits.userId, userId))
        .for('update')
        .limit(1);

      const balance = row?.balance ?? FREE_STARTER;

      if (balance < cost) {
        logSecurityEvent({
          type:    'credit_insufficient',
          userId,
          ip,
          cid,
          details: { feature, cost, balance },
        });
        throw new InsufficientCreditsError(balance, cost);
      }

      if (row) {
        creditRowId = row.id;
        await tx.update(credits)
          .set({ balance: balance - cost, updatedAt: now })
          .where(eq(credits.id, row.id));
      } else {
        const [inserted] = await tx.insert(credits).values({
          userId,
          balance:        FREE_STARTER - cost,
          totalPurchased: 0,
          updatedAt:      now,
        }).returning({ id: credits.id });
        creditRowId = inserted?.id ?? null;
      }
    });
  } catch (err) {
    if (err instanceof InsufficientCreditsError) throw err;
    throw err;
  }

  // ── 3. Call DeepSeek with the platform key (credits already deducted) ────────
  // opts.model is ignored here on purpose: the client sends a Gemini id, which means
  // nothing to DeepSeek. The router picks the model this feature was benchmarked on.
  const choice          = resolveModel(feature);
  const platformStartMs = Date.now();
  try {
    const { text, usage } = await callDeepSeek({
      prompt:            opts.prompt,
      systemInstruction: opts.systemInstruction,
      json:              opts.json,
      responseSchema:    opts.responseSchema,
      apiKey:            platformKey,
      ...choice,
    });

    const estimatedCostMicroUsd = estimateCostMicroUsd('platform_key', choice.model, usage);

    db.insert(aiUsageLog).values({
      userId,
      provider:        'platform_key',
      feature,
      model:           choice.model,
      creditsDeducted: cost,
      success:         true,
      durationMs:      Date.now() - platformStartMs,
      inputTokens:       usage.inputTokens,
      outputTokens:      usage.outputTokens,
      cachedInputTokens: usage.cachedInputTokens,
      estimatedCostMicroUsd,
    }).catch(() => {});

    logger.info('ai-gateway:platform-key-success', {
      userId, feature, cost, model: choice.model, cid,
      inputTokens: usage.inputTokens, outputTokens: usage.outputTokens,
      estimatedCostMicroUsd,
    });
    return { text, provider: 'platform_key', creditsDeducted: cost };
  } catch (err) {
    // Refund credits — user should not be charged for our infrastructure errors
    if (creditRowId !== null) {
      await db.update(credits)
        .set({ balance: sql`${credits.balance} + ${cost}`, updatedAt: new Date() })
        .where(eq(credits.id, creditRowId))
        .catch((refundErr) => {
          logger.error('ai-gateway:refund-failed', { userId, cost, creditRowId }, refundErr);
        });
    }

    db.insert(aiUsageLog).values({
      userId,
      provider:        'platform_key',
      feature,
      model:           choice.model,
      creditsDeducted: 0,
      success:         false,
      errorCode:       err instanceof AIProviderError ? String(err.status) : 'error',
      durationMs:      Date.now() - platformStartMs,
    }).catch(() => {});

    throw err;
  }
}

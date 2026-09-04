/**
 * What a provider call actually costs the application.
 *
 * `ai_usage_log` recorded credits and duration but never tokens or money, so no
 * per-feature spend report was possible and "is DeepSeek cheap?" could only be
 * answered by assumption. These are the numbers that answer it.
 *
 * Three things make a single blended "cost per call" wrong, and all three are handled
 * here rather than averaged away:
 *
 *   1. WHO PAYS. A BYOK call runs on the learner's own key and costs the application
 *      nothing; a platform call spends our balance. Reporting one blended figure across
 *      both would describe an economy that does not exist.
 *   2. CACHE HITS. DeepSeek caches prompt prefixes and charges a cache hit ~30x less
 *      than a miss. Conversation turns resend the whole character prompt every turn, so
 *      this is the difference between a rounding error and a real bill.
 *   3. TIME OF DAY. Off-peak is exactly half of peak.
 *
 * PEAK rates are used deliberately: an over-estimate is safe to budget against, an
 * under-estimate is not. Every figure derived from this is therefore an UPPER BOUND,
 * and the column it lands in is named `estimated_cost_micro_usd` so nothing downstream
 * can mistake it for an amount actually billed.
 */

/** Date the prices below were last confirmed against the provider's published list. */
export const PRICING_CONFIRMED_ON = '2026-09-02';

export interface ProviderUsage {
  /** Total prompt tokens, cached and uncached. Null when the provider does not say. */
  inputTokens:       number | null;
  outputTokens:      number | null;
  /** The portion of inputTokens served from the provider's prefix cache. */
  cachedInputTokens: number | null;
}

export const NO_USAGE: ProviderUsage = {
  inputTokens: null, outputTokens: null, cachedInputTokens: null,
};

interface ModelPrice {
  cacheHitInputPerMTok:  number;
  cacheMissInputPerMTok: number;
  outputPerMTok:         number;
}

/** USD per 1M tokens, peak rates. Off-peak is half; we do not track the clock. */
const PEAK_PRICING: Record<string, ModelPrice> = {
  'deepseek-v4-flash': { cacheHitInputPerMTok: 0.014, cacheMissInputPerMTok: 0.44, outputPerMTok: 1.32 },
  'deepseek-v4-pro':   { cacheHitInputPerMTok: 0.044, cacheMissInputPerMTok: 1.32, outputPerMTok: 3.96 },
};

/**
 * Cost to the APPLICATION, in micro-USD (1e-6 USD), or null when it cannot be known.
 *
 * BYOK is 0 by definition — the learner's key pays, and whatever that costs them is
 * not ours to record. An unknown model or missing token counts return null rather than
 * a guess: a fabricated cost with two decimal places is worse than an absent one.
 *
 * When the provider reports no cache split, all input is priced as a cache MISS, which
 * again over-estimates rather than under-estimates.
 */
export function estimateCostMicroUsd(
  provider: 'user_key' | 'platform_key',
  model: string,
  usage: ProviderUsage,
): number | null {
  if (provider === 'user_key') return 0;

  const price = PEAK_PRICING[model];
  if (!price) return null;
  if (usage.inputTokens === null || usage.outputTokens === null) return null;

  const cached   = Math.min(usage.cachedInputTokens ?? 0, usage.inputTokens);
  const uncached = usage.inputTokens - cached;

  const usd =
    (cached   / 1_000_000) * price.cacheHitInputPerMTok  +
    (uncached / 1_000_000) * price.cacheMissInputPerMTok +
    (usage.outputTokens / 1_000_000) * price.outputPerMTok;

  return Math.round(usd * 1_000_000);
}

/** Exposed so a test can assert every routed model has a price. */
export function pricedModels(): string[] {
  return Object.keys(PEAK_PRICING);
}

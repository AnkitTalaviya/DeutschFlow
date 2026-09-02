/**
 * The models the benchmark can test, and what they cost.
 *
 * The comparison set is deliberately small: the two DeepSeek models the credit path
 * actually routes to, and the one Gemini model the BYOK path actually uses. Adding a
 * provider the project cannot afford to run would produce a column of NOT TESTABLE,
 * which is noise rather than information.
 *
 * Local models are NOT TESTABLE UNDER CURRENT CONSTRAINTS — see docs/ai-audit.md §5.
 * The development machine has integrated graphics and no CUDA, so a full sweep at CPU
 * speed is not viable and no LoRA track can fire. They are omitted rather than listed
 * as permanently pending.
 */

import type { ModelSpec } from './types.ts';

/**
 * Prices are null until confirmed against each provider's current published list.
 *
 * A benchmark that invents a price reports a fiction with two decimal places, which is
 * more dangerous than reporting nothing — so reports print UNKNOWN and still show the
 * call and token counts, which are measured rather than assumed. Fill these in from the
 * provider's pricing page, note the date, and the USD columns start working.
 */
export const PRICING_CONFIRMED_ON: string | null = null;

export const BENCH_MODELS: ModelSpec[] = [
  {
    id: 'deepseek-v4-flash',
    provider: 'deepseek',
    label: 'DeepSeek v4 Flash',
    billedTo: 'platform',
    pricing: { inputPerMTok: null, outputPerMTok: null },
  },
  {
    id: 'deepseek-v4-pro',
    provider: 'deepseek',
    label: 'DeepSeek v4 Pro',
    billedTo: 'platform',
    pricing: { inputPerMTok: null, outputPerMTok: null },
  },
  {
    id: 'gemini-2.5-flash',
    provider: 'gemini',
    label: 'Gemini 2.5 Flash',
    // The learner's own key pays. Benchmark traffic should prefer this path so a run
    // never bills the credit pool that learners buy from.
    billedTo: 'byok',
    pricing: { inputPerMTok: null, outputPerMTok: null },
  },
];

export function findModel(id: string): ModelSpec {
  const spec = BENCH_MODELS.find((m) => m.id === id);
  if (!spec) {
    throw new Error(
      `Unknown model "${id}". Known: ${BENCH_MODELS.map((m) => m.id).join(', ')}`,
    );
  }
  return spec;
}

/** Null when either side of the price is unconfirmed — a half-known cost is not a cost. */
export function estimateUsd(spec: ModelSpec, usage: { inputTokens: number | null; outputTokens: number | null }): number | null {
  const { inputPerMTok, outputPerMTok } = spec.pricing;
  if (inputPerMTok === null || outputPerMTok === null) return null;
  if (usage.inputTokens === null || usage.outputTokens === null) return null;

  return (usage.inputTokens / 1_000_000) * inputPerMTok
       + (usage.outputTokens / 1_000_000) * outputPerMTok;
}

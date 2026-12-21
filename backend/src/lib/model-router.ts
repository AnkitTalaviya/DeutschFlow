/**
 * Picks a DeepSeek model per feature for the credit-metered path.
 *
 * Keyed on the same `feature` string the gateway already uses for billing, so a
 * feature has exactly one identity across cost and model choice.
 *
 * The two models were benchmarked against this app's real tasks:
 *
 *   - 30 tricky German genders (das Mädchen, der Irrtum, das Gehalt, die Wildnis…):
 *     flash 30/30, pro 30/30. Lexical work does not need pro.
 *   - 8 grammar corrections: flash 7/8 (the miss was a valid alternative phrasing),
 *     pro 8/8. Feedback that a learner reads as authoritative goes to pro.
 *   - Story generation: pro writes better prose and real IPA where flash falls back
 *     to crude respelling ("shpa-tsee-ren"), at 13.7s vs 5.4s.
 *   - Conversation turns: flash caught a "habe gefahren" → "bin gefahren" error that
 *     pro returned as correction:null, at comparable latency. Flash wins on the merits.
 *
 * `reasoningEffort` is 'none' everywhere. Both models reason by default and bill it
 * as output; at 'none' every benchmark above scored identically while using 2-3x
 * fewer tokens. The field stays per-feature so a single task can be tuned later
 * without reshaping this module.
 */

export const DEEPSEEK_MODELS = {
  /** Cheap and fast. Lexical lookup, list generation, live conversation. */
  flash: 'deepseek-v4-flash',
  /** ~3x the price. Long-form prose and pedagogy a learner will trust. */
  pro:   'deepseek-v4-pro',
} as const;

export type DeepSeekModel = (typeof DEEPSEEK_MODELS)[keyof typeof DEEPSEEK_MODELS];

/** Values the API accepts; anything else is rejected with a deserialize error. */
export type ReasoningEffort = 'none' | 'minimal' | 'low' | 'medium' | 'high' | 'xhigh' | 'max';

export interface ModelChoice {
  model:           DeepSeekModel;
  reasoningEffort: ReasoningEffort;
  /** Deliberately generous — a truncated response is unparseable JSON. */
  maxTokens:       number;
  temperature:     number;
}

/**
 * Temperatures follow DeepSeek's published guidance: 0.0 for exact work,
 * ~1.0 for analysis and conversation, ~1.3 for translation and creative prose.
 */
const ROUTES: Record<string, ModelChoice> = {
  // ── flash: short, structured, high volume ──────────────────────────────────
  dictionaryLookup:      { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 1000, temperature: 0.3 },
  vocabularyGeneration:  { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 2000, temperature: 1.0 },
  flashcardGeneration:   { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 1200, temperature: 0.7 },
  grammarQuiz:           { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 1200, temperature: 0.8 },
  pronunciationFeedback: { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens:  800, temperature: 0.3 },
  conversation_turn:     { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens:  900, temperature: 1.0 },
  scenarioGeneration:    { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens:  800, temperature: 1.0 },
  // Flash, because one question is several calls (choose a tool, read, answer) and each
  // is grounded in a lesson it has just been handed. Cooler than conversation: it teaches.
  tutorMessage:          { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 1400, temperature: 0.5 },

  // ── pro: long-form prose and pedagogy ─────────────────────────────────────
  grammarExplanation:    { model: DEEPSEEK_MODELS.pro,   reasoningEffort: 'none', maxTokens: 2500, temperature: 0.6 },
  storyGeneration:       { model: DEEPSEEK_MODELS.pro,   reasoningEffort: 'none', maxTokens: 3000, temperature: 1.3 },
  writingFeedback:       { model: DEEPSEEK_MODELS.pro,   reasoningEffort: 'none', maxTokens: 1500, temperature: 0.3 },

  default:               { model: DEEPSEEK_MODELS.flash, reasoningEffort: 'none', maxTokens: 1500, temperature: 0.7 },
};

/** Never throws: an unrecognised feature bills at `default` and routes there too. */
export function resolveModel(feature: string): ModelChoice {
  return ROUTES[feature] ?? ROUTES.default;
}

/** Exposed so tests can assert every billable feature has a deliberate route. */
export function routedFeatures(): string[] {
  return Object.keys(ROUTES);
}

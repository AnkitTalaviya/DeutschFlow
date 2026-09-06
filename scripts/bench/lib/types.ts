/**
 * Shared shapes for the German AI benchmark.
 *
 * Two rules shape every type here:
 *
 *   - Generation and scoring are separate programs. Nothing the scorer needs may
 *     require a network call, so it all lives either in the dataset or in the
 *     on-disk response cache. Editing a rubric, fixing a scorer or swapping a
 *     threshold must cost zero API calls.
 *   - A number without its temperature, its k and its sample size is not
 *     reportable. Those travel with the measurement rather than in someone's
 *     memory of how the run was configured.
 */

// ── Dataset ───────────────────────────────────────────────────────────────────

/** How an answer is checked. No judge, no model, no human in this path. */
export type BenchScorer =
  /** Whole response, normalised (case, quotes, trailing punctuation), equals an accepted answer. */
  | 'normalized'
  /** Byte-for-byte after trimming. For answers where formatting is the thing being tested. */
  | 'exact'
  /** An accepted answer appears in the response as a whole word. Use sparingly — it is lenient. */
  | 'contains'
  /** Response parses as JSON and one field, normalised, equals an accepted answer. */
  | 'json-field';

export type BenchSplit = 'train' | 'validation' | 'test';

export interface BenchItem {
  /** Stable across dataset versions — results and cache entries are keyed on it. */
  id: string;
  /** Acceptance thresholds are applied per category, so this decides what a change is measured against. */
  category: string;
  /**
   * train    — tuning prompts is allowed here
   * validation — checking a tuning decision
   * test     — held out; never look at it while tuning, or the number stops meaning anything
   */
  split: BenchSplit;
  level: string;
  /** Sent as the user message, verbatim. */
  prompt: string;
  /** The canonical correct answer. */
  expected: string;
  /**
   * Other answers that are genuinely correct German. A valid alternative scored as
   * wrong is a DATASET BUG and outranks any model change — `bench:report --misses`
   * exists to surface them.
   */
  acceptableAlternatives?: string[];
  scorer: BenchScorer;
  /** Required when scorer is 'json-field'. */
  jsonField?: string;
  /**
   * True when the item was produced by a model rather than authored and checked by
   * a person. Synthetic items may pad coverage but may never be the sole ground
   * truth behind an accepted change.
   */
  synthetic?: boolean;
  /**
   * Where the ground truth came from.
   *
   * 'authored'   — written and checked by a person, in this file
   * 'content-db' — derived from the curated vocabulary the app already ships to
   *                learners (content/db/deutschflow.db). Human-authored teaching
   *                content, so not synthetic — but it inherits that data's errors,
   *                which is why `--misses` review is part of the workflow.
   */
  source?: 'authored' | 'content-db';
  /** Why this item is here, or why an alternative is accepted. */
  note?: string;
}

export interface BenchDataset {
  name: string;
  version: number;
  description: string;
  /** Prepended to every item's prompt as the system message. */
  systemInstruction: string | null;
  items: BenchItem[];
}

// ── Models ────────────────────────────────────────────────────────────────────

export type BenchProvider = 'deepseek' | 'gemini';

export interface ModelSpec {
  id: string;
  provider: BenchProvider;
  label: string;
  /**
   * 'platform' — the application pays (credits the learner spent, or our own balance)
   * 'byok'     — the learner's own key pays, and the application pays nothing
   *
   * Cost is never reported blended across these two: they are different economies.
   */
  billedTo: 'platform' | 'byok';
  /**
   * USD per million tokens, or null when it has not been confirmed against the
   * provider's current price list. Null means reports print UNKNOWN — an invented
   * price is worse than an absent one.
   */
  pricing: { inputPerMTok: number | null; outputPerMTok: number | null };
}

// ── Requests and the response cache ───────────────────────────────────────────

export interface BenchRequest {
  model: string;
  provider: BenchProvider;
  systemInstruction: string | null;
  prompt: string;
  temperature: number;
  maxTokens: number;
  /** DeepSeek bills reasoning as output tokens; 'none' is what the app ships. */
  reasoningEffort: string;
}

export interface TokenUsage {
  /** null when the provider does not report it. Never estimated silently. */
  inputTokens: number | null;
  outputTokens: number | null;
}

export interface CachedResponse {
  version: 1;
  /** sha256 over the full request, so a changed temperature or prompt is a cache miss. */
  requestHash: string;
  itemId: string;
  datasetName: string;
  model: string;
  provider: BenchProvider;
  temperature: number;
  maxTokens: number;
  /** 0-based. k samples of the same request differ only by this. */
  sampleIndex: number;
  /** Neither provider exposes a sampling seed today; recorded so it can be later. */
  seed: number | null;
  systemInstruction: string | null;
  prompt: string;
  /** Raw response text. Empty when `error` is set — a failure is data, not a gap. */
  text: string;
  usage: TokenUsage;
  durationMs: number;
  createdAt: string;
  error: string | null;
}

// ── Scoring and results ───────────────────────────────────────────────────────

export interface ItemScore {
  itemId: string;
  category: string;
  sampleIndex: number;
  correct: boolean;
  /** What the scorer actually compared, after normalisation. Makes a miss debuggable. */
  extracted: string;
  expected: string;
  error: string | null;
}

export interface CategoryScore {
  category: string;
  /** Distinct dataset items, not samples. This is the n that thresholds are tested against. */
  n: number;
  /** Mean accuracy across the k sample runs, 0..1. */
  accuracy: number;
  /** Standard deviation of accuracy across the k sample runs. 0 when k is 1. */
  sd: number;
}

export interface ModelRun {
  model: string;
  provider: BenchProvider;
  billedTo: 'platform' | 'byok';
  temperature: number;
  k: number;
  categories: CategoryScore[];
  overall: CategoryScore;
  coverage: {
    /** item × k */
    expected: number;
    found: number;
    /** Responses that were cached but recorded a provider error. */
    failed: number;
  };
  /**
   * Set when too many calls failed for the accuracy to mean anything.
   *
   * This exists because it already happened: 70 of 108 Gemini calls came back
   * `truncated at maxOutputTokens` — the model was thinking inside its own output
   * budget — and every one scored as a wrong answer. The run reported 35.2% and looked
   * like a decisive finding about the model. It was a finding about the harness.
   *
   * A number derived mostly from failed calls is not a measurement, so it is refused
   * rather than footnoted.
   */
  invalidReason: string | null;
  cost: {
    responsesScored: number;
    inputTokens: number | null;
    outputTokens: number | null;
    usd: number | null;
  };
}

export interface RunResult {
  version: 1;
  runId: string;
  dataset: string;
  datasetVersion: number;
  split: BenchSplit | 'all';
  scoredAt: string;
  /** Everything needed to say what was measured, per §11.3. */
  conditions: { temperature: number; k: number; seed: number | null };
  models: ModelRun[];
  /** Wrong answers, for hunting dataset bugs before blaming a model. */
  misses: ItemScore[];
}

/**
 * FSRS v4.5 scheduler — pure math functions, no DB or SRSItem coupling.
 *
 * The two state variables that change on every review:
 *   S (stability)  — number of days at which retrievability R = 0.9
 *   D (difficulty) — card's inherent difficulty, [1, 10]
 *
 * Retrievability:
 *   R(t, S) = (1 + FACTOR * t / S)^EXP
 *   where FACTOR = 19/81, EXP = -0.5
 *   → R(S, S) = (1 + 19/81)^(-0.5) = (100/81)^(-0.5) = 0.9 exactly
 *
 * Target retention is 0.9, so the scheduled interval is simply S days.
 */

// ── Rating ─────────────────────────────────────────────────────────────────────

/** 1=Again  2=Hard  3=Good  4=Easy */
export type FsrsRating = 1 | 2 | 3 | 4;
export const FsrsRating = { Again: 1, Hard: 2, Good: 3, Easy: 4 } as const;

// ── FSRS v4.5 default weights (W[0..16]) ─────────────────────────────────────

export const DEFAULT_W: readonly number[] = [
  0.4072,  // W[0]  initial stability: Again
  1.1829,  // W[1]  initial stability: Hard
  3.1262,  // W[2]  initial stability: Good
  15.4722, // W[3]  initial stability: Easy
  7.2102,  // W[4]  initial difficulty base
  0.5316,  // W[5]  difficulty init step (D0 formula)
  1.0651,  // W[6]  difficulty update step (nextD formula)
  0.0589,  // W[7]  mean-reversion weight
  1.5330,  // W[8]  recall stability: scale (exp factor)
  0.1544,  // W[9]  recall stability: S power
  1.0070,  // W[10] recall stability: R factor
  1.9389,  // W[11] lapse stability: scale
  0.1100,  // W[12] lapse stability: D power
  0.2900,  // W[13] lapse stability: S power
  2.2700,  // W[14] lapse stability: R factor
  0.2500,  // W[15] hard multiplier (< 1 → penalises hard recalls)
  2.9898,  // W[16] easy multiplier (> 1 → rewards easy recalls)
];

// ── State / result types ──────────────────────────────────────────────────────

export interface FsrsState {
  stability:  number; // S ≥ 0.1
  difficulty: number; // D ∈ [1, 10]
}

export interface FsrsScheduleResult extends FsrsState {
  retrievability: number; // R at time of review (0..1)
  intervalDays:   number; // next review interval in days (min 1)
}

// ── Retrieval curve ───────────────────────────────────────────────────────────

const FACTOR = 19 / 81;
const EXP    = -0.5;

/** R(t, S): probability of recall after `elapsedDays` days. */
export function retrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  return Math.pow(1 + FACTOR * elapsedDays / stability, EXP);
}

// ── Difficulty helpers ────────────────────────────────────────────────────────

function clampD(d: number): number {
  return Math.min(Math.max(d, 1), 10);
}

/** Initial difficulty for a brand-new card given the first rating. */
export function initDifficulty(rating: FsrsRating, w = DEFAULT_W): number {
  return clampD(w[4] - Math.exp(w[5] * (rating - 1)) + 1);
}

/** Updated difficulty after a review, with mean reversion toward D0(Good). */
function nextDifficulty(d: number, rating: FsrsRating, w: readonly number[]): number {
  const d0Good  = initDifficulty(FsrsRating.Good, w); // mean-reversion anchor
  const stepped = d - w[6] * (rating - 3);            // rating=3 → no change
  return clampD(w[7] * d0Good + (1 - w[7]) * stepped);
}

// ── Stability helpers ─────────────────────────────────────────────────────────

/** Initial stability for a brand-new card given the first rating. */
export function initStability(rating: FsrsRating, w = DEFAULT_W): number {
  return Math.max(w[rating - 1], 0.1);
}

/** Stability after a successful recall (rating ≥ Hard). */
function nextRecallStability(
  d: number, s: number, r: number,
  rating: FsrsRating, w: readonly number[],
): number {
  const hardPenalty = rating === FsrsRating.Hard ? w[15] : 1;
  const easyBonus   = rating === FsrsRating.Easy ? w[16] : 1;
  return s * (
    Math.exp(w[8]) *
    (11 - d) *
    Math.pow(s, -w[9]) *
    (Math.exp(w[10] * (1 - r)) - 1) *
    hardPenalty *
    easyBonus
    + 1   // +1 guarantees S' > S even for Hard
  );
}

/** Stability after a lapse (rating = Again). */
function nextLapseStability(
  d: number, s: number, r: number,
  w: readonly number[],
): number {
  return Math.min(
    w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp(w[14] * (1 - r)),
    s,  // stability cannot increase after a lapse
  );
}

// ── Main scheduler ────────────────────────────────────────────────────────────

/**
 * Schedule a review for a card that is already in FSRS state.
 *
 * `elapsedDays` is the number of days since the last review.
 * For first-ever review of a card freshly migrated from SM2, `elapsedDays`
 * is the card's current interval (days until it was due).
 */
export function scheduleReview(
  state: FsrsState,
  rating: FsrsRating,
  elapsedDays: number,
  w = DEFAULT_W,
): FsrsScheduleResult {
  const r  = retrievability(elapsedDays, state.stability);
  const { stability: s, difficulty: d } = state;

  let newS: number;
  if (rating === FsrsRating.Again) {
    newS = nextLapseStability(d, s, r, w);
  } else {
    newS = nextRecallStability(d, s, r, rating, w);
  }

  newS = Math.max(0.1, newS);

  const newD = nextDifficulty(d, rating, w);
  const interval = Math.max(1, Math.round(newS)); // schedule at 90% retention

  return {
    stability:     newS,
    difficulty:    newD,
    retrievability: r,
    intervalDays:  interval,
  };
}

/**
 * Initialise FSRS state for a card being reviewed for the first time.
 * Equivalent to rating a card that has never been scheduled.
 */
export function initCard(rating: FsrsRating, w = DEFAULT_W): FsrsScheduleResult {
  const s   = initStability(rating, w);
  const d   = initDifficulty(rating, w);
  const interval = Math.max(1, Math.round(s));

  return {
    stability:      s,
    difficulty:     d,
    retrievability: 1, // brand-new card: no elapsed time, R = 1
    intervalDays:   interval,
  };
}

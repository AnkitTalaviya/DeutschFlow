/**
 * Learner error memory: which grammar concepts is this person still getting wrong?
 *
 * The gap this fills: srsItem counts mistakes per CARD and grammarProgress records a
 * BEST quiz score per topic. Neither answers "you keep failing Dativ after
 * prepositions", because that failure is spread across twenty unrelated cards and a
 * best score never falls once earned.
 *
 * Three design decisions worth stating.
 *
 * 1. AGGREGATE ON A SMALL STABLE TAXONOMY. Not the 230 content topic ids (too fine to
 *    accumulate signal, and a learner failing `a1-dative-intro` and `a2-dative-verbs`
 *    is failing one thing), and certainly not `conceptTag`, which is free text a model
 *    invents per conversation turn. Both map INTO the taxonomy below.
 *
 * 2. DECAY, RATHER THAN A RUNNING TOTAL. A mistake from March should not outrank one
 *    from yesterday. Scores halve every HALF_LIFE_DAYS, so an old error fades on its
 *    own and the model always reflects the learner as they are now — which is exactly
 *    the requirement that old mistakes must not permanently dominate.
 *
 * 3. DECAY LAZILY, ON WRITE. Applying it when a row is touched means no scheduled job,
 *    no worker dependency, and no cost. A row nobody has touched for months is stale in
 *    storage but correct on read, because readers decay to "now" before ranking.
 */

/**
 * Scores halve every three weeks.
 *
 * Short enough that fixing a weakness shows up within a couple of study sessions; long
 * enough that a fortnight's holiday does not erase what the app knows about a learner.
 */
export const HALF_LIFE_DAYS = 21;

/** Damps the ratio so a single error on a fresh concept cannot top the ranking. */
const PRIORITY_SMOOTHING = 1;

// weakness() is declared below practicePriority() but used by it — function
// declarations hoist, and keeping the two adjacent to their shared smoothing constant
// reads better than ordering by dependency.

export interface MasteryScores {
  errorScore:   number;
  successScore: number;
}

// ── The concept taxonomy ──────────────────────────────────────────────────────

export type Concept =
  | 'noun-gender' | 'noun-plural'
  | 'case-nominative' | 'case-accusative' | 'case-dative' | 'case-genitive'
  | 'prepositions' | 'adjective-endings'
  | 'verb-conjugation' | 'verb-position'
  | 'perfekt' | 'praeteritum' | 'konjunktiv' | 'passive'
  | 'modal-verbs' | 'separable-verbs' | 'reflexive-verbs'
  | 'relative-clauses' | 'negation' | 'pronouns'
  | 'other';

/**
 * ORDER IS SIGNIFICANT — first match wins.
 *
 * The overlaps are deliberate, not sloppy. "a1-prepositions-dative" is a preposition
 * lesson, not a general Dativ lesson, so `prepositions` is checked before the cases;
 * that is also what makes the conversation tag "dativ_nach_praeposition" land on
 * prepositions, which is the concept a learner actually needs to drill.
 *
 * Both English content slugs and German model-invented tags are matched, because the
 * two signal sources speak different languages about the same grammar.
 */
const CONCEPT_PATTERNS: Array<[Concept, RegExp]> = [
  ['prepositions',      /prepositio|präpositio|praepositio|two-way|wechsel/i],
  ['adjective-endings', /adjective-ending|adjektivend|adjektivdeklination|adjective.*case/i],
  ['modal-verbs',       /modal/i],
  ['separable-verbs',   /separable|inseparable|trennbar|untrennbar/i],
  ['reflexive-verbs',   /reflexiv/i],
  ['konjunktiv',        /konjunktiv|subjunctive|wuerde|würde/i],
  ['passive',           /passiv|passive/i],
  ['relative-clauses',  /relativ/i],
  ['perfekt',           /perfekt|perfect|partizip|participle/i],
  ['praeteritum',       /präteritum|praeteritum|preterite|imperfekt|simple-past/i],
  ['verb-position',     /verb-second|v2-rule|word-order|wortstellung|verbstellung|satzstellung|nebensatz|subordinate|clause-order|position/i],
  ['case-genitive',     /genitiv|genitive/i],
  ['case-dative',       /dativ|dative/i],
  ['case-accusative',   /akkusativ|accusative/i],
  ['case-nominative',   /nominativ|nominative/i],
  ['noun-plural',       /plural/i],
  ['noun-gender',       /gender|genus|artikel|article|der-die-das/i],
  ['negation',          /negation|nicht|kein/i],
  ['pronouns',          /pronoun|pronomen/i],
  ['verb-conjugation',  /conjugat|konjugat|present-tense|verb-form|tense/i],
];

/**
 * Maps a content topic id or a model-invented conceptTag onto the taxonomy.
 *
 * Returns 'other' rather than throwing or dropping the signal: an unrecognised tag is
 * still evidence the learner got something wrong, and a growing 'other' bucket is the
 * signal that the taxonomy needs extending. Losing it silently would hide that.
 */
export function toConcept(raw: string | null | undefined): Concept {
  if (!raw) return 'other';
  const found = CONCEPT_PATTERNS.find(([, pattern]) => pattern.test(raw));
  return found ? found[0] : 'other';
}

/** Exposed so a test can assert the taxonomy and the patterns stay in step. */
export function knownConcepts(): Concept[] {
  return CONCEPT_PATTERNS.map(([concept]) => concept).concat('other');
}

// ── Decay ─────────────────────────────────────────────────────────────────────

/** Fraction of a score surviving after `days`. 1 for a non-positive interval. */
export function decayFactor(days: number): number {
  if (!Number.isFinite(days) || days <= 0) return 1;
  return 0.5 ** (days / HALF_LIFE_DAYS);
}

export function daysBetween(from: Date, to: Date): number {
  return (to.getTime() - from.getTime()) / 86_400_000;
}

/** Ages both scores to `now`. Pure — the DB layer decides when to persist the result. */
export function decayScores(scores: MasteryScores, decayedAt: Date, now: Date): MasteryScores {
  const factor = decayFactor(daysBetween(decayedAt, now));
  return {
    errorScore:   scores.errorScore   * factor,
    successScore: scores.successScore * factor,
  };
}

/**
 * How badly this concept needs practice. Higher is more urgent, never negative.
 *
 * `errorScore × weakness` — how much wrongness there is, weighted by how wrong-prone
 * the concept is. Both inputs are already decayed, so recency is built in.
 *
 * The obvious formula, errors / (1 + successes), is wrong here and a test caught it:
 * the success count cancels the error magnitude, so two errors on a never-practised
 * concept (2 / 1 = 2) outranked twenty recent errors mixed with twelve successes
 * (20 / 13 = 1.5). Multiplying instead keeps both signals: 20 errors at a 61% error
 * rate scores 12.1 against the newcomer's 1.3, which is the right order to hand a
 * learner.
 *
 * Because decay scales both factors, an ageing mistake loses urgency quadratically —
 * a 90-day-old error ranks ~77x below the same error made yesterday.
 */
export function practicePriority(scores: MasteryScores): number {
  if (scores.errorScore <= 0) return 0;
  return scores.errorScore * weakness(scores);
}

/**
 * Error rate over the decayed window, 0..1, smoothed.
 *
 * Reported alongside priority because they answer different questions: priority ranks
 * what to do next, this says how shaky the concept actually is. A concept with two
 * errors and no successes is 67% shaky but barely urgent.
 */
export function weakness(scores: MasteryScores): number {
  const total = scores.errorScore + scores.successScore;
  if (total <= 0) return 0;
  return scores.errorScore / (total + PRIORITY_SMOOTHING);
}

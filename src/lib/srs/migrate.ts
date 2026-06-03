/**
 * SM2 → FSRS v4.5 state mapping.
 *
 * Called once per card during the Phase 5 migration. Never called again
 * after the card has been reviewed under FSRS.
 *
 * Approved mapping (Phase 5 design doc):
 *   status='new'         → S = 0          sentinel; first review calls initCard(rating),
 *                                          never scheduleReview. S=0 is intentional:
 *                                          retrievability is never called on these cards
 *                                          because the review path checks status='new' first.
 *   status='learning'    → S = max(1, interval)   partially reviewed; preserve progress
 *   status='learn_again' → S = max(1, interval)   lapsed; treat same as learning
 *   status='review'      → S = max(1, interval)   active; interval ≈ days at 90% retention
 *   status='mastered'    → S = max(1, interval)   active; same rule as review
 *   status='suspended'   → S = max(1, existing S or interval)   preserve, won't be reviewed
 *   status='leech'       → S = max(1, existing S or interval)   same
 *
 *   difficulty = 5.0  for ALL cards — SM2 easeFactor discarded.
 *                     FSRS D self-corrects in 2–3 reviews.
 *
 *   nextReview = PRESERVED — never reset; cards stay on their existing schedule.
 *
 * First-review routing (enforced in Slice 2):
 *   status='new' (S=0)   → initCard(rating)        fresh initialisation from actual rating
 *   all other statuses   → scheduleReview(state, …) evolve existing FSRS state
 */

import type { FsrsState } from './fsrs';
import type { SRSStatus } from '../../types';

export interface Sm2MigrationInput {
  interval:        number;
  easeFactor:      number; // kept for documentation; discarded in this mapping
  repetitionCount: number;
  stability:       number;
  difficulty:      number;
  status:          SRSStatus | undefined;
}

const DEFAULT_DIFFICULTY = 5.0;

/**
 * Map an SM2 card's current state to initial FSRS (S, D) values.
 *
 * The output is written to the srs_item row; nextReview is untouched.
 * On the card's next review the FSRS scheduler takes over from these values —
 * except for new cards (S=0) which are routed to initCard() instead.
 */
export function sm2ToFsrs(card: Sm2MigrationInput): FsrsState {
  return { stability: mapStability(card), difficulty: DEFAULT_DIFFICULTY };
}

function mapStability(card: Sm2MigrationInput): number {
  const { status, interval, stability: existingS } = card;

  // New: never reviewed — leave S=0 as a sentinel so the first-review path
  // calls initCard(rating) rather than scheduleReview.
  if (!status || status === 'new') {
    return 0;
  }

  // Suspended / leech: preserve recorded stability (or fall back to interval).
  // These won't be reviewed until manually unsuspended.
  if (status === 'suspended' || status === 'leech') {
    return Math.max(1, existingS > 0 ? existingS : interval);
  }

  // All remaining statuses (learning, learn_again, review, mastered):
  // stability = max(1, interval) — interval is the best proxy for S we have
  // from SM2 data.  FSRS will self-correct D within 2–3 reviews.
  return Math.max(1, interval);
}

/**
 * Per-status mapping description — exported for migration reporting.
 */
export const MIGRATION_STRATEGY: Record<SRSStatus | 'unknown', string> = {
  new:          'S = 0 (sentinel → initCard on first review)',
  learning:     'S = max(1, interval)',
  learn_again:  'S = max(1, interval)',
  review:       'S = max(1, interval)',
  mastered:     'S = max(1, interval)',
  suspended:    'S = max(1, existing stability or interval)',
  leech:        'S = max(1, existing stability or interval)',
  unknown:      'S = 0 (sentinel → initCard on first review)',
};

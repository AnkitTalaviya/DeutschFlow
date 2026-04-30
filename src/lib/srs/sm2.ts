/**
 * Legacy SM2 wrapper — kept so old call-sites that pass 'know'/'learn_again'
 * still compile. New code should call applyRating() from scheduler.ts directly.
 */
import type { SRSItem, SRSRating } from '../../types';
import { SRS_INITIAL_INTERVAL } from './defaults';
import { applyRating, type ScheduleResult } from './scheduler';

// Re-export the old local type name so imports from sm2.ts still work
export type { SRSReviewRating } from '../../types';

export interface SRSReviewResult extends ScheduleResult {}

/** Map legacy 2-button ratings to the 4-button scale */
function legacyToV2Rating(rating: 'know' | 'learn_again'): SRSRating {
  return rating === 'know' ? 'good' : 'again';
}

export function getQualityForRating(rating: 'know' | 'learn_again' | SRSRating) {
  if (rating === 'know') return 5;
  if (rating === 'learn_again') return 1;
  const map: Record<SRSRating, number> = { again: 1, hard: 2, good: 4, easy: 5 };
  return map[rating];
}

export function getNextReviewLabel(nextReview: string) {
  const target = new Date(nextReview);
  if (Number.isNaN(target.getTime())) {
    return 'soon';
  }

  return target.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

/** Legacy entry point — accepts old 'know'/'learn_again' or new 4-button ratings */
export function applySM2Review(
  item: SRSItem,
  rating: 'know' | 'learn_again' | SRSRating,
  now = new Date(),
): SRSReviewResult {
  const v2Rating: SRSRating =
    rating === 'know' || rating === 'learn_again' ? legacyToV2Rating(rating) : rating;

  const result = applyRating(item, v2Rating, now);

  // Restore legacy quality values so old tests/callers see 5 for 'know', 1 for 'learn_again'
  if (rating === 'know') result.quality = 5;
  else if (rating === 'learn_again') result.quality = 1;

  // Patch the legacy `interval` field to respect the SRS_INITIAL_INTERVAL floor
  // that old callers expected for learn_again/again results
  if (v2Rating === 'again' && (rating === 'learn_again')) {
    result.interval = Math.max(SRS_INITIAL_INTERVAL * 0.25, Math.min(result.interval, SRS_INITIAL_INTERVAL));
  }

  return result;
}

import type { SRSItem, SRSReviewHistoryEntry, SRSStatus } from '../../types';
import { SRS_INITIAL_INTERVAL, SRS_MASTERED_INTERVAL } from './defaults';

export type SRSReviewRating = 'know' | 'learn_again';

export interface SRSReviewResult {
  quality: number;
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  status: SRSStatus;
  correctCount: number;
  mistakeCount: number;
  lastReviewedAt: string;
  reviewHistory: SRSReviewHistoryEntry[];
}

export function getQualityForRating(rating: SRSReviewRating) {
  return rating === 'know' ? 5 : 1;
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

export function applySM2Review(item: SRSItem, rating: SRSReviewRating, now = new Date()): SRSReviewResult {
  const quality = getQualityForRating(rating);
  let nextInterval = item.interval;
  let nextEase = item.easeFactor;
  let nextRepetitionCount = item.repetitionCount;
  let status: SRSStatus = item.status ?? 'new';
  let nextReviewDate = new Date(now);

  if (rating === 'know') {
    if (item.repetitionCount === 0) {
      nextInterval = 1;
    } else if (item.repetitionCount === 1) {
      nextInterval = 6;
    } else {
      nextInterval = Math.max(1, Math.round(item.interval * item.easeFactor));
    }

    nextEase = Math.max(
      1.3,
      item.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)),
    );
    nextRepetitionCount = item.repetitionCount + 1;
    nextReviewDate.setDate(nextReviewDate.getDate() + nextInterval);
    status = nextInterval >= SRS_MASTERED_INTERVAL ? 'mastered' : 'learning';
  } else {
    nextInterval = 0.25;
    nextEase = Math.max(1.3, item.easeFactor - 0.2);
    nextRepetitionCount = 0;
    nextReviewDate.setHours(nextReviewDate.getHours() + 6);
    status = 'learn_again';
  }

  const reviewedAt = now.toISOString();
  const reviewEntry: SRSReviewHistoryEntry = {
    reviewedAt,
    rating,
    quality,
    intervalAfter: nextInterval,
  };

  return {
    quality,
    nextReview: nextReviewDate.toISOString(),
    interval: rating === 'learn_again' ? Math.max(0.25, Math.min(nextInterval, SRS_INITIAL_INTERVAL)) : nextInterval,
    easeFactor: nextEase,
    repetitionCount: nextRepetitionCount,
    status,
    correctCount: (item.correctCount ?? 0) + (rating === 'know' ? 1 : 0),
    mistakeCount: (item.mistakeCount ?? 0) + (rating === 'learn_again' ? 1 : 0),
    lastReviewedAt: reviewedAt,
    reviewHistory: [...(item.reviewHistory ?? []), reviewEntry].slice(-30),
  };
}

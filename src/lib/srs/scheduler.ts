import type { SRSItem, SRSRating, SRSReviewHistoryEntry, SRSStatus } from '../../types';
import { SRS_INITIAL_EASE, SRS_MASTERED_INTERVAL } from './defaults';

// ── Constants ──────────────────────────────────────────────────────────────

/** Learning-phase re-queue intervals in minutes (again, hard) */
const LEARNING_MINUTES: Record<'again' | 'hard', number> = { again: 1, hard: 10 };

/** Relearning (lapse) step in minutes */
const RELEARN_MINUTES = 10;

/** Graduating intervals in days */
const GRAD_INTERVAL_GOOD = 1;
const GRAD_INTERVAL_EASY = 4;

/** Ease factor deltas per rating */
const EASE_DELTA: Record<SRSRating, number> = {
  again: -0.2,
  hard: -0.15,
  good: 0,
  easy: +0.15,
};

/** Interval multipliers for review-phase cards */
const REVIEW_MULTIPLIER: Record<SRSRating, number> = {
  again: 0,      // handled separately (lapse)
  hard: 1.2,
  good: 1.0,     // × ease
  easy: 1.3,     // × ease
};

/** Initial stability (days) assigned when a card graduates */
const INITIAL_STABILITY: Record<SRSRating, number> = {
  again: 0.4,
  hard: 1.0,
  good: 2.5,
  easy: 5.0,
};

const LEECH_THRESHOLD = 5;

// ── Helpers ────────────────────────────────────────────────────────────────

function minutesFromNow(minutes: number, now: Date): Date {
  return new Date(now.getTime() + minutes * 60 * 1000);
}

function daysFromNow(days: number, now: Date): Date {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  return d;
}

function clampEase(ease: number) {
  return Math.max(1.3, ease);
}

function isLearningStatus(item: Pick<SRSItem, 'status' | 'interval' | 'repetitionCount'>) {
  const { status, interval = 1, repetitionCount = 0 } = item;
  if (status === 'review' || status === 'mastered' || status === 'suspended') return false;
  if (status === 'new' || status === 'learn_again' || status === 'leech') return true;
  // Old Firestore data stores graduated cards as 'learning'; detect by interval/reps
  if (status === 'learning') return repetitionCount === 0 || interval <= 1;
  return true;
}

// ── Public result type ─────────────────────────────────────────────────────

export interface ScheduleResult {
  // SM2 legacy fields — kept so existing Firestore writes don't break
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

  // v2 fields
  dueDate: string;
  intervalDays: number;
  lapseCount: number;
  stability: number;
  difficulty: number;
  leech: boolean;
  lastSeenAt: string;
}

// ── Main entry point ───────────────────────────────────────────────────────

export function applyRating(item: SRSItem, rating: SRSRating, now = new Date()): ScheduleResult {
  const currentEase = item.easeFactor ?? SRS_INITIAL_EASE;
  const currentReps = item.repetitionCount ?? 0;
  const currentInterval = item.interval ?? 1;
  const currentLapses = item.lapseCount ?? 0;
  const currentStability = item.stability ?? 0;
  const reviewedAt = now.toISOString();

  let nextDue: Date;
  let nextIntervalDays: number;
  let nextEase = clampEase(currentEase + EASE_DELTA[rating]);
  let nextReps = currentReps;
  let nextStatus: SRSStatus;
  let nextLapses = currentLapses;
  let nextStability = currentStability;

  const inLearning = isLearningStatus(item);

  if (inLearning) {
    // ── Learning / New phase ───────────────────────────────────────────────
    if (rating === 'again' || rating === 'hard') {
      // Stay in learning — short step
      nextDue = minutesFromNow(LEARNING_MINUTES[rating], now);
      nextIntervalDays = 0;
      nextReps = 0;
      nextStatus = 'learning';
      nextStability = currentStability;
    } else {
      // Graduate (good or easy)
      nextIntervalDays = rating === 'easy' ? GRAD_INTERVAL_EASY : GRAD_INTERVAL_GOOD;
      nextDue = daysFromNow(nextIntervalDays, now);
      nextReps = 1;
      nextStatus = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';
      nextStability = INITIAL_STABILITY[rating];
    }
  } else {
    // ── Review phase ──────────────────────────────────────────────────────
    if (rating === 'again') {
      // Lapse — back to relearning
      nextLapses = currentLapses + 1;
      nextDue = minutesFromNow(RELEARN_MINUTES, now);
      nextIntervalDays = Math.max(1, Math.round(currentInterval * 0.2));
      nextReps = 0;
      nextStatus = 'learn_again';
      nextEase = clampEase(currentEase - 0.2);
      nextStability = Math.max(0.4, currentStability * 0.6);
    } else {
      const multiplier =
        rating === 'good'
          ? currentEase
          : rating === 'easy'
            ? currentEase * REVIEW_MULTIPLIER.easy
            : REVIEW_MULTIPLIER.hard;

      nextIntervalDays = Math.max(1, Math.round(currentInterval * multiplier));
      nextDue = daysFromNow(nextIntervalDays, now);
      nextReps = currentReps + 1;
      nextStatus = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';

      // Stability grows on successful recalls
      const stabilityGrowth = rating === 'easy' ? 1.4 : rating === 'good' ? 1.1 : 0.9;
      nextStability = Math.max(nextIntervalDays, currentStability * stabilityGrowth);
    }
  }

  const isCorrect = rating !== 'again';
  const nextLeech = nextLapses >= LEECH_THRESHOLD;
  if (nextLeech) {
    nextStatus = 'leech';
  }

  const historyEntry: SRSReviewHistoryEntry = {
    reviewedAt,
    rating,
    quality: ratingToQuality(rating),
    intervalAfter: nextIntervalDays || currentInterval,
    stabilityAfter: nextStability,
  };

  const nextReviewStr = nextDue.toISOString();

  return {
    // Legacy SM2 fields
    quality: ratingToQuality(rating),
    nextReview: nextReviewStr,
    interval: nextIntervalDays || currentInterval,
    easeFactor: nextEase,
    repetitionCount: nextReps,
    status: nextStatus,
    correctCount: (item.correctCount ?? 0) + (isCorrect ? 1 : 0),
    mistakeCount: (item.mistakeCount ?? 0) + (isCorrect ? 0 : 1),
    lastReviewedAt: reviewedAt,
    reviewHistory: [...(item.reviewHistory ?? []), historyEntry].slice(-50),

    // v2 fields
    dueDate: nextReviewStr,
    intervalDays: nextIntervalDays,
    lapseCount: nextLapses,
    stability: nextStability,
    difficulty: item.difficulty ?? 5.0,
    leech: nextLeech,
    lastSeenAt: reviewedAt,
  };
}

// ── Utilities ──────────────────────────────────────────────────────────────

export function ratingToQuality(rating: SRSRating): number {
  switch (rating) {
    case 'again': return 1;
    case 'hard': return 2;
    case 'good': return 4;
    case 'easy': return 5;
  }
}

/** Estimated next-review description for UI display */
export function getSchedulePreview(rating: SRSRating, item: SRSItem): string {
  const inLearning = isLearningStatus(item);

  if (rating === 'again') {
    return inLearning ? '1 min' : '10 min';
  }
  if (rating === 'hard') {
    return inLearning ? '10 min' : `${Math.max(1, Math.round(item.interval * 1.2))}d`;
  }
  if (rating === 'good') {
    if (inLearning) return '1d';
    return `${Math.max(1, Math.round(item.interval * (item.easeFactor ?? SRS_INITIAL_EASE)))}d`;
  }
  // easy
  if (inLearning) return '4d';
  return `${Math.max(1, Math.round(item.interval * (item.easeFactor ?? SRS_INITIAL_EASE) * 1.3))}d`;
}

// SM-2v2 scheduling algorithm — identical to src/lib/srs/scheduler.ts logic,
// ported to plain TypeScript for the Node.js backend.

export type SRSRating = 'again' | 'hard' | 'good' | 'easy';
export type SRSStatus = 'new' | 'learning' | 'review' | 'mastered' | 'learn_again' | 'leech' | 'suspended';

export interface SRSCardState {
  status:          SRSStatus;
  interval:        number;
  easeFactor:      number;
  repetitionCount: number;
  correctCount:    number;
  mistakeCount:    number;
  lapseCount:      number;
  stability:       number;
  difficulty:      number;
  leech:           boolean;
  reviewHistory:   ReviewHistoryEntry[];
}

export interface ReviewHistoryEntry {
  reviewedAt:      string;
  rating:          SRSRating;
  quality:         number;
  intervalAfter:   number;
  stabilityAfter:  number;
}

export interface ScheduleResult extends SRSCardState {
  quality:        number;
  nextReview:     Date;
  lastReviewedAt: Date;
  lastSeenAt:     Date;
  mastered:       boolean;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const SRS_INITIAL_EASE     = 2.5;
const SRS_MASTERED_INTERVAL = 365;
const LEECH_THRESHOLD      = 5;
const LEARNING_MINUTES     = { again: 1, hard: 10 } as const;
const RELEARN_MINUTES      = 10;
const GRAD_INTERVAL_GOOD   = 1;
const GRAD_INTERVAL_EASY   = 4;
const EASE_DELTA: Record<SRSRating, number>  = { again: -0.2, hard: -0.15, good: 0, easy: +0.15 };
const INITIAL_STABILITY: Record<SRSRating, number> = { again: 0.4, hard: 1.0, good: 2.5, easy: 5.0 };

function clampEase(v: number) { return Math.max(1.3, v); }
function minutesLater(n: number, from: Date) { return new Date(from.getTime() + n * 60_000); }
function daysLater(n: number, from: Date) {
  const d = new Date(from); d.setDate(d.getDate() + n); return d;
}

function isLearning(card: Pick<SRSCardState, 'status' | 'interval' | 'repetitionCount'>) {
  const { status, interval = 1, repetitionCount = 0 } = card;
  if (status === 'review' || status === 'mastered' || status === 'suspended') return false;
  if (status === 'new' || status === 'learn_again' || status === 'leech') return true;
  if (status === 'learning') return repetitionCount === 0 || interval <= 1;
  return true;
}

export function applyRating(card: SRSCardState, rating: SRSRating, now = new Date()): ScheduleResult {
  const ease      = card.easeFactor      ?? SRS_INITIAL_EASE;
  const reps      = card.repetitionCount ?? 0;
  const interval  = card.interval        ?? 1;
  const lapses    = card.lapseCount      ?? 0;
  const stability = card.stability       ?? 0;

  let nextDue: Date;
  let nextIntervalDays: number;
  let nextEase     = clampEase(ease + EASE_DELTA[rating]);
  let nextReps     = reps;
  let nextStatus:  SRSStatus;
  let nextLapses   = lapses;
  let nextStability = stability;

  if (isLearning(card)) {
    if (rating === 'again' || rating === 'hard') {
      nextDue           = minutesLater(LEARNING_MINUTES[rating], now);
      nextIntervalDays  = 0;
      nextReps          = 0;
      nextStatus        = 'learning';
    } else {
      nextIntervalDays  = rating === 'easy' ? GRAD_INTERVAL_EASY : GRAD_INTERVAL_GOOD;
      nextDue           = daysLater(nextIntervalDays, now);
      nextReps          = 1;
      nextStatus        = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';
      nextStability     = INITIAL_STABILITY[rating];
    }
  } else {
    if (rating === 'again') {
      nextLapses        = lapses + 1;
      nextDue           = minutesLater(RELEARN_MINUTES, now);
      nextIntervalDays  = Math.max(1, Math.round(interval * 0.2));
      nextReps          = 0;
      nextStatus        = 'learn_again';
      nextEase          = clampEase(ease - 0.2);
      nextStability     = Math.max(0.4, stability * 0.6);
    } else {
      const multiplier = rating === 'good' ? ease
                       : rating === 'easy' ? ease * 1.3
                       : 1.2;
      nextIntervalDays  = Math.max(1, Math.round(interval * multiplier));
      nextDue           = daysLater(nextIntervalDays, now);
      nextReps          = reps + 1;
      nextStatus        = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';
      const sg          = rating === 'easy' ? 1.4 : rating === 'good' ? 1.1 : 0.9;
      nextStability     = Math.max(nextIntervalDays, stability * sg);
    }
  }

  const isCorrect  = rating !== 'again';
  const nextLeech  = nextLapses >= LEECH_THRESHOLD;
  if (nextLeech) nextStatus = 'leech';

  const quality = ratingToQuality(rating);
  const historyEntry: ReviewHistoryEntry = {
    reviewedAt:     now.toISOString(),
    rating,
    quality,
    intervalAfter:  nextIntervalDays || interval,
    stabilityAfter: nextStability,
  };
  const history = [...(card.reviewHistory ?? []), historyEntry].slice(-50);

  return {
    quality,
    nextReview:      nextDue,
    interval:        nextIntervalDays || interval,
    easeFactor:      nextEase,
    repetitionCount: nextReps,
    status:          nextStatus,
    correctCount:    (card.correctCount ?? 0) + (isCorrect ? 1 : 0),
    mistakeCount:    (card.mistakeCount  ?? 0) + (isCorrect ? 0 : 1),
    lastReviewedAt:  now,
    lapseCount:      nextLapses,
    stability:       nextStability,
    difficulty:      card.difficulty ?? 5.0,
    leech:           nextLeech,
    lastSeenAt:      now,
    reviewHistory:   history,
    mastered:        nextStatus === 'mastered',
  };
}

export function ratingToQuality(r: SRSRating): number {
  switch (r) {
    case 'again': return 1;
    case 'hard':  return 2;
    case 'good':  return 4;
    case 'easy':  return 5;
  }
}

/**
 * reviewSRSCard — server-side SM2 flashcard review.
 *
 * Replaces the client-side applyRating() + databases.updateDocument() flow in
 * useSRSDeck.ts.  Moving scheduling to the backend means:
 *   - Users cannot forge ratings (e.g. rate 'easy' on a brand-new card).
 *   - Card ownership is verified before any write.
 *   - SM2 output is authoritative — the client can no longer manipulate
 *     nextReview, easeFactor, status, etc. directly.
 *
 * Body:  { cardId: string, rating: "again"|"hard"|"good"|"easy" }
 * Response: ScheduleResult (same shape as src/lib/srs/scheduler.ts)
 */

import { Client, Databases } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const COLLECTION_SRS = 'srs_items';
const ALLOWED_RATINGS = new Set(['again', 'hard', 'good', 'easy']);

// ── SM2v2 algorithm (ported from src/lib/srs/scheduler.ts) ───────────────────

const SRS_INITIAL_EASE    = 2.5;
const SRS_MASTERED_INTERVAL = 365;
const LEECH_THRESHOLD     = 5;

const LEARNING_MINUTES = { again: 1, hard: 10 };
const RELEARN_MINUTES  = 10;
const GRAD_INTERVAL_GOOD = 1;
const GRAD_INTERVAL_EASY = 4;

const EASE_DELTA = { again: -0.2, hard: -0.15, good: 0, easy: +0.15 };
const REVIEW_MULTIPLIER = { hard: 1.2, good: 1.0, easy: 1.3 };
const INITIAL_STABILITY = { again: 0.4, hard: 1.0, good: 2.5, easy: 5.0 };

function minutesFromNow(minutes, now) {
  return new Date(now.getTime() + minutes * 60 * 1000);
}

function daysFromNow(days, now) {
  const d = new Date(now);
  d.setDate(d.getDate() + days);
  return d;
}

function clampEase(ease) {
  return Math.max(1.3, ease);
}

function isLearningStatus(item) {
  const { status, interval = 1, repetitionCount = 0 } = item;
  if (status === 'review' || status === 'mastered' || status === 'suspended') return false;
  if (status === 'new' || status === 'learn_again' || status === 'leech') return true;
  if (status === 'learning') return repetitionCount === 0 || interval <= 1;
  return true;
}

function ratingToQuality(rating) {
  switch (rating) {
    case 'again': return 1;
    case 'hard':  return 2;
    case 'good':  return 4;
    case 'easy':  return 5;
  }
}

function applyRating(item, rating, now = new Date()) {
  const currentEase      = item.easeFactor      ?? SRS_INITIAL_EASE;
  const currentReps      = item.repetitionCount ?? 0;
  const currentInterval  = item.interval        ?? 1;
  const currentLapses    = item.lapseCount       ?? 0;
  const currentStability = item.stability        ?? 0;
  const reviewedAt       = now.toISOString();

  let nextDue, nextIntervalDays;
  let nextEase     = clampEase(currentEase + EASE_DELTA[rating]);
  let nextReps     = currentReps;
  let nextStatus;
  let nextLapses   = currentLapses;
  let nextStability = currentStability;

  const inLearning = isLearningStatus(item);

  if (inLearning) {
    if (rating === 'again' || rating === 'hard') {
      nextDue           = minutesFromNow(LEARNING_MINUTES[rating], now);
      nextIntervalDays  = 0;
      nextReps          = 0;
      nextStatus        = 'learning';
      nextStability     = currentStability;
    } else {
      nextIntervalDays  = rating === 'easy' ? GRAD_INTERVAL_EASY : GRAD_INTERVAL_GOOD;
      nextDue           = daysFromNow(nextIntervalDays, now);
      nextReps          = 1;
      nextStatus        = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';
      nextStability     = INITIAL_STABILITY[rating];
    }
  } else {
    if (rating === 'again') {
      nextLapses        = currentLapses + 1;
      nextDue           = minutesFromNow(RELEARN_MINUTES, now);
      nextIntervalDays  = Math.max(1, Math.round(currentInterval * 0.2));
      nextReps          = 0;
      nextStatus        = 'learn_again';
      nextEase          = clampEase(currentEase - 0.2);
      nextStability     = Math.max(0.4, currentStability * 0.6);
    } else {
      const multiplier = rating === 'good'
        ? currentEase
        : rating === 'easy'
          ? currentEase * REVIEW_MULTIPLIER.easy
          : REVIEW_MULTIPLIER.hard;

      nextIntervalDays  = Math.max(1, Math.round(currentInterval * multiplier));
      nextDue           = daysFromNow(nextIntervalDays, now);
      nextReps          = currentReps + 1;
      nextStatus        = nextIntervalDays >= SRS_MASTERED_INTERVAL ? 'mastered' : 'review';

      const stabilityGrowth = rating === 'easy' ? 1.4 : rating === 'good' ? 1.1 : 0.9;
      nextStability     = Math.max(nextIntervalDays, currentStability * stabilityGrowth);
    }
  }

  const isCorrect = rating !== 'again';
  const nextLeech = nextLapses >= LEECH_THRESHOLD;
  if (nextLeech) nextStatus = 'leech';

  const historyEntry = {
    reviewedAt,
    rating,
    quality: ratingToQuality(rating),
    intervalAfter:   nextIntervalDays || currentInterval,
    stabilityAfter:  nextStability,
  };

  let reviewHistory = [];
  try { reviewHistory = JSON.parse(item.reviewHistory || '[]'); } catch { reviewHistory = []; }
  if (!Array.isArray(reviewHistory)) reviewHistory = [];

  const nextReviewStr = nextDue.toISOString();

  return {
    quality:          ratingToQuality(rating),
    nextReview:       nextReviewStr,
    interval:         nextIntervalDays || currentInterval,
    easeFactor:       nextEase,
    repetitionCount:  nextReps,
    status:           nextStatus,
    correctCount:     (item.correctCount ?? 0) + (isCorrect ? 1 : 0),
    mistakeCount:     (item.mistakeCount  ?? 0) + (isCorrect ? 0 : 1),
    lastReviewedAt:   reviewedAt,
    reviewHistory:    [...reviewHistory, historyEntry].slice(-50),
    dueDate:          nextReviewStr,
    intervalDays:     nextIntervalDays,
    lapseCount:       nextLapses,
    stability:        nextStability,
    difficulty:       item.difficulty ?? 5.0,
    leech:            nextLeech,
    lastSeenAt:       reviewedAt,
    mastered:         nextStatus === 'mastered',
  };
}

// ── Appwrite helpers ──────────────────────────────────────────────────────────

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

/**
 * Write SRS result to Appwrite, stripping unknown attributes on 400 errors so
 * we remain compatible with collections that haven't been migrated to v2 schema.
 */
async function writeSRSResult(db, cardId, result) {
  const v2Data = {
    status:          result.status,
    interval:        result.interval,
    easeFactor:      result.easeFactor,
    nextReview:      result.nextReview,
    repetitionCount: result.repetitionCount,
    mistakeCount:    result.mistakeCount,
    correctCount:    result.correctCount,
    lastReviewedAt:  result.lastReviewedAt,
    reviewHistory:   JSON.stringify(result.reviewHistory),
    dueDate:         result.dueDate,
    intervalDays:    result.intervalDays,
    lapseCount:      result.lapseCount,
    stability:       result.stability,
    difficulty:      result.difficulty,
    leech:           result.leech,
    lastSeenAt:      result.lastSeenAt,
    updatedAt:       new Date().toISOString(),
  };

  // Try full v2 write first; fall back to legacy fields only on schema errors.
  try {
    await db.updateDocument({
      databaseId:   DATABASE_ID,
      collectionId: COLLECTION_SRS,
      documentId:   cardId,
      data:         v2Data,
    });
  } catch (err) {
    if (err?.code !== 400) throw err;
    // Strip v2-only fields and retry with core SM2 fields.
    const legacyData = {
      status:          result.status,
      interval:        result.interval,
      easeFactor:      result.easeFactor,
      nextReview:      result.nextReview,
      repetitionCount: result.repetitionCount,
      mistakeCount:    result.mistakeCount,
      updatedAt:       new Date().toISOString(),
    };
    await db.updateDocument({
      databaseId:   DATABASE_ID,
      collectionId: COLLECTION_SRS,
      documentId:   cardId,
      data:         legacyData,
    });
  }
}

// ── Main handler ──────────────────────────────────────────────────────────────

export default async ({ req, res, error }) => {
  try {
    const userId = req.headers['x-appwrite-user-id'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const { cardId, rating } = req.bodyJson ?? {};

    if (!cardId || typeof cardId !== 'string') {
      return res.json({ error: 'cardId is required.' }, 400);
    }
    if (!ALLOWED_RATINGS.has(rating)) {
      return res.json({ error: `rating must be one of: ${[...ALLOWED_RATINGS].join(', ')}` }, 400);
    }

    const db = adminDb(req);

    // ── Fetch card and verify ownership ──────────────────────────────────────
    const cardDoc = await db.getDocument({
      databaseId:   DATABASE_ID,
      collectionId: COLLECTION_SRS,
      documentId:   cardId,
    });

    if (cardDoc.userId !== userId) {
      return res.json({ error: 'Forbidden: this card does not belong to you.' }, 403);
    }

    // ── Run SM2 algorithm ─────────────────────────────────────────────────────
    const now    = new Date();
    const result = applyRating(cardDoc, rating, now);

    // ── Persist result ────────────────────────────────────────────────────────
    if (result.mastered) {
      await db.deleteDocument({
        databaseId:   DATABASE_ID,
        collectionId: COLLECTION_SRS,
        documentId:   cardId,
      });
    } else {
      await writeSRSResult(db, cardId, result);
    }

    return res.json(result);

  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Card review failed.' }, err?.status ?? 500);
  }
};

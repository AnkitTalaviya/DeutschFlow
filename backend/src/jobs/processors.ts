/**
 * BullMQ job processor functions.
 *
 * Each function receives a Job and performs the actual work.
 * Returning normally = job success.  Throwing = job failure (BullMQ will retry).
 */

import type { Job } from 'bullmq';
import { and, eq, lt } from 'drizzle-orm';
import { db }           from '../db/client.js';
import { notification, userStreak, conversationTurn, srsItem, grammarProgress } from '../db/schema.js';
import { logger }       from '../lib/logger.js';
import { recordMasterySignal } from '../lib/topic-mastery-store.js';
import type { NotificationJobData, StreakCleanupJobData, ConversationReviewJobData } from '../lib/queue.js';
import type { CorrectionNote } from '../db/schema.js';

// ── Notification delivery ─────────────────────────────────────────────────────

export async function processNotification(job: Job<NotificationJobData>): Promise<void> {
  const { targetUserId, type, actorId, actorDisplayName, actorPhotoURL, message, meta } = job.data;

  await db.insert(notification).values({
    userId:           targetUserId,
    type,
    actorId,
    actorDisplayName,
    actorPhotoURL,
    message,
    meta:             meta ?? null,
  });

  logger.info('job:notification:sent', { targetUserId, type, jobId: job.id });
}

// ── Conversation review — extract mistakes → srsItem + grammarProgress upserts ─
// Vocabulary corrections → new/updated srsItem (for flashcard review).
// Grammar/register corrections → grammarProgress stub (marks topic as needing work).
//   Uses onConflictDoNothing so existing quiz scores are never overwritten.

export async function processConversationReview(job: Job<ConversationReviewJobData>): Promise<void> {
  const { sessionId, userId, scenarioId } = job.data;

  const turns = await db.select()
    .from(conversationTurn)
    .where(and(eq(conversationTurn.sessionId, sessionId), eq(conversationTurn.role, 'character')));

  let vocabCreated  = 0;
  let vocabUpdated  = 0;
  let grammarStubs  = 0;

  for (const turn of turns) {
    const note = turn.correctionNote as CorrectionNote;
    if (!note?.hasError) continue;

    if (note.type === 'vocabulary' && note.targetLemma) {
      // ── Vocabulary: upsert srsItem ──────────────────────────────────────────
      const normalizedWord = note.targetLemma.toLowerCase().trim();
      if (!normalizedWord) continue;

      const [existing] = await db.select({ id: srsItem.id, mistakeCount: srsItem.mistakeCount })
        .from(srsItem)
        .where(and(eq(srsItem.userId, userId), eq(srsItem.normalizedWord, normalizedWord)))
        .limit(1);

      if (existing) {
        await db.update(srsItem)
          .set({ mistakeCount: (existing.mistakeCount ?? 0) + 1, updatedAt: new Date() })
          .where(eq(srsItem.id, existing.id));
        vocabUpdated++;
      } else {
        await db.insert(srsItem).values({
          id:              crypto.randomUUID(),
          userId,
          word:            note.targetLemma,
          normalizedWord,
          translation:     '',
          source:          'conversation',
          tags:            [scenarioId, note.conceptTag].filter(Boolean),
          notes:           `Mistake: "${note.original}" → "${note.corrected}"`,
          status:          'new',
          interval:        1,
          easeFactor:      2.5,
          repetitionCount: 0,
          correctCount:    0,
          mistakeCount:    1,
          lapseCount:      0,
          stability:       0,
          difficulty:      5.0,
          nextReview:      new Date(),
        });
        vocabCreated++;
      }
    } else if ((note.type === 'grammar' || note.type === 'register') && note.conceptTag) {
      // ── Grammar/register: stub grammarProgress row for the concept ──────────
      // onConflictDoNothing preserves any existing quiz scores — we only create
      // the row if it doesn't exist, signalling "this topic needs attention."
      await db.insert(grammarProgress)
        .values({ userId, topicId: note.conceptTag })
        .onConflictDoNothing();
      grammarStubs++;

      // The stub above is idempotent, so it records THAT a concept was once missed and
      // can never record that it was missed again. This counts every occurrence into
      // the decayed memory, which is what turns "failed Dativ once" into "keeps failing
      // Dativ". conceptTag is free text the model invented, so it is normalised rather
      // than trusted as a key.
      await recordMasterySignal({
        userId,
        rawTopic:  note.conceptTag,
        errors:    1,
        successes: 0,
      });
    }
  }

  logger.info('job:conversation-review:complete', {
    sessionId, userId, vocabCreated, vocabUpdated, grammarStubs, jobId: job.id,
  });
}

// ── Streak cleanup ────────────────────────────────────────────────────────────
// Zeroes out every row whose last_study_date is neither today nor yesterday.
// This runs on a schedule (via a cron-like BullMQ repeatable job) so stale
// streaks are corrected even for users who never open the app again.

export async function processStreakCleanup(job: Job<StreakCleanupJobData>): Promise<void> {
  const today      = new Date().toISOString().slice(0, 10);
  const yesterday  = (() => {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  })();

  // Zero out any streak whose last study day is BEFORE yesterday.
  //
  // This was `lte`, which includes yesterday — that is, everyone with a healthy
  // active streak. The comment that used to sit below acknowledged the wrong
  // operator and described a re-query to correct it; no such re-query was ever
  // written. Had this job been running, it would have zeroed every live streak
  // once a day, and the number would have flickered 11 -> 0 -> 12 as the next
  // session resurrected it from profile.streak.
  //
  // It has never run: no Procfile declares a `worker:` process type. Fixed here
  // so that enabling the worker is safe.
  const { rowCount } = await db
    .update(userStreak)
    .set({ currentStreak: 0, updatedAt: new Date() })
    .where(lt(userStreak.lastStudyDate, yesterday));

  logger.info('job:streak-cleanup:complete', {
    zeroed: rowCount ?? 0,
    today,
    triggeredAt: job.data.triggeredAt,
    jobId: job.id,
  });
}

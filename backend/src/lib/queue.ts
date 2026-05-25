/**
 * BullMQ queue definitions.
 *
 * One Queue instance per job type is created lazily (only when Redis is available).
 * Callers can always call enqueue*() safely — if Redis is unavailable the work is
 * either done inline (notifications) or skipped (scheduled cleanup).
 */

import { Queue } from 'bullmq';
import { getQueueRedis } from './redis.js';
import { logger }        from './logger.js';

// ── Job payload types ─────────────────────────────────────────────────────────

export interface NotificationJobData {
  targetUserId:     string;
  type:             'follow' | 'game_challenge' | 'game_challenge_result' | 'game_reaction' | 'system';
  actorId:          string;
  actorDisplayName: string;
  actorPhotoURL:    string;
  message:          string;
  meta?:            Record<string, unknown>;
}

export interface StreakCleanupJobData {
  triggeredAt: string; // ISO string
}

export interface ConversationReviewJobData {
  sessionId: string;
  userId:    string;
  scenarioId: string;
}

// ── Queue factory ─────────────────────────────────────────────────────────────

function makeQueue<T>(name: string): Queue<T> | null {
  const conn = getQueueRedis();
  if (!conn) return null;

  return new Queue<T>(name, {
    connection: conn,
    defaultJobOptions: {
      attempts:    3,
      backoff:     { type: 'exponential', delay: 2_000 },
      removeOnComplete: { count: 200 },
      removeOnFail:     { count: 500 },
    },
  });
}

// Queues are created once at module load (lazy – only when Redis is up).
let _notificationQueue: Queue<NotificationJobData> | null = null;
let _streakCleanupQueue: Queue<StreakCleanupJobData> | null = null;
let _conversationReviewQueue: Queue<ConversationReviewJobData> | null = null;

export function getNotificationQueue(): Queue<NotificationJobData> | null {
  if (!_notificationQueue) _notificationQueue = makeQueue<NotificationJobData>('notifications');
  return _notificationQueue;
}

export function getStreakCleanupQueue(): Queue<StreakCleanupJobData> | null {
  if (!_streakCleanupQueue) _streakCleanupQueue = makeQueue<StreakCleanupJobData>('streak-cleanup');
  return _streakCleanupQueue;
}

export function getConversationReviewQueue(): Queue<ConversationReviewJobData> | null {
  if (!_conversationReviewQueue) {
    _conversationReviewQueue = makeQueue<ConversationReviewJobData>('conversation-review');
  }
  return _conversationReviewQueue;
}

// ── Enqueue helpers ───────────────────────────────────────────────────────────

/** Returns true if the job was enqueued, false if Redis is unavailable. */
export async function enqueueNotification(data: NotificationJobData): Promise<boolean> {
  const q = getNotificationQueue();
  if (!q) return false; // Redis unavailable — caller handles inline fallback

  try {
    await q.add('send', data, { priority: 10 });
    return true;
  } catch (err) {
    logger.warn('queue:notification-enqueue-failed', { targetUserId: data.targetUserId }, err as Error);
    return false;
  }
}

export async function enqueueConversationReview(data: ConversationReviewJobData): Promise<boolean> {
  const q = getConversationReviewQueue();
  if (!q) return false;

  try {
    await q.add('review', data);
    return true;
  } catch (err) {
    logger.warn('queue:conversation-review-enqueue-failed', { sessionId: data.sessionId }, err as Error);
    return false;
  }
}

export async function enqueueStreakCleanup(): Promise<void> {
  const q = getStreakCleanupQueue();
  if (!q) return;

  try {
    await q.add('cleanup', { triggeredAt: new Date().toISOString() }, {
      jobId: `streak-cleanup:${new Date().toISOString().slice(0, 10)}`, // deduplicate by date
    });
  } catch (err) {
    logger.warn('queue:streak-cleanup-enqueue-failed', {}, err as Error);
  }
}

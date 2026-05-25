/**
 * Worker dyno entry point.
 *
 * Runs BullMQ workers for background jobs: notification delivery, streak cleanup.
 * Started by the `worker` process in Procfile.
 *
 * This process has no HTTP server.  It only needs Redis + Postgres.
 */

import 'dotenv/config';
import { Worker } from 'bullmq';
import { getQueueRedis }          from './lib/redis.js';
import { logger }                 from './lib/logger.js';
import { processNotification, processStreakCleanup, processConversationReview } from './jobs/processors.js';
import { getStreakCleanupQueue, getConversationReviewQueue } from './lib/queue.js';

const conn = getQueueRedis();

if (!conn) {
  logger.error('worker:no-redis', {}, new Error('REDIS_URL is required for the worker dyno'));
  process.exit(1);
}

// ── Notification worker ───────────────────────────────────────────────────────

const notificationWorker = new Worker('notifications', processNotification, {
  connection: conn,
  concurrency: 20,
});

notificationWorker.on('completed', (job) =>
  logger.info('worker:notification:done', { jobId: job.id }),
);
notificationWorker.on('failed', (job, err) =>
  logger.error('worker:notification:failed', { jobId: job?.id }, err),
);

// ── Streak cleanup worker ─────────────────────────────────────────────────────

const streakWorker = new Worker('streak-cleanup', processStreakCleanup, {
  connection: conn,
  concurrency: 1,
});

streakWorker.on('completed', (job) =>
  logger.info('worker:streak-cleanup:done', { jobId: job.id }),
);
streakWorker.on('failed', (job, err) =>
  logger.error('worker:streak-cleanup:failed', { jobId: job?.id }, err),
);

// ── Conversation review worker ────────────────────────────────────────────────

const convReviewConn = getQueueRedis();
if (convReviewConn) {
  const conversationReviewWorker = new Worker('conversation-review', processConversationReview, {
    connection: convReviewConn,
    concurrency: 5,
  });

  conversationReviewWorker.on('completed', (job) =>
    logger.info('worker:conversation-review:done', { jobId: job.id }),
  );
  conversationReviewWorker.on('failed', (job, err) =>
    logger.error('worker:conversation-review:failed', { jobId: job?.id }, err),
  );
}

// Ensure queue singleton is initialised (no-op if Redis is down)
getConversationReviewQueue();

// ── Schedule daily streak cleanup (runs once per day at ~00:05 UTC) ───────────

async function scheduleRepeatedJobs(): Promise<void> {
  const q = getStreakCleanupQueue();
  if (!q) return;

  // Add a repeatable job that triggers daily.
  // BullMQ deduplicates by jobId, so this is safe to call on every worker boot.
  await q.add(
    'cleanup',
    { triggeredAt: new Date().toISOString() },
    {
      repeat: { pattern: '5 0 * * *' }, // 00:05 UTC daily
    },
  );
  logger.info('worker:streak-cleanup:scheduled');
}

scheduleRepeatedJobs().catch((err) =>
  logger.error('worker:schedule-failed', {}, err),
);

// ── Graceful shutdown ─────────────────────────────────────────────────────────

async function shutdown(): Promise<void> {
  logger.info('worker:shutdown-start');
  await Promise.all([
    notificationWorker.close(),
    streakWorker.close(),
  ]);
  logger.info('worker:shutdown-complete');
  process.exit(0);
}

process.on('SIGTERM', shutdown);
process.on('SIGINT',  shutdown);

logger.info('worker:started', { pid: process.pid });

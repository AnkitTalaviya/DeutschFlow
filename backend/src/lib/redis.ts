/**
 * Shared ioredis client.
 *
 * Returns null when REDIS_URL is not configured (development / feature-flag off).
 * All callers must handle the null case gracefully — Redis is an enhancement, not a hard
 * requirement for the app to boot.
 *
 * BullMQ requires maxRetriesPerRequest: null on its connection.  Use
 * getQueueRedis() for queue-bound clients so the main app client keeps normal retry semantics.
 */

import { Redis } from 'ioredis';
import { logger } from './logger.js';

// ── App client (caching, idempotency, rate-limiting) ─────────────────────────

let _appClient: Redis | null = null;

export function getRedis(): Redis | null {
  if (!process.env.REDIS_URL) return null;

  if (!_appClient) {
    _appClient = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: 3,
      enableReadyCheck:     false,
      lazyConnect:          true,
      tls:                  process.env.REDIS_URL.startsWith('rediss://') ? { rejectUnauthorized: false } : undefined,
    });

    _appClient.on('connect',  () => logger.info('redis:connected'));
    _appClient.on('ready',    () => logger.info('redis:ready'));
    _appClient.on('error',    (err: Error) => logger.warn('redis:error', {}, err));
    _appClient.on('close',    () => logger.warn('redis:closed'));

    _appClient.connect().catch(() => {});
  }

  return _appClient;
}

// ── Queue client (BullMQ requires maxRetriesPerRequest: null) ─────────────────

let _queueClient: Redis | null = null;

export function getQueueRedis(): Redis | null {
  if (!process.env.REDIS_URL) return null;

  if (!_queueClient) {
    _queueClient = new Redis(process.env.REDIS_URL, {
      maxRetriesPerRequest: null,
      enableReadyCheck:     false,
      tls:                  process.env.REDIS_URL.startsWith('rediss://') ? { rejectUnauthorized: false } : undefined,
    });
    _queueClient.on('error', (err: Error) => logger.warn('redis:queue-error', {}, err));
  }

  return _queueClient;
}

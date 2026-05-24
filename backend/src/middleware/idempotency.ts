/**
 * AI call idempotency cache.
 *
 * When a client sends an X-Idempotency-Key header we cache the first successful
 * response for that (userId + key) pair for IDEMPOTENCY_TTL_S seconds.
 * Identical retries within the window return the cached response and do NOT
 * deduct another credit — protecting users from double-charges on network retries.
 *
 * Storage strategy:
 *   • Redis available  → SETEX with 30-minute TTL (works correctly across multiple dynos)
 *   • Redis unavailable → in-memory Map fallback (single-dyno only, still prevents
 *                          same-process double-charges)
 */

import { getRedis } from '../lib/redis.js';
import { logger }   from '../lib/logger.js';

const IDEMPOTENCY_TTL_S  = 30 * 60;       // 30 minutes (Redis)
const IDEMPOTENCY_TTL_MS = IDEMPOTENCY_TTL_S * 1_000;
const MAX_ENTRIES        = 10_000;

interface CacheEntry {
  response:  Record<string, unknown>;
  expiresAt: number;
}

// In-memory fallback (used only when Redis is not configured)
const memCache = new Map<string, CacheEntry>();

function memCacheKey(userId: string, key: string): string {
  return `${userId}:${key}`;
}

function redisKey(userId: string, key: string): string {
  return `idempotency:${userId}:${key}`;
}

function evictExpired(): void {
  const now = Date.now();
  for (const [k, entry] of memCache) {
    if (entry.expiresAt <= now) memCache.delete(k);
  }
}

// ── Public API ────────────────────────────────────────────────────────────────

export async function getCachedResponse(
  userId: string,
  idempotencyKey: string,
): Promise<Record<string, unknown> | null> {
  const redis = getRedis();

  // ── Redis path ────────────────────────────────────────────────────────────
  if (redis) {
    try {
      const raw = await redis.get(redisKey(userId, idempotencyKey));
      if (!raw) return null;
      logger.debug('idempotency:hit:redis', { userId, cid: idempotencyKey });
      return JSON.parse(raw) as Record<string, unknown>;
    } catch (err) {
      logger.warn('idempotency:redis-get-error', { userId }, err as Error);
      // Fall through to in-memory
    }
  }

  // ── In-memory fallback ────────────────────────────────────────────────────
  const key   = memCacheKey(userId, idempotencyKey);
  const entry = memCache.get(key);
  if (!entry || entry.expiresAt <= Date.now()) {
    memCache.delete(key);
    return null;
  }
  logger.debug('idempotency:hit:memory', { userId, cid: idempotencyKey });
  return entry.response;
}

export async function setCachedResponse(
  userId: string,
  idempotencyKey: string,
  response: Record<string, unknown>,
): Promise<void> {
  const redis = getRedis();

  // ── Redis path ────────────────────────────────────────────────────────────
  if (redis) {
    try {
      await redis.setex(redisKey(userId, idempotencyKey), IDEMPOTENCY_TTL_S, JSON.stringify(response));
      return;
    } catch (err) {
      logger.warn('idempotency:redis-set-error', { userId }, err as Error);
      // Fall through to in-memory
    }
  }

  // ── In-memory fallback ────────────────────────────────────────────────────
  if (memCache.size >= MAX_ENTRIES) evictExpired();
  if (memCache.size >= MAX_ENTRIES) {
    const firstKey = memCache.keys().next().value;
    if (firstKey) memCache.delete(firstKey);
  }
  memCache.set(memCacheKey(userId, idempotencyKey), {
    response,
    expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
  });
}

export function parseIdempotencyKey(raw: string | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  if (raw.length < 8 || raw.length > 128) return null;
  if (!/^[\x20-\x7E]+$/.test(raw)) return null;
  return raw;
}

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

// ── Concurrency claim ───────────────────────────────────────────────────────
// getCachedResponse only protects *sequential* retries (the first call finishes
// and caches before the retry arrives). Two requests with the same key arriving
// concurrently both miss the cache and both execute → double charge. A claim
// lock closes that window: the first caller acquires it, the rest get rejected
// and should retry (by which point the response is cached and replays).

const PENDING_TTL_S = 120;                          // max time one AI request may hold a claim
const pendingLocks  = new Map<string, number>();    // lockKey -> expiresAt (in-memory fallback)

function lockKey(userId: string, key: string): string {
  return `idempotency-lock:${userId}:${key}`;
}

/**
 * Atomically claim an idempotency key before processing. Returns true if the
 * caller acquired the claim, false if another request already holds it.
 * Always call getCachedResponse() first — a completed request stores its
 * response and later retries replay it instead of needing the claim.
 */
export async function claimIdempotencyKey(userId: string, idempotencyKey: string): Promise<boolean> {
  const redis = getRedis();
  if (redis) {
    try {
      const ok = await redis.set(lockKey(userId, idempotencyKey), '1', 'EX', PENDING_TTL_S, 'NX');
      return ok === 'OK';
    } catch (err) {
      logger.warn('idempotency:redis-claim-error', { userId }, err as Error);
      // Fall through to in-memory
    }
  }
  const k   = lockKey(userId, idempotencyKey);
  const now = Date.now();
  const existing = pendingLocks.get(k);
  if (existing && existing > now) return false;
  pendingLocks.set(k, now + PENDING_TTL_S * 1_000);
  return true;
}

/** Release a claim so a failed request can be retried with the same key. */
export async function releaseIdempotencyKey(userId: string, idempotencyKey: string): Promise<void> {
  const redis = getRedis();
  if (redis) {
    try { await redis.del(lockKey(userId, idempotencyKey)); return; }
    catch (err) { logger.warn('idempotency:redis-release-error', { userId }, err as Error); }
  }
  pendingLocks.delete(lockKey(userId, idempotencyKey));
}

export function parseIdempotencyKey(raw: string | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  if (raw.length < 8 || raw.length > 128) return null;
  if (!/^[\x20-\x7E]+$/.test(raw)) return null;
  return raw;
}

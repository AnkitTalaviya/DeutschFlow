/**
 * AI call idempotency cache.
 *
 * When a client sends an X-Idempotency-Key header, we cache the first
 * successful response for that (userId + key) pair for IDEMPOTENCY_TTL_MS.
 * Identical retries within the window return the cached response and do NOT
 * deduct another credit — protecting users from double-charges on network retries.
 *
 * This is a single-process in-memory cache. For multi-instance deployments,
 * replace the Map with a Redis SETNX + TTL call using the same key scheme.
 *
 * The cache is bounded: entries are evicted after TTL, and a size cap prevents
 * unbounded memory growth under attack.
 */

import { logger } from '../lib/logger.js';

const IDEMPOTENCY_TTL_MS = 30 * 60 * 1000;  // 30 minutes
const MAX_ENTRIES        = 10_000;

interface CacheEntry {
  response: Record<string, unknown>;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry>();

function evictExpired(): void {
  const now = Date.now();
  for (const [key, entry] of cache) {
    if (entry.expiresAt <= now) cache.delete(key);
  }
}

function cacheKey(userId: string, idempotencyKey: string): string {
  return `${userId}:${idempotencyKey}`;
}

/**
 * Returns a cached response if the idempotency key was already used by this
 * user, or null if this is a fresh call.
 */
export function getCachedResponse(
  userId: string,
  idempotencyKey: string,
): Record<string, unknown> | null {
  const key   = cacheKey(userId, idempotencyKey);
  const entry = cache.get(key);
  if (!entry || entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }
  logger.debug('idempotency:hit', { userId, cid: idempotencyKey });
  return entry.response;
}

/**
 * Stores a successful response against the idempotency key.
 */
export function setCachedResponse(
  userId: string,
  idempotencyKey: string,
  response: Record<string, unknown>,
): void {
  // Periodic eviction to prevent unbounded growth
  if (cache.size >= MAX_ENTRIES) evictExpired();
  if (cache.size >= MAX_ENTRIES) {
    // Still over limit after eviction — drop oldest entry
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }

  cache.set(cacheKey(userId, idempotencyKey), {
    response,
    expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
  });
}

/**
 * Validates an idempotency key from the request header.
 * Keys must be 8–128 printable ASCII characters.
 */
export function parseIdempotencyKey(raw: string | undefined): string | null {
  if (!raw || typeof raw !== 'string') return null;
  if (raw.length < 8 || raw.length > 128) return null;
  if (!/^[\x20-\x7E]+$/.test(raw)) return null;
  return raw;
}

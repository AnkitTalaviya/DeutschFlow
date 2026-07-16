/**
 * Thin Redis cache helpers (JSON serialisation, TTL-keyed).
 *
 * All functions return null / no-op when Redis is unavailable so callers never
 * need to guard against Redis downtime — they simply fall back to a fresh DB query.
 */

import { getRedis } from './redis.js';
import { logger }   from './logger.js';

export async function cacheGet<T>(key: string): Promise<T | null> {
  const r = getRedis();
  if (!r) return null;

  try {
    const raw = await r.get(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch (err) {
    logger.warn('cache:get-error', { key }, err as Error);
    return null;
  }
}

export async function cacheSet(key: string, value: unknown, ttlSeconds: number): Promise<void> {
  const r = getRedis();
  if (!r) return;

  try {
    await r.setex(key, ttlSeconds, JSON.stringify(value));
  } catch (err) {
    logger.warn('cache:set-error', { key }, err as Error);
  }
}

export async function cacheDel(...keys: string[]): Promise<void> {
  const r = getRedis();
  if (!r || keys.length === 0) return;

  try {
    await r.del(...keys);
  } catch (err) {
    logger.warn('cache:del-error', { keys }, err as Error);
  }
}

// ── Convenience wrappers ──────────────────────────────────────────────────────

export const CacheKeys = {
  // Per-viewer: the leaderboard is friends-only, so its contents differ by viewer.
  // A shared key would serve one user's friend list to another.
  leaderboard:   (userId: string)  => `leaderboard:friends:${userId}`,
  publicProfile: (userId: string)  => `profile:public:${userId}`,
  userStats:     (userId: string)  => `user:stats:${userId}`,
} as const;

export const CacheTTL = {
  leaderboard:   60,   // 1 minute  — XP changes happen during study, tolerate 60 s lag
  publicProfile: 120,  // 2 minutes
  userStats:     30,   // 30 seconds
} as const;

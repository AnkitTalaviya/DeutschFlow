/**
 * Redis store for express-rate-limit v7.
 *
 * Implements the Store interface using ioredis so rate-limit counters are shared
 * across all web dynos.  Falls back to no-op (always allows) if Redis is down —
 * in that case the per-dyno in-memory limiter still applies as a safety net.
 */

import type { Store, Options, IncrementResponse } from 'express-rate-limit';
import { getRedis } from './redis.js';
import { logger }   from './logger.js';

export class RedisRateLimitStore implements Store {
  private windowMs:  number = 60_000;
  private keyPrefix: string;

  constructor(keyPrefix = 'rl:') {
    this.keyPrefix = keyPrefix;
  }

  init(options: Options): void {
    this.windowMs = options.windowMs;
  }

  async increment(key: string): Promise<IncrementResponse> {
    const r = getRedis();
    if (!r) {
      // Redis unavailable — allow the request (in-memory limiter still active)
      return { totalHits: 1, resetTime: new Date(Date.now() + this.windowMs) };
    }

    const rk      = `${this.keyPrefix}${key}`;
    const ttlSec  = Math.ceil(this.windowMs / 1000);

    try {
      const pipeline = r.pipeline();
      pipeline.incr(rk);
      pipeline.expire(rk, ttlSec, 'NX'); // set TTL only on creation (fixed window)
      const results = await pipeline.exec();

      const totalHits = (results?.[0]?.[1] as number) ?? 1;
      return { totalHits, resetTime: new Date(Date.now() + this.windowMs) };
    } catch (err) {
      logger.warn('redis-rate-limit:increment-error', { key }, err as Error);
      return { totalHits: 1, resetTime: new Date(Date.now() + this.windowMs) };
    }
  }

  async decrement(key: string): Promise<void> {
    const r = getRedis();
    if (!r) return;
    try { await r.decr(`${this.keyPrefix}${key}`); } catch { /* best-effort */ }
  }

  async resetKey(key: string): Promise<void> {
    const r = getRedis();
    if (!r) return;
    try { await r.del(`${this.keyPrefix}${key}`); } catch { /* best-effort */ }
  }
}

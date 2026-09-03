/**
 * Deterministic sampling and split assignment, shared by every dataset builder.
 *
 * Nothing here uses randomness. Sampling is ordered by a hash of the item's own key, so
 * rebuilding a dataset produces byte-identical output and the response cache stays
 * valid. A builder that used Math.random would silently invalidate every cached
 * response on each run, which under a fixed budget means it could never be rebuilt.
 */

import { createHash } from 'node:crypto';

import type { BenchSplit } from './types.ts';

export function hashInt(value: string): number {
  return parseInt(createHash('sha256').update(value).digest('hex').slice(0, 8), 16);
}

/** Short stable id fragment, for keying an item off a long string like a sentence. */
export function shortHash(value: string): string {
  return createHash('sha256').update(value).digest('hex').slice(0, 10);
}

/**
 * 60% test / 20% train / 20% validation, derived from the key alone so it never moves.
 *
 * Splits are never reassigned. An item that has been in `test` stays in `test`, because
 * reshuffling leaks held-out data into whatever was tuned against it.
 */
export function splitFor(key: string): BenchSplit {
  const bucket = hashInt(`split:${key}`) % 10;
  if (bucket < 6) return 'test';
  if (bucket < 8) return 'train';
  return 'validation';
}

/** Stable order for a pool, so `slice(0, n)` is a reproducible sample. */
export function stableOrder<T>(items: T[], key: (item: T) => string, salt: string): T[] {
  return [...items].sort((a, b) => hashInt(`${salt}:${key(a)}`) - hashInt(`${salt}:${key(b)}`));
}

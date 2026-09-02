/**
 * The on-disk response cache — the reason this benchmark is affordable at all.
 *
 * A full sweep is roughly (items × models × k) calls, and it gets re-run every time a
 * prompt is tuned. Under a ~$12/month ceiling that is not survivable if every run pays
 * the provider again. So: call online exactly once per distinct request, write the raw
 * response to disk, and score from disk forever after. Editing a scorer, fixing a
 * dataset bug, adding a category or swapping a threshold must all cost zero calls.
 *
 * The key is a hash of the WHOLE request — model, system message, prompt, temperature,
 * max tokens, reasoning effort — plus the sample index. Change any of those and it is
 * correctly a different request rather than a stale hit. That is also what makes a
 * prompt A/B honest: v1 and v2 cannot collide in the cache.
 *
 * Entries are committed. When a provider deprecates a model, the historical comparison
 * has to survive it, and a cached response is the only copy that will.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import type { BenchRequest, CachedResponse } from './types.ts';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '../../..');
export const BENCH_DIR = path.join(ROOT, 'bench');
export const CACHE_DIR = path.join(BENCH_DIR, 'cache');
export const RESULTS_DIR = path.join(BENCH_DIR, 'results');
export const DATASET_DIR = path.join(BENCH_DIR, 'datasets');

/**
 * Every field that can change the response goes into the hash. Nothing that cannot —
 * no timestamps, no api key, no item id — so the same request from two datasets is
 * still one cache entry.
 */
export function requestHash(req: BenchRequest): string {
  const canonical = JSON.stringify({
    model:           req.model,
    provider:        req.provider,
    system:          req.systemInstruction ?? '',
    prompt:          req.prompt,
    temperature:     req.temperature,
    maxTokens:       req.maxTokens,
    reasoningEffort: req.reasoningEffort,
  });

  return createHash('sha256').update(canonical).digest('hex').slice(0, 32);
}

/** Model ids contain no path separators today, but a slash here would escape the cache dir. */
function safeSegment(value: string): string {
  return value.replace(/[^a-zA-Z0-9._-]/g, '_');
}

export function cachePath(model: string, hash: string, sampleIndex: number): string {
  return path.join(CACHE_DIR, safeSegment(model), `${hash}.k${sampleIndex}.json`);
}

export function readCached(model: string, hash: string, sampleIndex: number): CachedResponse | null {
  const file = cachePath(model, hash, sampleIndex);
  if (!fs.existsSync(file)) return null;

  try {
    return JSON.parse(fs.readFileSync(file, 'utf8')) as CachedResponse;
  } catch {
    // A truncated write from an interrupted run. Treat it as a miss rather than
    // letting one corrupt file abort a whole scoring pass.
    return null;
  }
}

export function writeCached(entry: CachedResponse): void {
  const file = cachePath(entry.model, entry.requestHash, entry.sampleIndex);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(entry, null, 2)}\n`, 'utf8');
}

export function cacheStats(): { models: number; entries: number; bytes: number } {
  if (!fs.existsSync(CACHE_DIR)) return { models: 0, entries: 0, bytes: 0 };

  const models = fs.readdirSync(CACHE_DIR).filter((d) =>
    fs.statSync(path.join(CACHE_DIR, d)).isDirectory(),
  );

  let entries = 0;
  let bytes = 0;
  for (const model of models) {
    for (const file of fs.readdirSync(path.join(CACHE_DIR, model))) {
      if (!file.endsWith('.json')) continue;
      entries += 1;
      bytes += fs.statSync(path.join(CACHE_DIR, model, file)).size;
    }
  }

  return { models: models.length, entries, bytes };
}

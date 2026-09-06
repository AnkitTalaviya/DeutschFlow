/**
 * bench:generate — the only command in this family that can cost money.
 *
 *   npm run bench:generate -- --dataset grammar --models deepseek-v4-flash --split test
 *   npm run bench:generate -- --dataset grammar --models gemini-2.5-flash --online
 *
 * It is DRY RUN by default. Without --online it reads the cache, reports exactly how
 * many calls a real run would make, and exits without touching the network. Spending
 * has to be a thing you typed, not a thing you forgot to prevent.
 *
 * Everything already cached is skipped, so a repeat run after adding ten items pays
 * for ten items. See lib/cache.ts for why the key is the whole request.
 *
 * Objective work runs at temperature 0 (--temperature). Where a task is inherently
 * generative, raise --k to 5 or more so the report can show mean ± sd instead of
 * pretending one sample is a measurement.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { CACHE_DIR, cacheStats, readCached, requestHash, ROOT, writeCached } from './lib/cache.ts';
import { loadDataset, selectItems, syntheticCount } from './lib/dataset.ts';
import { findModel } from './lib/models.ts';
import { callProvider, MissingKeyError } from './lib/providers.ts';
import type { BenchRequest, BenchSplit, CachedResponse } from './lib/types.ts';

// Load backend/.env so DEEPSEEK_API_KEY is picked up without exporting it by hand.
// Values are read, never printed.
function loadEnvFile(file: string): void {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!match) continue;
    const [, key, rawValue] = match;
    if (process.env[key]) continue;
    process.env[key] = rawValue.replace(/^["']|["']$/g, '').trim();
  }
}

const { values } = parseArgs({
  options: {
    dataset:     { type: 'string',  default: 'grammar' },
    models:      { type: 'string',  default: 'deepseek-v4-flash' },
    split:       { type: 'string',  default: 'test' },
    k:           { type: 'string',  default: '1' },
    temperature: { type: 'string',  default: '0' },
    maxTokens:   { type: 'string',  default: '120' },
    limit:       { type: 'string' },
    online:      { type: 'boolean', default: false },
    /** Milliseconds to wait between calls. Free tiers meter by requests per minute. */
    delay:       { type: 'string', default: '0' },
  },
});

const split       = values.split as BenchSplit | 'all';
const k           = Number(values.k);
const temperature = Number(values.temperature);
const maxTokens   = Number(values.maxTokens);
const limit       = values.limit ? Number(values.limit) : undefined;

if (!Number.isFinite(k) || k < 1)                  throw new Error('--k must be >= 1');
if (!Number.isFinite(temperature))                 throw new Error('--temperature must be a number');
if (!Number.isFinite(maxTokens) || maxTokens < 1)  throw new Error('--maxTokens must be >= 1');

loadEnvFile(path.join(ROOT, 'backend', '.env'));
loadEnvFile(path.join(ROOT, '.env'));

const dataset = loadDataset(values.dataset as string);
const items   = selectItems(dataset, split, limit);
const models  = (values.models as string).split(',').map((m) => findModel(m.trim()));

if (items.length === 0) throw new Error(`No items in split "${split}" of dataset "${dataset.name}"`);

console.log(`\nbench:generate  ${dataset.name} v${dataset.version}`);
console.log(`  split        ${split}  (${items.length} items, ${syntheticCount(items)} synthetic)`);
console.log(`  models       ${models.map((m) => m.id).join(', ')}`);
console.log(`  conditions   temperature=${temperature}  k=${k}  maxTokens=${maxTokens}`);

if (temperature !== 0 && k < 5) {
  console.log(`\n  ⚠  temperature ${temperature} with k=${k}: run-to-run variance will not be`);
  console.log(`     measurable. Use --temperature 0, or raise --k to 5 or more.`);
}

// ── Plan the run against the cache before deciding to spend anything ────────────

interface Planned { req: BenchRequest; itemId: string; sampleIndex: number; hash: string }

const planned: Planned[] = [];
let cachedHits = 0;

for (const model of models) {
  for (const item of items) {
    const req: BenchRequest = {
      model:             model.id,
      provider:          model.provider,
      systemInstruction: dataset.systemInstruction,
      prompt:            item.prompt,
      temperature,
      maxTokens,
      reasoningEffort:   'none',
    };
    const hash = requestHash(req);

    for (let sampleIndex = 0; sampleIndex < k; sampleIndex += 1) {
      if (readCached(model.id, hash, sampleIndex)) cachedHits += 1;
      else planned.push({ req, itemId: item.id, sampleIndex, hash });
    }
  }
}

const before = cacheStats();
console.log(`\n  cache        ${before.entries} entries, ${(before.bytes / 1024).toFixed(0)} KB  (${CACHE_DIR.replace(ROOT, '.')})`);
console.log(`  served       ${cachedHits} from cache`);
console.log(`  would call   ${planned.length} times`);

if (planned.length === 0) {
  console.log(`\n✓ Everything is cached. Score it offline:  npm run bench:score -- --dataset ${dataset.name} --split ${split}\n`);
  process.exit(0);
}

if (!values.online) {
  const platform = models.filter((m) => m.billedTo === 'platform').map((m) => m.id);
  console.log(`\n  DRY RUN — no network calls were made.`);
  if (platform.length > 0) {
    console.log(`  ${platform.join(', ')} bill the PLATFORM key (real money).`);
  }
  console.log(`\n  To actually run it, add --online.\n`);
  process.exit(0);
}

// ── Online ─────────────────────────────────────────────────────────────────────

console.log(`\n  running ${planned.length} calls...\n`);

const delayMs = Number(values.delay) || 0;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Retries transport failures, never model failures.
 *
 * A 429 or a dropped connection says nothing about the model's German, and caching one
 * as a response would score it as a wrong answer — a free-tier run would then report the
 * model as less accurate than it is. Backoff is exponential and capped; a request that
 * keeps failing is recorded honestly rather than retried forever.
 */
async function callWithRetry(req: BenchRequest, attempts = 4) {
  let result = await callProvider(req);

  for (let attempt = 1; attempt < attempts && result.retryable; attempt += 1) {
    const backoff = 1_000 * 2 ** (attempt - 1);
    process.stdout.write(`  rate limited, waiting ${backoff / 1000}s...\r`);
    await sleep(backoff);
    result = await callProvider(req);
  }

  return result;
}

let done = 0;
let failed = 0;
let retried = 0;
let inputTokens = 0;
let outputTokens = 0;
let tokensUnknown = false;

for (const { req, itemId, sampleIndex, hash } of planned) {
  let result;
  try {
    result = await callWithRetry(req);
  } catch (err) {
    if (err instanceof MissingKeyError) {
      console.error(`\n✖ ${err.message}\n`);
      process.exit(1);
    }
    throw err;
  }

  // A transport failure that survived every retry is NOT written to the cache: a cached
  // 429 would be scored as a wrong answer forever, and re-running would skip it as
  // already done. Leaving the gap means coverage reports it as missing, which is true.
  if (result.retryable && result.error) {
    retried += 1;
    failed += 1;
    if (delayMs > 0) await sleep(delayMs);
    continue;
  }

  const entry: CachedResponse = {
    version: 1,
    requestHash: hash,
    itemId,
    datasetName: dataset.name,
    model: req.model,
    provider: req.provider,
    temperature: req.temperature,
    maxTokens: req.maxTokens,
    sampleIndex,
    seed: null,
    systemInstruction: req.systemInstruction,
    prompt: req.prompt,
    text: result.text,
    usage: result.usage,
    durationMs: result.durationMs,
    createdAt: new Date().toISOString(),
    error: result.error,
  };

  writeCached(entry);

  done += 1;
  if (result.error) failed += 1;
  if (result.usage.inputTokens === null || result.usage.outputTokens === null) tokensUnknown = true;
  else {
    inputTokens += result.usage.inputTokens;
    outputTokens += result.usage.outputTokens;
  }

  if (done % 10 === 0 || done === planned.length) {
    process.stdout.write(`  ${done}/${planned.length} (${failed} failed)          \r`);
  }

  if (delayMs > 0) await sleep(delayMs);
}

console.log(`\n\n✓ ${done} responses written, ${failed} recorded a provider error.`);
if (retried > 0) {
  console.log(`  ${retried} calls gave up after retrying and were NOT cached — re-run to fill the gaps.`);
}
console.log(`  tokens       ${tokensUnknown ? 'partly UNKNOWN — provider did not report all of them' : `${inputTokens} in / ${outputTokens} out`}`);
console.log(`\n  Score it:    npm run bench:score -- --dataset ${dataset.name} --split ${split} --k ${k}\n`);

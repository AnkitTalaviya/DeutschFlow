/**
 * bench:score — scores what is already on disk. Makes no network calls, ever.
 *
 *   npm run bench:score -- --dataset grammar --split test --models deepseek-v4-flash
 *
 * That guarantee is structural, not a promise: this file does not import
 * lib/providers.ts, so there is no code path from here to a provider. Fix a scorer,
 * correct a dataset bug, add a category, change a threshold — re-score costs nothing
 * and can be run a hundred times.
 *
 * Accuracy is averaged per sample run and then across runs, so `sd` measures the
 * thing that matters: how much the answer moves between identical requests. A result
 * whose sd exceeds the improvement it claims is not an improvement.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { readCached, requestHash, RESULTS_DIR, ROOT } from './lib/cache.ts';
import { categoriesOf, loadDataset, selectItems } from './lib/dataset.ts';
import { estimateUsd, findModel } from './lib/models.ts';
import { mean, scoreResponse, stdDev } from './lib/scoring.ts';
import type {
  BenchRequest, BenchSplit, CategoryScore, ItemScore, ModelRun, RunResult,
} from './lib/types.ts';

const { values } = parseArgs({
  options: {
    dataset:     { type: 'string', default: 'grammar' },
    models:      { type: 'string', default: 'deepseek-v4-flash' },
    split:       { type: 'string', default: 'test' },
    k:           { type: 'string', default: '1' },
    temperature: { type: 'string', default: '0' },
    maxTokens:   { type: 'string', default: '120' },
    limit:       { type: 'string' },
    label:       { type: 'string' },
  },
});

const split       = values.split as BenchSplit | 'all';
const k           = Number(values.k);
const temperature = Number(values.temperature);
const maxTokens   = Number(values.maxTokens);
const limit       = values.limit ? Number(values.limit) : undefined;

const dataset = loadDataset(values.dataset as string);
const items   = selectItems(dataset, split, limit);
const models  = (values.models as string).split(',').map((m) => findModel(m.trim()));

const misses: ItemScore[] = [];
const modelRuns: ModelRun[] = [];

for (const model of models) {
  // scores[sampleIndex][category] = the 0/1 marks for that run of that category
  const perSample: Array<Record<string, number[]>> = Array.from({ length: k }, () => ({}));
  let found = 0;
  let failed = 0;
  let inputTokens = 0;
  let outputTokens = 0;
  let tokensKnown = true;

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
      const cached = readCached(model.id, hash, sampleIndex);
      if (!cached) continue;   // counted as missing coverage below, not as a wrong answer

      found += 1;
      if (cached.error) failed += 1;

      if (cached.usage.inputTokens === null || cached.usage.outputTokens === null) tokensKnown = false;
      else {
        inputTokens  += cached.usage.inputTokens;
        outputTokens += cached.usage.outputTokens;
      }

      const score = scoreResponse(item, sampleIndex, cached.text, cached.error);
      (perSample[sampleIndex][item.category] ??= []).push(score.correct ? 1 : 0);
      if (!score.correct) misses.push(score);
    }
  }

  const categories: CategoryScore[] = categoriesOf(items).map((category) => {
    const itemsInCategory = items.filter((i) => i.category === category).length;
    // One accuracy per sample run, then mean and sd across those runs.
    const runAccuracies = perSample
      .map((run) => run[category])
      .filter((marks): marks is number[] => Array.isArray(marks) && marks.length > 0)
      .map((marks) => mean(marks));

    return {
      category,
      n: itemsInCategory,
      accuracy: mean(runAccuracies),
      sd: stdDev(runAccuracies),
    };
  });

  const overallRuns = perSample
    .map((run) => Object.values(run).flat())
    .filter((marks) => marks.length > 0)
    .map((marks) => mean(marks));

  // Above this share of failed calls the accuracy describes the harness, not the model.
  const FAILURE_LIMIT = 0.1;
  const failureRate = found > 0 ? failed / found : 0;
  const invalidReason = failureRate > FAILURE_LIMIT
    ? `${failed} of ${found} responses (${(failureRate * 100).toFixed(0)}%) recorded a provider error — `
      + `this accuracy measures the harness, not the model. Fix the cause and regenerate.`
    : null;

  modelRuns.push({
    model: model.id,
    provider: model.provider,
    billedTo: model.billedTo,
    temperature,
    k,
    categories,
    overall: { category: 'ALL', n: items.length, accuracy: mean(overallRuns), sd: stdDev(overallRuns) },
    coverage: { expected: items.length * k, found, failed },
    invalidReason,
    cost: {
      responsesScored: found,
      inputTokens:  tokensKnown ? inputTokens  : null,
      outputTokens: tokensKnown ? outputTokens : null,
      usd: tokensKnown
        ? estimateUsd(model, { inputTokens, outputTokens })
        : null,
    },
  });
}

const runId = values.label
  ? `${dataset.name}-${split}-${values.label}`
  : `${dataset.name}-${split}-${new Date().toISOString().replace(/[:.]/g, '-')}`;

const result: RunResult = {
  version: 1,
  runId,
  dataset: dataset.name,
  datasetVersion: dataset.version,
  split,
  scoredAt: new Date().toISOString(),
  conditions: { temperature, k, seed: null },
  models: modelRuns,
  misses,
};

fs.mkdirSync(RESULTS_DIR, { recursive: true });
const outFile = path.join(RESULTS_DIR, `${runId}.json`);
fs.writeFileSync(outFile, `${JSON.stringify(result, null, 2)}\n`, 'utf8');

console.log(`\nbench:score  ${dataset.name} v${dataset.version} · split ${split} · temp ${temperature} · k ${k}`);
for (const run of modelRuns) {
  if (run.invalidReason) {
    console.log(`  ${run.model.padEnd(20)} INVALID — ${run.invalidReason}`);
    continue;
  }
  const pct = (run.overall.accuracy * 100).toFixed(1);
  const sd  = (run.overall.sd * 100).toFixed(1);
  const gap = run.coverage.expected - run.coverage.found;
  console.log(`  ${run.model.padEnd(20)} ${pct}% ± ${sd}  (n=${run.overall.n}${gap > 0 ? `, ${gap} responses MISSING` : ''})`);
}
console.log(`\n  written  ${outFile.replace(ROOT, '.')}`);
console.log(`  report   npm run bench:report -- --run ${runId}\n`);

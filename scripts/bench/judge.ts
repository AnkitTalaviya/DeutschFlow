/**
 * bench:judge — the subjective tier.
 *
 *   npm run bench:judge                                   # report from cache, no network
 *   npm run bench:judge -- --models deepseek-v4-pro --online
 *   npm run bench:judge -- --calibrate                    # judge vs reference scores
 *
 * Generates a grammar explanation from each model under test, then has a judge from a
 * DIFFERENT model family score it against a versioned rubric. Both the explanations and
 * the judgements are cached, so re-reporting, re-reading and agreement analysis all cost
 * nothing — a rubric edit is the only thing that should ever require re-judging.
 *
 * Judge independence is enforced in pickJudge(), not left to the person running the
 * command: DeepSeek output is graded by Gemini and Gemini output by DeepSeek, because a
 * model grading its own family flatters it.
 *
 * These numbers are NOT objective accuracy and are never presented as such. Every report
 * states the rubric version, the judge, the sample size, and how well the judge agrees
 * with the reference set.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { BENCH_DIR, cachePath, readCached, requestHash, RESULTS_DIR, ROOT, writeCached } from './lib/cache.ts';
import { findModel } from './lib/models.ts';
import { callProvider, MissingKeyError } from './lib/providers.ts';
import {
  agreementWith, buildJudgePrompt, loadRubric, meanScore, parseJudgement, pickJudge,
  type Judgement, type Rubric,
} from './lib/rubric.ts';
import { buildGrammarPrompt, buildSystemInstruction } from '../../src/lib/ai/prompts.ts';
import type { BenchRequest, CachedResponse } from './lib/types.ts';

function loadEnvFile(file: string): void {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const match = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!match) continue;
    if (process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^["']|["']$/g, '').trim();
  }
}

const { values } = parseArgs({
  options: {
    models:    { type: 'string',  default: 'deepseek-v4-flash,deepseek-v4-pro,gemini-2.5-flash' },
    rubric:    { type: 'string',  default: 'grammar-explanation' },
    limit:     { type: 'string' },
    online:    { type: 'boolean', default: false },
    delay:     { type: 'string',  default: '400' },
    calibrate: { type: 'boolean', default: false },
  },
});

loadEnvFile(path.join(ROOT, 'backend', '.env'));

interface ExplanationItem { id: string; level: string; topic: string }

const dataset = JSON.parse(
  fs.readFileSync(path.join(BENCH_DIR, 'datasets', 'explanation.v1.json'), 'utf8'),
) as { name: string; version: number; items: ExplanationItem[] };

const rubric = loadRubric(values.rubric as string);
const models = (values.models as string).split(',').map((m) => findModel(m.trim()));
const items  = values.limit ? dataset.items.slice(0, Number(values.limit)) : dataset.items;
const delayMs = Number(values.delay) || 0;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Explanations use the real shipping prompt, so this measures what learners get. */
function explanationRequest(model: ReturnType<typeof findModel>, item: ExplanationItem): BenchRequest {
  return {
    model:             model.id,
    provider:          model.provider,
    systemInstruction: buildSystemInstruction('grammarExplanation', item.level),
    prompt:            buildGrammarPrompt({ topic: item.topic, level: item.level }),
    temperature:       0,
    maxTokens:         1400,
    reasoningEffort:   'none',
  };
}

function judgeRequest(judgeId: string, item: ExplanationItem, answer: string): BenchRequest {
  const judge = findModel(judgeId);
  return {
    model:             judge.id,
    provider:          judge.provider,
    systemInstruction: 'You are a strict examiner of German teaching material. Reply with JSON only.',
    prompt:            buildJudgePrompt(rubric, item.topic, item.level, answer),
    temperature:       0,
    maxTokens:         600,
    reasoningEffort:   'none',
  };
}

/** Cached fetch. Returns null offline when nothing is cached yet. */
async function fetchCached(req: BenchRequest, itemId: string): Promise<CachedResponse | null> {
  const hash = requestHash(req);
  const hit = readCached(req.model, hash, 0);
  if (hit) return hit;
  if (!values.online) return null;

  const result = await callProvider(req);
  // A transport failure is never cached — it would be read back forever as the model's
  // answer. Same rule as the objective generator.
  if (result.retryable && result.error) return null;

  const entry: CachedResponse = {
    version: 1, requestHash: hash, itemId, datasetName: 'explanation',
    model: req.model, provider: req.provider, temperature: req.temperature,
    maxTokens: req.maxTokens, sampleIndex: 0, seed: null,
    systemInstruction: req.systemInstruction, prompt: req.prompt,
    text: result.text, usage: result.usage, durationMs: result.durationMs,
    createdAt: new Date().toISOString(), error: result.error,
  };
  writeCached(entry);
  if (delayMs > 0) await sleep(delayMs);
  return entry;
}

// ── Run ───────────────────────────────────────────────────────────────────────

interface ModelJudgement { itemId: string; judgement: Judgement }

const perModel = new Map<string, { judge: string; judged: ModelJudgement[]; missing: number }>();

for (const model of models) {
  const judgeId = pickJudge(model.provider);
  const judged: ModelJudgement[] = [];
  let missing = 0;

  for (const item of items) {
    let explanation: CachedResponse | null;
    try {
      explanation = await fetchCached(explanationRequest(model, item), item.id);
    } catch (err) {
      if (err instanceof MissingKeyError) { console.error(`\n✖ ${err.message}\n`); process.exit(1); }
      throw err;
    }

    if (!explanation || explanation.error || !explanation.text.trim()) { missing += 1; continue; }

    const verdict = await fetchCached(judgeRequest(judgeId, item, explanation.text), item.id);
    if (!verdict || verdict.error) { missing += 1; continue; }

    let parsed: Judgement | null = null;
    try {
      parsed = parseJudgement(rubric, JSON.parse(verdict.text.replace(/^```(?:json)?\s*|\s*```$/g, '')));
    } catch { parsed = null; }

    if (!parsed) { missing += 1; continue; }
    judged.push({ itemId: item.id, judgement: parsed });
  }

  perModel.set(model.id, { judge: judgeId, judged, missing });
}

// ── Report ────────────────────────────────────────────────────────────────────

console.log(`\nbench:judge  rubric ${rubric.id} v${rubric.version}  ·  ${items.length} topics  ·  temperature 0`);
console.log(`  These are JUDGED scores, not objective accuracy. Read them with the agreement figures below.\n`);

const header = ['model', ...rubric.dimensions.map((d) => d.id.slice(0, 12)), 'mean'];
console.log(`  ${header[0].padEnd(20)}${header.slice(1).map((h) => h.padStart(14)).join('')}`);

for (const model of models) {
  const entry = perModel.get(model.id);
  if (!entry || entry.judged.length === 0) {
    console.log(`  ${model.id.padEnd(20)}${'no judgements — run with --online'.padStart(14)}`);
    continue;
  }

  const cells = rubric.dimensions.map((d) => {
    const scores = entry.judged.map((j) => j.judgement.scores[d.id]).filter((s) => typeof s === 'number');
    const avg = scores.reduce((a, b) => a + b, 0) / (scores.length || 1);
    return avg.toFixed(2).padStart(14);
  });

  const overall = entry.judged.reduce((sum, j) => sum + meanScore(j.judgement), 0) / entry.judged.length;
  console.log(`  ${model.id.padEnd(20)}${cells.join('')}${overall.toFixed(2).padStart(14)}`);
}

console.log('');
for (const model of models) {
  const entry = perModel.get(model.id);
  if (!entry) continue;
  console.log(`  ${model.id}: judged by ${entry.judge} (cross-family) · n=${entry.judged.length}` +
    (entry.missing > 0 ? ` · ${entry.missing} incomplete` : ''));
}

// ── Calibration ───────────────────────────────────────────────────────────────

const CALIBRATION = path.join(BENCH_DIR, 'rubrics', `${rubric.id}.calibration.json`);

if (values.calibrate) {
  if (!fs.existsSync(CALIBRATION)) {
    console.log(`\n  No calibration set at ${CALIBRATION.replace(ROOT, '.')}.`);
    console.log(`  Without one, these scores describe the judge as much as the model.\n`);
  } else {
    const calibration = JSON.parse(fs.readFileSync(CALIBRATION, 'utf8')) as {
      verifiedBy: string; model: string; scores: Record<string, Judgement>;
    };
    const entry = perModel.get(calibration.model);
    const judged = Object.fromEntries((entry?.judged ?? []).map((j) => [j.itemId, j.judgement]));
    const agreement = agreementWith(calibration.scores, judged);

    console.log(`\n  JUDGE AGREEMENT — against ${Object.keys(calibration.scores).length} reference items on ${calibration.model}`);
    console.log(`    reference scored by : ${calibration.verifiedBy}`);
    console.log(`    comparisons         : ${agreement.n}`);
    console.log(`    exact agreement     : ${(agreement.exact * 100).toFixed(0)}%`);
    console.log(`    within 1 point      : ${(agreement.within1 * 100).toFixed(0)}%`);
    console.log(`    mean abs. error     : ${agreement.meanAbsoluteError.toFixed(2)} points`);
    console.log(`    bias                : ${agreement.bias >= 0 ? '+' : ''}${agreement.bias.toFixed(2)} (positive = judge is more generous)`);

    if (calibration.verifiedBy !== 'human') {
      console.log(`\n  ⚠  The reference scores were NOT set by a human. Until they are, this`);
      console.log(`     agreement figure says the two graders are consistent, not that either is right.`);
    }
  }
}

fs.mkdirSync(RESULTS_DIR, { recursive: true });
const outFile = path.join(RESULTS_DIR, `judge-${rubric.id}-v${rubric.version}.json`);
fs.writeFileSync(outFile, `${JSON.stringify({
  rubric: rubric.id, rubricVersion: rubric.version, judgedAt: new Date().toISOString(),
  temperature: 0, items: items.length,
  models: models.map((m) => ({
    model: m.id, judge: perModel.get(m.id)?.judge ?? null,
    n: perModel.get(m.id)?.judged.length ?? 0,
    judgements: perModel.get(m.id)?.judged ?? [],
  })),
}, null, 2)}\n`, 'utf8');

console.log(`\n  written  ${outFile.replace(ROOT, '.')}`);
console.log(`  cache    ${cachePath('*', '*', 0).replace(ROOT, '.')} — re-reporting costs 0 calls\n`);

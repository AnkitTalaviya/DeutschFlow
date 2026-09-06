/**
 * bench:report — renders a scored run, and applies the acceptance thresholds.
 *
 *   npm run bench:report                              # newest run
 *   npm run bench:report -- --run <runId>
 *   npm run bench:report -- --misses                  # wrong answers, for dataset-bug hunting
 *   npm run bench:report -- --compare <before> <after>
 *
 * --compare is the part that matters. A change is accepted only if every criterion
 * holds, and the command says which ones did not:
 *
 *   · at least +3pp on the targeted category
 *   · n >= 50 in that category, and n >= 150 across the whole suite
 *   · no other category regresses by more than 1pp
 *   · where sampling was used, sd must not exceed the improvement being claimed
 *
 * Nothing is accepted because it looked better. Run cost is printed every time, per
 * the rule that a benchmark report has to state what it cost to produce.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';

import { cacheStats, RESULTS_DIR, ROOT } from './lib/cache.ts';
import { PRICING_CONFIRMED_ON } from './lib/models.ts';
import type { ModelRun, RunResult } from './lib/types.ts';

const MIN_IMPROVEMENT_PP = 3;
const MAX_REGRESSION_PP   = 1;
const MIN_CATEGORY_N      = 50;
const MIN_SUITE_N         = 150;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    run:     { type: 'string' },
    misses:  { type: 'boolean', default: false },
    compare: { type: 'boolean', default: false },
  },
});

function listRuns(): string[] {
  if (!fs.existsSync(RESULTS_DIR)) return [];
  return fs.readdirSync(RESULTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => path.join(RESULTS_DIR, f))
    .sort((a, b) => fs.statSync(a).mtimeMs - fs.statSync(b).mtimeMs);
}

function loadRun(idOrPath: string): RunResult {
  const direct = path.isAbsolute(idOrPath) ? idOrPath : path.join(RESULTS_DIR, `${idOrPath}.json`);
  if (!fs.existsSync(direct)) throw new Error(`No scored run at ${direct}`);
  return JSON.parse(fs.readFileSync(direct, 'utf8')) as RunResult;
}

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
const pp  = (v: number) => `${v >= 0 ? '+' : ''}${(v * 100).toFixed(1)}pp`;

function costLine(run: ModelRun): string {
  const tokens = run.cost.inputTokens === null
    ? 'tokens UNKNOWN'
    : `${run.cost.inputTokens} in / ${run.cost.outputTokens} out`;
  const usd = run.cost.usd === null ? 'cost UNKNOWN' : `$${run.cost.usd.toFixed(4)}`;
  return `${run.cost.responsesScored} responses · ${tokens} · ${usd} · billed to ${run.billedTo}`;
}

/**
 * On the correction suite, plain accuracy buries the number that decides whether the
 * tutor can be trusted. A model that flags every sentence as broken scores 50% overall
 * and looks mediocre; what it actually does is tell learners their correct German is
 * wrong, which is the worst thing a language tutor can do. So the false-positive rate
 * is printed as a headline rather than left for the reader to derive.
 */
function renderCorrectionHeadline(run: ModelRun): void {
  const valid  = run.categories.find((c) => c.category === 'correction-valid');
  const errors = run.categories.find((c) => c.category.startsWith('correction-error'));
  if (!valid && !errors) return;

  console.log('');
  if (valid) {
    const fp = 1 - valid.accuracy;
    const verdict = fp === 0 ? 'never flags correct German'
                  : fp <= 0.05 ? 'acceptable'
                  : 'TOO HIGH — this tells learners their correct German is wrong';
    console.log(`    FALSE POSITIVE RATE   ${pct(fp).padStart(7)}  (n=${valid.n})  ${verdict}`);
  }
  if (errors) {
    console.log(`    ERROR DETECTION       ${pct(errors.accuracy).padStart(7)}  (n=${errors.n})`);
  }
  if (valid && errors && valid.accuracy === 0 && errors.accuracy === 1) {
    console.log(`    ⚠  Flags everything: perfect detection, zero specificity. Not a working corrector.`);
  }
}

function renderRun(result: RunResult): void {
  console.log(`\n${result.runId}`);
  console.log(`  dataset ${result.dataset} v${result.datasetVersion} · split ${result.split} · scored ${result.scoredAt}`);
  console.log(`  conditions: temperature=${result.conditions.temperature} k=${result.conditions.k} seed=${result.conditions.seed ?? 'n/a'}`);

  for (const run of result.models) {
    console.log(`\n  ${run.model}  (${run.provider}, ${run.billedTo})`);

    if (run.invalidReason) {
      // No table, no headline number. A figure printed next to its own disclaimer gets
      // quoted without it, and this one already nearly was.
      console.log(`    ✖ INVALID RUN — no accuracy reported.`);
      console.log(`      ${run.invalidReason}`);
      continue;
    }

    console.log(`    ${'category'.padEnd(22)} ${'n'.padStart(4)} ${'accuracy'.padStart(9)} ${'sd'.padStart(7)}`);
    for (const c of run.categories) {
      console.log(`    ${c.category.padEnd(22)} ${String(c.n).padStart(4)} ${pct(c.accuracy).padStart(9)} ${pct(c.sd).padStart(7)}`);
    }
    console.log(`    ${'ALL'.padEnd(22)} ${String(run.overall.n).padStart(4)} ${pct(run.overall.accuracy).padStart(9)} ${pct(run.overall.sd).padStart(7)}`);

    const gap = run.coverage.expected - run.coverage.found;
    if (gap > 0) console.log(`    ⚠  ${gap} of ${run.coverage.expected} responses were never generated — accuracy is over a partial suite.`);
    if (run.coverage.failed > 0) console.log(`    ⚠  ${run.coverage.failed} responses recorded a provider error and scored wrong.`);

    renderCorrectionHeadline(run);

    console.log(`    cost: ${costLine(run)}`);
  }

  if (result.models.some((m) => m.overall.n < MIN_SUITE_N)) {
    console.log(`\n  ⚠  Fewer than ${MIN_SUITE_N} items in the suite. This run can describe behaviour,`);
    console.log(`     but it cannot accept or reject a change — the thresholds need a real n.`);
  }

  if (PRICING_CONFIRMED_ON === null) {
    console.log(`\n  ⚠  No confirmed pricing in lib/models.ts, so USD is UNKNOWN rather than guessed.`);
  }

  const cache = cacheStats();
  console.log(`\n  cache: ${cache.entries} responses, ${(cache.bytes / 1024).toFixed(0)} KB — re-scoring this run costs 0 calls.`);
}

function renderMisses(result: RunResult): void {
  if (result.misses.length === 0) {
    console.log(`\n  No misses.\n`);
    return;
  }

  console.log(`\n  ${result.misses.length} misses — check these for DATASET BUGS before blaming a model.`);
  console.log(`  A valid alternative marked wrong is a dataset fix, and it outranks any model change.\n`);

  for (const m of result.misses.slice(0, 60)) {
    const reason = m.error ? `  [${m.error}]` : '';
    console.log(`    ${m.itemId.padEnd(24)} ${m.category.padEnd(18)} expected "${m.expected}"  got "${m.extracted}"${reason}`);
  }
  if (result.misses.length > 60) console.log(`    ... and ${result.misses.length - 60} more`);
  console.log();
}

function compare(beforeId: string, afterId: string): void {
  const before = loadRun(beforeId);
  const after  = loadRun(afterId);

  console.log(`\nCompare  ${before.runId}  →  ${after.runId}`);

  if (before.conditions.temperature !== after.conditions.temperature || before.conditions.k !== after.conditions.k) {
    console.log(`\n  ✖ REFUSED: conditions differ (temp ${before.conditions.temperature}→${after.conditions.temperature},`);
    console.log(`    k ${before.conditions.k}→${after.conditions.k}). Vary one thing at a time or the delta means nothing.\n`);
    process.exitCode = 1;
    return;
  }

  for (const afterRun of after.models) {
    const beforeRun = before.models.find((m) => m.model === afterRun.model);
    if (!beforeRun) {
      console.log(`\n  ${afterRun.model}: not present in the before run, skipped.`);
      continue;
    }

    // Comparing against a run that mostly failed would manufacture a delta out of an
    // outage. Refuse rather than produce a number someone might act on.
    const broken = afterRun.invalidReason ?? beforeRun.invalidReason;
    if (broken) {
      console.log(`\n  ${afterRun.model}: ✖ cannot compare — one side is an invalid run.`);
      console.log(`    ${broken}`);
      process.exitCode = 1;
      continue;
    }

    console.log(`\n  ${afterRun.model}`);
    console.log(`    ${'category'.padEnd(22)} ${'n'.padStart(4)} ${'before'.padStart(8)} ${'after'.padStart(8)} ${'delta'.padStart(9)}`);

    const failures: string[] = [];

    for (const afterCat of [...afterRun.categories, afterRun.overall]) {
      const beforeCat = [...beforeRun.categories, beforeRun.overall].find((c) => c.category === afterCat.category);
      if (!beforeCat) continue;

      const delta = afterCat.accuracy - beforeCat.accuracy;
      console.log(`    ${afterCat.category.padEnd(22)} ${String(afterCat.n).padStart(4)} ${pct(beforeCat.accuracy).padStart(8)} ${pct(afterCat.accuracy).padStart(8)} ${pp(delta).padStart(9)}`);

      if (afterCat.category === 'ALL') continue;

      if (delta < -(MAX_REGRESSION_PP / 100)) {
        failures.push(`${afterCat.category} regressed by ${pp(delta)} (limit ${MAX_REGRESSION_PP}pp)`);
      }
      // Variance has to be smaller than the effect, or the effect is the sampler.
      if (delta >= MIN_IMPROVEMENT_PP / 100 && afterCat.sd > delta) {
        failures.push(`${afterCat.category} improved by ${pp(delta)} but sd is ${pct(afterCat.sd)} — the gain is inside the noise`);
      }
      if (delta >= MIN_IMPROVEMENT_PP / 100 && afterCat.n < MIN_CATEGORY_N) {
        failures.push(`${afterCat.category} improved by ${pp(delta)} but n=${afterCat.n} (needs ${MIN_CATEGORY_N})`);
      }
    }

    const improved = afterRun.categories.some((c) => {
      const b = beforeRun.categories.find((x) => x.category === c.category);
      return b !== undefined && c.accuracy - b.accuracy >= MIN_IMPROVEMENT_PP / 100;
    });

    if (!improved) failures.push(`no category improved by the required ${MIN_IMPROVEMENT_PP}pp`);
    if (afterRun.overall.n < MIN_SUITE_N) failures.push(`suite n=${afterRun.overall.n} (needs ${MIN_SUITE_N})`);

    if (failures.length === 0) {
      console.log(`\n    ✓ ACCEPT — every criterion met.`);
    } else {
      console.log(`\n    ✖ DO NOT ACCEPT:`);
      for (const f of failures) console.log(`      · ${f}`);
    }
  }
  console.log();
}

// ── Dispatch ──────────────────────────────────────────────────────────────────

if (values.compare) {
  if (positionals.length !== 2) {
    console.error('\nUsage: npm run bench:report -- --compare <beforeRunId> <afterRunId>\n');
    process.exit(1);
  }
  compare(positionals[0], positionals[1]);
} else {
  const runs = listRuns();
  if (!values.run && runs.length === 0) {
    console.log(`\nNo scored runs in ${RESULTS_DIR.replace(ROOT, '.')}.`);
    console.log(`Generate, then score:\n  npm run bench:generate -- --dataset grammar --split test`);
    console.log(`  npm run bench:score -- --dataset grammar --split test\n`);
    process.exit(0);
  }

  const result = values.run ? loadRun(values.run) : loadRun(runs[runs.length - 1]);
  renderRun(result);
  if (values.misses) renderMisses(result);
  else if (result.misses.length > 0) console.log(`\n  ${result.misses.length} misses — see them with --misses\n`);
  else console.log();
}

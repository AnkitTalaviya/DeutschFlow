/**
 * The subjective tier: rubric loading, judge prompting, and agreement maths.
 *
 * Some qualities have no deterministic answer — whether an explanation teaches, whether
 * the register is right for the level. Those cannot go in the objective suite, and
 * pretending otherwise would put a fuzzy matcher in charge of a judgement call.
 *
 * Three rules keep this honest:
 *
 *   1. JUDGE INDEPENDENCE IS ENFORCED IN CODE, not left to whoever runs the command.
 *      A model must never grade its own family — self-preferential bias is large and
 *      well documented, and a DeepSeek judge scoring DeepSeek prose would flatter it.
 *   2. THE RUBRIC IS VERSIONED. A score without the standard it was scored against is
 *      not a measurement, and rubrics get edited.
 *   3. AGREEMENT IS REPORTED, ALWAYS. A judge nobody has checked is an opinion
 *      generator. Until it is measured against reference scores, its numbers describe
 *      the judge as much as the thing being judged.
 */

import fs from 'node:fs';
import path from 'node:path';

import { BENCH_DIR } from './cache.ts';
import type { BenchProvider } from './types.ts';

export interface RubricDimension {
  id: string;
  label: string;
  question: string;
  anchors: Record<string, string>;
}

export interface Rubric {
  id: string;
  version: number;
  description: string;
  appliesTo: string;
  dimensions: RubricDimension[];
}

/**
 * Loads the highest version of a rubric, or a pinned one.
 *
 * Versions are not decoration. The v1 `language` dimension told the judge that B1+ must
 * be entirely German but never mentioned that `examples[].english` is a legacy field
 * name carrying a German gloss — so the judge saw a key called "english", called it a
 * violation, and scored compliant explanations 1/5. The rubric was wrong, not the
 * model. Editing v1 in place would have silently changed what every past score meant.
 */
export function loadRubric(id: string, version?: number): Rubric {
  const dir = path.join(BENCH_DIR, 'rubrics');
  const file = version !== undefined
    ? path.join(dir, `${id}.v${version}.json`)
    : fs.readdirSync(dir)
        .filter((f) => f.startsWith(`${id}.v`) && f.endsWith('.json'))
        .sort((a, b) => Number(/\.v(\d+)\./.exec(a)?.[1] ?? 0) - Number(/\.v(\d+)\./.exec(b)?.[1] ?? 0))
        .map((f) => path.join(dir, f))
        .pop() ?? '';

  if (!file || !fs.existsSync(file)) throw new Error(`No rubric "${id}"${version ? ` v${version}` : ''} in ${dir}`);

  const rubric = JSON.parse(fs.readFileSync(file, 'utf8')) as Rubric;
  if (!Array.isArray(rubric.dimensions) || rubric.dimensions.length === 0) {
    throw new Error(`${file}: rubric has no dimensions`);
  }
  return rubric;
}

/** Every dimension scored 1-5, plus one line of reasoning so a score can be argued with. */
export interface Judgement {
  scores: Record<string, number>;
  notes: string;
}

/**
 * Picks a judge from a different family than the model under test.
 *
 * Throws rather than falling back. A silent same-family judgement would produce a
 * number that looks like every other number in the report and quietly means less.
 */
export function pickJudge(subjectProvider: BenchProvider): string {
  if (subjectProvider === 'deepseek') return 'gemini-2.5-flash';
  if (subjectProvider === 'gemini')   return 'deepseek-v4-flash';
  throw new Error(`No cross-family judge available for provider "${subjectProvider}"`);
}

export function buildJudgePrompt(rubric: Rubric, topic: string, level: string, answer: string): string {
  const dimensions = rubric.dimensions.map((d) => {
    const anchors = Object.entries(d.anchors)
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([score, text]) => `    ${score} = ${text}`)
      .join('\n');
    return `- ${d.id} (${d.label})\n  ${d.question}\n${anchors}`;
  }).join('\n\n');

  return `You are grading a German grammar explanation written for a CEFR ${level} learner.
Topic: "${topic}"

Grade it on each dimension from 1 to 5, using the anchors literally. Do not be generous:
a 5 means the anchor for 5 is actually met, not that nothing was obviously wrong.

${dimensions}

THE EXPLANATION UNDER REVIEW:
"""
${answer}
"""

Judge only what is in front of you. Do not reward length, confidence or formatting.

Return JSON only:
{"scores": {${rubric.dimensions.map((d) => `"${d.id}": <1-5>`).join(', ')}}, "notes": "<one sentence on the weakest dimension>"}`;
}

/** Clamps to the rubric's dimensions and 1-5; anything unparseable becomes null. */
export function parseJudgement(rubric: Rubric, raw: unknown): Judgement | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const r = raw as Record<string, unknown>;
  const rawScores = r['scores'];
  if (!rawScores || typeof rawScores !== 'object') return null;

  const scores: Record<string, number> = {};
  for (const dim of rubric.dimensions) {
    const value = (rawScores as Record<string, unknown>)[dim.id];
    if (typeof value !== 'number' || !Number.isFinite(value)) return null;
    scores[dim.id] = Math.min(5, Math.max(1, Math.round(value)));
  }

  return { scores, notes: typeof r['notes'] === 'string' ? r['notes'] : '' };
}

export function meanScore(judgement: Judgement): number {
  const values = Object.values(judgement.scores);
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

// ── Agreement ─────────────────────────────────────────────────────────────────

export interface Agreement {
  /** Number of (item, dimension) pairs compared. */
  n: number;
  /** Share scored identically. */
  exact: number;
  /** Share within one point — the practical bar for an ordinal 1-5 scale. */
  within1: number;
  /** Mean absolute difference, in rubric points. */
  meanAbsoluteError: number;
  /** Positive means the judge scores HIGHER than the reference. */
  bias: number;
}

/**
 * How closely the judge tracks a set of reference scores.
 *
 * Exact agreement alone is a poor summary of an ordinal scale — a judge one point out
 * every time is useful, one that swings three points is not — so within-1 and mean
 * absolute error are reported alongside it. `bias` catches a judge that is simply
 * generous, which averages away in MAE but matters when comparing two models graded by
 * the same judge.
 */
export function agreementWith(
  reference: Record<string, Judgement>,
  judged: Record<string, Judgement>,
): Agreement {
  let n = 0;
  let exact = 0;
  let within1 = 0;
  let absoluteError = 0;
  let signedError = 0;

  for (const [itemId, ref] of Object.entries(reference)) {
    const got = judged[itemId];
    if (!got) continue;

    for (const [dimension, refScore] of Object.entries(ref.scores)) {
      const gotScore = got.scores[dimension];
      if (typeof gotScore !== 'number') continue;

      const diff = gotScore - refScore;
      n += 1;
      if (diff === 0) exact += 1;
      if (Math.abs(diff) <= 1) within1 += 1;
      absoluteError += Math.abs(diff);
      signedError += diff;
    }
  }

  if (n === 0) return { n: 0, exact: 0, within1: 0, meanAbsoluteError: 0, bias: 0 };

  return {
    n,
    exact: exact / n,
    within1: within1 / n,
    meanAbsoluteError: absoluteError / n,
    bias: signedError / n,
  };
}

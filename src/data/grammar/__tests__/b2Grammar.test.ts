import { beforeAll, describe, expect, it } from 'vitest';

import type { GrammarTopic } from '../../../types/grammar';
import { b2DepthCore } from '../b2/b2DepthCore';
import { b2DepthStyle } from '../b2/b2DepthStyle';
import { b2GrammarPart4 } from '../b2/b2GrammarPart4';
import { b2GrammarPart5 } from '../b2/b2GrammarPart5';
import { b2GrammarPart6 } from '../b2/b2GrammarPart6';
import { b2GrammarPart9 } from '../b2/b2GrammarPart9';
import { loadB2GrammarTopics } from '../b2/index';

/**
 * B2 was the thinnest level in the app: 16 topics against B1's 74, and a median
 * of 4 quiz questions per topic against B1's 37. The depth layer fixes the
 * second half of that; these tests hold the floor.
 *
 * They also stand in for `de_check.py`, the German-only validator named in
 * docs/german-only-plan.md R8 that is not in the repo. Rule R3 is absolute for
 * B1 and above: no English in the prose or the quizzes. A test is a better home
 * for that rule than a script nobody remembers to run.
 */

const DEEPENED = [...Object.keys(b2DepthCore), ...Object.keys(b2DepthStyle)];

/**
 * Loaded through loadB2GrammarTopics — the same path the app uses.
 *
 * This test used to import b2Grammar.ts, which nothing in the app imports. The
 * depth layer was applied there and nowhere else, so every assertion passed
 * while the shipping B2 content stayed at four questions a topic. A test has to
 * exercise the code that actually runs.
 */
let b2Grammar: GrammarTopic[] = [];
let deepened: GrammarTopic[] = [];

beforeAll(async () => {
  b2Grammar = await loadB2GrammarTopics();
  deepened = b2Grammar.filter((t) => DEEPENED.includes(t.id));
});

/**
 * Function words that exist in English and not in German. Deliberately short
 * and conservative: `a`, `an`, `be`, `in`, `so`, `man`, `war`, `will`, `form`
 * and `verb` are all valid German and must never appear here.
 */
const ENGLISH_ONLY = [
  'the', 'and', 'with', 'that', 'this', 'from', 'have', 'has', 'been', 'would',
  'could', 'should', 'about', 'which', 'there', 'their', 'what', 'when', 'where',
  'because', 'something', 'nothing', 'always', 'never', 'only', 'they', 'them',
  'your', 'you', 'for', 'are', 'is', 'it', 'of', 'to', 'but', 'not', 'can',
];
/**
 * Word boundaries that understand German.
 *
 * JavaScript's \b treats an umlaut as a non-word character, so a plain
 * /\bit\b/ matches the "it" inside "-ität" and the checker reports perfectly
 * good German as English. These lookarounds count the accented range as part
 * of a word, which is what a boundary has to mean for German text.
 */
const WORD_CHAR = '[\\wÀ-ÿ]';
const ENGLISH_RE = new RegExp(
  `(?<!${WORD_CHAR})(${ENGLISH_ONLY.join('|')})(?!${WORD_CHAR})`,
  'i',
);

/** Every piece of prose a B2 depth patch contributes. */
function proseOf(id: string): string[] {
  const d = b2DepthCore[id] ?? b2DepthStyle[id];
  const out: string[] = [
    ...(d.detail ?? []), ...(d.patterns ?? []), ...(d.tips ?? []), ...(d.summary ?? []),
  ];
  for (const m of d.mistakes ?? []) out.push(m.mistake, m.whyWrong, m.correctForm);
  for (const e of d.examples ?? []) out.push(e.german, e.english, e.breakdown ?? '');
  for (const c of d.comparisons ?? []) out.push(c.concept, c.explanation);
  for (const c of d.checks ?? []) out.push(c.question, c.answer, c.explanation ?? '');
  for (const q of d.choices ?? []) out.push(q.question, ...q.options, q.explanation ?? '');
  for (const q of d.blanks ?? []) out.push(q.sentence, q.answer, q.explanation ?? '');
  for (const q of d.builds ?? []) out.push(q.prompt, q.correctAnswer, q.explanation ?? '');
  for (const c of d.cards ?? []) out.push(c.front, c.back);
  return out.filter(Boolean);
}

describe('the B2 depth layer', () => {
  it('matches every patch to a real topic', async () => {
    const { b2DepthUnmatchedIds } = await import('../b2/index');
    expect(b2DepthUnmatchedIds).toEqual([]);
  });

  it('appends rather than replaces', () => {
    for (const t of deepened) {
      expect(t.practice.multipleChoice!.length).toBeGreaterThan(1);
      expect(t.lesson.detailedExplanation.length).toBeGreaterThan(5);
    }
  });

  it('brings every deepened topic to at least 14 quiz questions', () => {
    for (const t of deepened) {
      const total = (t.practice.multipleChoice?.length ?? 0)
        + (t.practice.fillInTheBlank?.length ?? 0)
        + (t.practice.sentenceBuild?.length ?? 0);
      expect(`${t.id}: ${total}`).toBe(`${t.id}: ${Math.max(14, total)}`);
    }
  });

  it('stays inside the adapter caps of 20/20/10', () => {
    for (const t of deepened) {
      expect(t.practice.multipleChoice!.length).toBeLessThanOrEqual(20);
      expect(t.practice.fillInTheBlank!.length).toBeLessThanOrEqual(20);
      expect(t.practice.sentenceBuild!.length).toBeLessThanOrEqual(10);
    }
  });
});

/**
 * Every piece of prose a whole topic carries.
 *
 * proseOf above only reads the depth patch, so a topic written German-only from
 * scratch — parts 4, 5 and 6 — was never checked at all. This walks the built
 * topic instead, which is what the learner actually reads.
 */
function proseOfTopic(t: GrammarTopic): string[] {
  const l = t.lesson;
  const p = t.practice;
  const out: string[] = [
    l.overview, l.coreRule,
    ...(l.detailedExplanation ?? []), ...(l.structurePatterns ?? []),
    ...(l.memoryTips ?? []), ...(l.quickSummary ?? []),
  ];
  for (const m of l.commonMistakes ?? []) out.push(m.mistake, m.whyWrong, m.correctForm);
  for (const e of l.examples ?? []) out.push(e.german, e.english, e.breakdown ?? '');
  for (const c of l.comparisons ?? []) out.push(c.concept, c.explanation);
  for (const c of p.quickChecks ?? []) out.push(c.question, c.answer, c.explanation ?? '');
  for (const q of p.multipleChoice ?? []) out.push(q.question, ...q.options, q.explanation ?? '');
  for (const q of p.fillInTheBlank ?? []) out.push(q.sentence, q.answer, q.explanation ?? '');
  for (const q of p.sentenceBuild ?? []) out.push(q.prompt, q.correctAnswer, q.explanation ?? '');
  for (const c of t.reviewCards ?? []) out.push(c.front, c.back);
  return out.filter(Boolean);
}

/** Topics authored under R3. Parts 1–3 predate the rule and are out of scope. */
const GERMAN_ONLY_TOPICS = [
  ...b2GrammarPart4,
  ...b2GrammarPart5,
  ...b2GrammarPart6,
  ...b2GrammarPart9,
];
const GERMAN_ONLY_IDS = new Set(GERMAN_ONLY_TOPICS.map((t) => t.id));

describe('German-only rule (R3) for the B2 depth prose', () => {
  it('contains no English function words anywhere', () => {
    const offenders: string[] = [];
    for (const id of DEEPENED) {
      for (const line of proseOf(id)) {
        const hit = ENGLISH_RE.exec(line);
        if (hit) offenders.push(`${id}: "${hit[1]}" in — ${line.slice(0, 70)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('holds for the topics written German-only from scratch, not just the patches', () => {
    expect(GERMAN_ONLY_IDS.size).toBeGreaterThan(10);
    const offenders: string[] = [];
    for (const t of b2Grammar.filter((x) => GERMAN_ONLY_IDS.has(x.id))) {
      for (const line of proseOfTopic(t)) {
        const hit = ENGLISH_RE.exec(line);
        if (hit) offenders.push(`${t.id}: "${hit[1]}" in — ${line.slice(0, 70)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('keeps those topics inside the B2 sentence ceiling too', () => {
    const tooLong: string[] = [];
    for (const t of GERMAN_ONLY_TOPICS) {
      const prose = [
        ...(t.lesson.detailedExplanation ?? []),
        ...(t.lesson.memoryTips ?? []),
        ...(t.lesson.quickSummary ?? []),
      ];
      for (const p of prose) {
        for (const sentence of p.split(/(?<=[.!?])\s+/)) {
          const words = sentence.trim().split(/\s+/).filter(Boolean).length;
          if (words > 22) tooLong.push(`${t.id}: ${words} words — ${sentence.slice(0, 60)}`);
        }
      }
    }
    expect(tooLong).toEqual([]);
  });

  it('keeps explanation sentences inside the B2 length ceiling', () => {
    // §0a: B2 explanation prose averages ≤ 14 words, max ≤ 22. The prose is the
    // teaching text, not the model sentences, so only detail/tips/summary count.
    const tooLong: string[] = [];
    for (const id of DEEPENED) {
      const d = b2DepthCore[id] ?? b2DepthStyle[id];
      const prose = [...(d.detail ?? []), ...(d.tips ?? []), ...(d.summary ?? [])];
      for (const p of prose) {
        for (const sentence of p.split(/(?<=[.!?])\s+/)) {
          const words = sentence.trim().split(/\s+/).filter(Boolean).length;
          if (words > 22) tooLong.push(`${id}: ${words} words — ${sentence.slice(0, 60)}`);
        }
      }
    }
    expect(tooLong).toEqual([]);
  });
});

describe('every B2 topic, base and deepened', () => {
  it('has a correctIndex that points at a real option', () => {
    for (const t of b2Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });

  it('never repeats an option inside one question', () => {
    for (const t of b2Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(`${t.id} / ${q.question}: ${new Set(q.options).size}`)
          .toBe(`${t.id} / ${q.question}: ${q.options.length}`);
      }
    }
  });

  it('never asks the same question twice within a topic', () => {
    for (const t of b2Grammar) {
      const prompts = (t.practice.multipleChoice ?? []).map((q) => q.question);
      expect(`${t.id}: ${new Set(prompts).size}`).toBe(`${t.id}: ${prompts.length}`);
      const gaps = (t.practice.fillInTheBlank ?? []).map((q) => q.sentence);
      expect(`${t.id}: ${new Set(gaps).size}`).toBe(`${t.id}: ${gaps.length}`);
      const builds = (t.practice.sentenceBuild ?? []).map((q) => q.correctAnswer);
      expect(`${t.id}: ${new Set(builds).size}`).toBe(`${t.id}: ${builds.length}`);
    }
  });

  it('puts a gap in every fill-in-the-blank sentence', () => {
    for (const t of b2Grammar) {
      for (const q of t.practice.fillInTheBlank ?? []) {
        expect(`${t.id}: ${q.sentence}`).toMatch(/___/);
        expect(q.answer.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('explains every question it asks', () => {
    for (const t of b2Grammar) {
      const all = [
        ...(t.practice.multipleChoice ?? []),
        ...(t.practice.fillInTheBlank ?? []),
        ...(t.practice.sentenceBuild ?? []),
      ];
      for (const q of all) {
        expect(`${t.id}: ${(q.explanation ?? '').length > 10}`).toBe(`${t.id}: true`);
      }
    }
  });
});

import { beforeAll, describe, expect, it } from 'vitest';

import type { GrammarTopic } from '../../../types/grammar';
import { c1DepthCore } from '../c1/c1DepthCore';
import { c1DepthStyle } from '../c1/c1DepthStyle';
import { loadC1GrammarTopics } from '../c1/index';

/**
 * C1 shipped in the same shape B2 did: 17 topics, a median of 4 quiz questions,
 * five lines of explanation each, and exactly two topics that had ever been
 * deepened. These tests hold the floor for the depth layer and, as with B2,
 * stand in for the missing `de_check.py` from docs/german-only-plan.md R8.
 *
 * C1 loads lazily, so everything here awaits the loader once.
 */

const DEEPENED = [...Object.keys(c1DepthCore), ...Object.keys(c1DepthStyle)];

let all: GrammarTopic[] = [];
let deepened: GrammarTopic[] = [];

beforeAll(async () => {
  all = await loadC1GrammarTopics();
  deepened = all.filter((t) => DEEPENED.includes(t.id));
});

/** English function words with no German homograph. See the B2 test for why. */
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

function proseOf(id: string): string[] {
  const d = c1DepthCore[id] ?? c1DepthStyle[id];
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

describe('the C1 depth layer', () => {
  it('matches every patch to a real topic', async () => {
    const { c1DepthUnmatchedIds } = await import('../c1/index');
    expect(c1DepthUnmatchedIds).toEqual([]);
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

describe('German-only rule (R3) for the C1 depth prose', () => {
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

  it('keeps explanation sentences inside the C1 length ceiling', () => {
    // §0a: C1 explanation prose averages ≤ 16 words, max ≤ 26.
    const tooLong: string[] = [];
    for (const id of DEEPENED) {
      const d = c1DepthCore[id] ?? c1DepthStyle[id];
      for (const p of [...(d.detail ?? []), ...(d.tips ?? []), ...(d.summary ?? [])]) {
        for (const sentence of p.split(/(?<=[.!?])\s+/)) {
          const words = sentence.trim().split(/\s+/).filter(Boolean).length;
          if (words > 26) tooLong.push(`${id}: ${words} words — ${sentence.slice(0, 60)}`);
        }
      }
    }
    expect(tooLong).toEqual([]);
  });
});

describe('every C1 topic, base and deepened', () => {
  it('has a correctIndex that points at a real option', () => {
    for (const t of all) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });

  it('never repeats an option inside one question', () => {
    for (const t of all) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(`${t.id} / ${q.question}: ${new Set(q.options).size}`)
          .toBe(`${t.id} / ${q.question}: ${q.options.length}`);
      }
    }
  });

  it('never asks the same question twice within a topic', () => {
    for (const t of all) {
      const prompts = (t.practice.multipleChoice ?? []).map((q) => q.question);
      expect(`${t.id}: ${new Set(prompts).size}`).toBe(`${t.id}: ${prompts.length}`);
      const gaps = (t.practice.fillInTheBlank ?? []).map((q) => q.sentence);
      expect(`${t.id}: ${new Set(gaps).size}`).toBe(`${t.id}: ${gaps.length}`);
      const builds = (t.practice.sentenceBuild ?? []).map((q) => q.correctAnswer);
      expect(`${t.id}: ${new Set(builds).size}`).toBe(`${t.id}: ${builds.length}`);
    }
  });

  it('puts a gap in every fill-in-the-blank sentence', () => {
    for (const t of all) {
      for (const q of t.practice.fillInTheBlank ?? []) {
        expect(`${t.id}: ${q.sentence}`).toMatch(/___/);
        expect(q.answer.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('explains every question it asks', () => {
    for (const t of all) {
      const all3 = [
        ...(t.practice.multipleChoice ?? []),
        ...(t.practice.fillInTheBlank ?? []),
        ...(t.practice.sentenceBuild ?? []),
      ];
      for (const q of all3) {
        expect(`${t.id}: ${(q.explanation ?? '').length > 10}`).toBe(`${t.id}: true`);
      }
    }
  });
});

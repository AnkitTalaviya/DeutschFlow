import { describe, expect, it } from 'vitest';

import type { GrammarTopic } from '../../../types/grammar';
import { b1Grammar, B1_CATEGORIES } from '../b1Grammar';
import { b1GrammarPart5 } from '../b1/b1GrammarPart5';
import { b1GrammarPart6 } from '../b1/b1GrammarPart6';
import { b1GrammarPart7 } from '../b1/b1GrammarPart7';

/**
 * B1 is the biggest level in the app — 74 topics — and had no test file at all.
 *
 * The structural checks below run over every B1 topic, because they assert
 * things that must be true of content already shipping (a correctIndex has to
 * point at a real option, a gap-fill has to have a gap). The German-only and
 * sentence-length checks are scoped to part 5, which is the part written under
 * those rules; parts 1–4 predate them and widening the net is a separate job.
 */

/** Parts written under R3; parts 1–4 predate it. */
const GERMAN_ONLY = [...b1GrammarPart5, ...b1GrammarPart6, ...b1GrammarPart7];
const PART5_IDS = new Set(GERMAN_ONLY.map((t) => t.id));

/** Same conservative list as the B2 checker. */
const ENGLISH_ONLY = [
  'the', 'and', 'with', 'that', 'this', 'from', 'have', 'has', 'been', 'would',
  'could', 'should', 'about', 'which', 'there', 'their', 'what', 'when', 'where',
  'because', 'something', 'nothing', 'always', 'never', 'only', 'they', 'them',
  'your', 'you', 'for', 'are', 'is', 'it', 'of', 'to', 'but', 'not', 'can',
];
// JS \b treats an umlaut as a non-word char, so a plain /\bit\b/ fires inside
// "-ität". These lookarounds count the accented range as part of a word.
const WORD_CHAR = '[\\wÀ-ÿ]';
const ENGLISH_RE = new RegExp(`(?<!${WORD_CHAR})(${ENGLISH_ONLY.join('|')})(?!${WORD_CHAR})`, 'i');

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

describe('every B1 topic', () => {
  it('has a unique id', () => {
    const ids = b1Grammar.map((t) => t.id);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it('uses a declared category', () => {
    const unknown = b1Grammar.filter((t) => !B1_CATEGORIES.includes(t.category));
    expect(unknown.map((t) => `${t.id}: ${t.category}`)).toEqual([]);
  });

  it('has a correctIndex that points at a real option', () => {
    for (const t of b1Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(q.options.length, t.id).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex, t.id).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex, t.id).toBeLessThan(q.options.length);
      }
    }
  });

  it('never repeats an option inside one question', () => {
    for (const t of b1Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(`${t.id}: ${new Set(q.options).size}`).toBe(`${t.id}: ${q.options.length}`);
      }
    }
  });

  it('puts a gap in every fill-in-the-blank sentence', () => {
    const noGap: string[] = [];
    for (const t of b1Grammar) {
      for (const q of t.practice.fillInTheBlank ?? []) {
        if (!q.sentence.includes('___')) noGap.push(`${t.id}: ${q.sentence.slice(0, 50)}`);
      }
    }
    expect(noGap).toEqual([]);
  });

  it('stays inside the adapter caps of 20/20/10', () => {
    for (const t of b1Grammar) {
      expect((t.practice.multipleChoice ?? []).length, t.id).toBeLessThanOrEqual(20);
      expect((t.practice.fillInTheBlank ?? []).length, t.id).toBeLessThanOrEqual(20);
      expect((t.practice.sentenceBuild ?? []).length, t.id).toBeLessThanOrEqual(10);
    }
  });

  it('points relatedTopics and prerequisites at ids that exist', () => {
    // Only B1 references are checkable here; A1/A2 ids live in other modules.
    const known = new Set(b1Grammar.map((t) => t.id));
    const broken: string[] = [];
    for (const t of b1Grammar) {
      for (const ref of [...(t.relatedTopics ?? []), ...(t.prerequisites ?? [])]) {
        if (ref.startsWith('b1-') && !known.has(ref)) broken.push(`${t.id} → ${ref}`);
      }
    }
    expect(broken).toEqual([]);
  });
});

describe('B1 parts 5 and 6 — the topics written German-only', () => {
  it('carries a full practice load, since that is the whole reason it exists', () => {
    // These two topics exist because the decks they replace could not offer
    // any practice at all. A thin practice block would defeat the point.
    for (const t of GERMAN_ONLY) {
      const total = (t.practice.multipleChoice?.length ?? 0)
        + (t.practice.fillInTheBlank?.length ?? 0)
        + (t.practice.sentenceBuild?.length ?? 0);
      expect(`${t.id}: ${total}`).toBe(`${t.id}: ${Math.max(50, total)}`);
    }
  });

  it('never asks the same question twice within a topic', () => {
    for (const t of GERMAN_ONLY) {
      const prompts = [
        ...(t.practice.multipleChoice ?? []).map((q) => q.question),
        ...(t.practice.fillInTheBlank ?? []).map((q) => q.sentence),
        ...(t.practice.sentenceBuild ?? []).map((q) => q.prompt),
        ...(t.practice.quickChecks ?? []).map((q) => q.question),
      ];
      const dupes = prompts.filter((p, i) => prompts.indexOf(p) !== i);
      expect(`${t.id}: ${dupes.join(' | ')}`).toBe(`${t.id}: `);
    }
  });

  it('explains every question it asks', () => {
    for (const t of GERMAN_ONLY) {
      const all = [
        ...(t.practice.multipleChoice ?? []),
        ...(t.practice.fillInTheBlank ?? []),
        ...(t.practice.sentenceBuild ?? []),
        ...(t.practice.quickChecks ?? []),
      ];
      for (const q of all) {
        expect(`${t.id}: ${(q.explanation ?? '').length > 10}`).toBe(`${t.id}: true`);
      }
    }
  });

  it('contains no English function words (R3)', () => {
    const offenders: string[] = [];
    for (const t of b1Grammar.filter((x) => PART5_IDS.has(x.id))) {
      for (const line of proseOfTopic(t)) {
        const hit = ENGLISH_RE.exec(line);
        if (hit) offenders.push(`${t.id}: "${hit[1]}" in — ${line.slice(0, 70)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it('keeps explanation sentences short enough for B1', () => {
    // §0a puts B2 at max 22 words. B1 prose is explained a level lower again,
    // so 18 is the ceiling here.
    const tooLong: string[] = [];
    for (const t of GERMAN_ONLY) {
      const prose = [
        ...(t.lesson.detailedExplanation ?? []),
        ...(t.lesson.memoryTips ?? []),
        ...(t.lesson.quickSummary ?? []),
      ];
      for (const p of prose) {
        for (const sentence of p.split(/(?<=[.!?])\s+/)) {
          const words = sentence.trim().split(/\s+/).filter(Boolean).length;
          if (words > 18) tooLong.push(`${t.id}: ${words} words — ${sentence.slice(0, 60)}`);
        }
      }
    }
    expect(tooLong).toEqual([]);
  });
});

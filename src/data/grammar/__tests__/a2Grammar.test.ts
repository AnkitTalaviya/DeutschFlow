import { describe, expect, it } from 'vitest';

import { a2DepthUnmatchedIds, a2Grammar } from '../a2Grammar';

/**
 * A2 was authored to a single template — one question of each kind per topic —
 * and the depth layer exists to fix that. These tests hold the floor so a later
 * refactor cannot quietly drop back to it, and they check the things a learner
 * would actually hit: an answer missing from its own options, a gap with no gap
 * in it, a question asked twice in the same topic.
 */

const DEEPENED_CATEGORIES = ['A1 Review', 'Cases', 'Verbs', 'Tenses'];
const deepened = a2Grammar.filter((t) => DEEPENED_CATEGORIES.includes(t.category));

describe('the depth layer', () => {
  it('matches every patch to a real topic', () => {
    expect(a2DepthUnmatchedIds).toEqual([]);
  });

  it('leaves the base content in place at the front of each list', () => {
    // Appending, not replacing, is what keeps a learner's place in a topic.
    for (const t of deepened) {
      expect(t.practice.multipleChoice!.length).toBeGreaterThan(1);
      expect(t.lesson.detailedExplanation.length).toBeGreaterThan(5);
    }
  });
});

describe('deepened A2 topics', () => {
  it('each offers at least 14 quiz questions', () => {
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

describe('every A2 topic, base and deepened', () => {
  it('has a correctIndex that points at a real option', () => {
    for (const t of a2Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        expect(`${t.id}: ${q.question}`).toBe(`${t.id}: ${q.question}`);
        expect(q.options.length).toBeGreaterThanOrEqual(2);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
      }
    }
  });

  it('never repeats an option inside one question', () => {
    for (const t of a2Grammar) {
      for (const q of t.practice.multipleChoice ?? []) {
        const unique = new Set(q.options);
        expect(`${t.id} / ${q.question}: ${unique.size}`)
          .toBe(`${t.id} / ${q.question}: ${q.options.length}`);
      }
    }
  });

  it('never asks the same question twice within a topic', () => {
    for (const t of a2Grammar) {
      const prompts = (t.practice.multipleChoice ?? []).map((q) => q.question);
      expect(`${t.id}: ${new Set(prompts).size}`).toBe(`${t.id}: ${prompts.length}`);

      const gaps = (t.practice.fillInTheBlank ?? []).map((q) => q.sentence);
      expect(`${t.id}: ${new Set(gaps).size}`).toBe(`${t.id}: ${gaps.length}`);

      const builds = (t.practice.sentenceBuild ?? []).map((q) => q.correctAnswer);
      expect(`${t.id}: ${new Set(builds).size}`).toBe(`${t.id}: ${builds.length}`);
    }
  });

  it('puts a gap in every fill-in-the-blank sentence', () => {
    for (const t of a2Grammar) {
      for (const q of t.practice.fillInTheBlank ?? []) {
        expect(`${t.id}: ${q.sentence}`).toMatch(/___/);
        expect(q.answer.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('gives sentence-build answers enough words to shuffle', () => {
    // The adapter rotates the tokens to make the prompt; a two-word answer
    // would be handed to the learner already solved.
    for (const t of a2Grammar) {
      for (const q of t.practice.sentenceBuild ?? []) {
        const words = q.correctAnswer.split(/\s+/).filter(Boolean);
        expect(`${t.id}: ${q.correctAnswer} (${words.length})`)
          .toBe(`${t.id}: ${q.correctAnswer} (${Math.max(3, words.length)})`);
      }
    }
  });

  it('explains every question it asks', () => {
    for (const t of a2Grammar) {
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

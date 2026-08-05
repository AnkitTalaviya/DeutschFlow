import { describe, expect, it } from 'vitest';

import { getGrammarTopicByIdAsync } from '../../grammarTopics';
import { CLOZE_TASKS } from '../clozeTasks';
import { PRODUCTION_TASKS } from '../productionTasks';
import { READING_TASKS } from '../readingTasks';

/**
 * The training content makes two promises the UI cannot keep on its own:
 * every gap in a text has an entry in `gaps`, and every grammar link actually
 * lands on a lesson. A stale topic id would show a learner a "review this"
 * button that goes nowhere, which is worse than not offering the link at all.
 */

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

describe('cloze tasks', () => {
  it('covers every level', () => {
    for (const level of LEVELS) {
      expect(CLOZE_TASKS.filter((t) => t.level === level).length).toBeGreaterThan(0);
    }
  });

  it('has unique ids', () => {
    const ids = CLOZE_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of CLOZE_TASKS) {
    describe(task.id, () => {
      const markers = [...task.text.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1]));

      it('has one gap per marker, numbered 1..n', () => {
        expect(markers).toEqual(task.gaps.map((g) => g.number));
        expect(markers).toEqual(markers.map((_, i) => i + 1));
      });

      it('offers three options with a valid answer and an explanation', () => {
        for (const gap of task.gaps) {
          expect(gap.options).toHaveLength(3);
          expect(gap.options.every((o) => o.trim().length > 0)).toBe(true);
          expect(gap.correctIndex).toBeGreaterThanOrEqual(0);
          expect(gap.correctIndex).toBeLessThanOrEqual(2);
          expect(gap.explanation.trim().length).toBeGreaterThan(10);
          expect(gap.tests.trim().length).toBeGreaterThan(0);
        }
      });

      it('has no duplicate options within a gap', () => {
        for (const gap of task.gaps) {
          expect(new Set(gap.options).size).toBe(3);
        }
      });
    });
  }

  it('links every gap to a grammar topic that exists', async () => {
    const ids = [...new Set(
      CLOZE_TASKS.flatMap((t) => t.gaps.map((g) => g.topicId).filter(Boolean) as string[]),
    )];
    const missing: string[] = [];
    for (const id of ids) {
      if (!(await getGrammarTopicByIdAsync(id))) missing.push(id);
    }
    expect(missing).toEqual([]);
  });
});

describe('reading and listening tasks', () => {
  it('covers every level in both skills', () => {
    for (const level of LEVELS) {
      expect(READING_TASKS.some((t) => t.level === level && t.skill === 'lesen')).toBe(true);
      expect(READING_TASKS.some((t) => t.level === level && t.skill === 'hoeren')).toBe(true);
    }
  });

  it('has unique ids', () => {
    const ids = READING_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of READING_TASKS) {
    it(`${task.id}: questions are numbered 1..n and answerable`, () => {
      expect(task.questions.map((q) => q.number)).toEqual(task.questions.map((_, i) => i + 1));
      for (const q of task.questions) {
        expect(q.options).toHaveLength(3);
        expect(new Set(q.options).size).toBe(3);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThanOrEqual(2);
        expect(q.explanation.trim().length).toBeGreaterThan(10);
      }
    });

    it(`${task.id}: every evidence quote is found in the text`, () => {
      // Must match ReadingTaskPage's own stripping, marks and all.
      const bare = (s: string) => s.replace(/[„“”«»"]/g, '').trim();
      for (const q of task.questions) {
        expect(task.text).toContain(bare(q.evidence));
      }
    });
  }
});

describe('production tasks', () => {
  it('covers every level in both skills', () => {
    for (const level of LEVELS) {
      expect(PRODUCTION_TASKS.some((t) => t.level === level && t.skill === 'schreiben')).toBe(true);
      expect(PRODUCTION_TASKS.some((t) => t.level === level && t.skill === 'sprechen')).toBe(true);
    }
  });

  it('has unique ids', () => {
    const ids = PRODUCTION_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of PRODUCTION_TASKS) {
    it(`${task.id}: ships content points, openers and a self-check`, () => {
      expect(task.mustCover.length).toBeGreaterThanOrEqual(3);
      expect(task.usefulPhrases.length).toBeGreaterThanOrEqual(5);
      expect(task.checklist.length).toBeGreaterThanOrEqual(3);
      expect(task.prompt.trim().length).toBeGreaterThan(20);
    });
  }
});

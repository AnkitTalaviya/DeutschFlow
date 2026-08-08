import { describe, expect, it } from 'vitest';

import { getGrammarTopicByIdAsync } from '../../grammarTopics';
import { BANK_TASKS } from '../bankTasks';
import { CLOZE_TASKS } from '../clozeTasks';
import { ERROR_TASKS } from '../errorTasks';
import { DICTATION_TASKS } from '../dictationTasks';
import { MATCHING_TASKS } from '../matchingTasks';
import { ORDER_TASKS } from '../orderTasks';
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
        // Empty is allowed only where the answer is that the text never says —
        // there is nothing to quote, and inventing a quote would be a lie.
        if (q.evidence.trim() === '') {
          expect(q.options[q.correctIndex]).toBe('Steht nicht im Text');
          continue;
        }
        expect(task.text).toContain(bare(q.evidence));
      }
    });
  }

  it('true/false tasks use the three fixed labels', () => {
    for (const task of READING_TASKS.filter((t) => t.format === 'truefalse')) {
      for (const q of task.questions) {
        expect(q.options).toEqual(['Richtig', 'Falsch', 'Steht nicht im Text']);
      }
    }
  });
});

describe('word bank tasks', () => {
  it('has unique ids', () => {
    const ids = BANK_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of BANK_TASKS) {
    describe(task.id, () => {
      it('has one gap per marker, numbered 1..n', () => {
        const markers = [...task.text.matchAll(/\{\{(\d+)\}\}/g)].map((m) => Number(m[1]));
        expect(markers).toEqual(task.gaps.map((g) => g.number));
        expect(markers).toEqual(markers.map((_, i) => i + 1));
      });

      it('offers more words than gaps, so the last gap is not free', () => {
        expect(task.bank.length).toBeGreaterThan(task.gaps.length);
      });

      it('has no duplicate words in the bank', () => {
        expect(new Set(task.bank).size).toBe(task.bank.length);
      });

      it('every answer is in the bank exactly once', () => {
        for (const gap of task.gaps) {
          const hits = task.bank.filter((w) => w === gap.answer).length;
          expect(`${gap.number}:${gap.answer} → ${hits}`).toBe(`${gap.number}:${gap.answer} → 1`);
        }
      });

      it('no two gaps want the same word', () => {
        const answers = task.gaps.map((g) => g.answer);
        expect(new Set(answers).size).toBe(answers.length);
      });

      it('explains every gap and names what it tests', () => {
        for (const gap of task.gaps) {
          expect(gap.explanation.trim().length).toBeGreaterThan(10);
          expect(gap.tests.trim().length).toBeGreaterThan(0);
        }
      });
    });
  }
});

describe('matching tasks', () => {
  it('has unique ids', () => {
    const ids = MATCHING_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of MATCHING_TASKS) {
    describe(task.id, () => {
      it('offers more texts than people', () => {
        expect(task.options.length).toBeGreaterThan(task.items.length);
      });

      it('uses unique letters', () => {
        const letters = task.options.map((o) => o.letter);
        expect(new Set(letters).size).toBe(letters.length);
        // X is the answer for "no text fits" and must not also be a text.
        expect(letters).not.toContain('X');
      });

      it('items are numbered 1..n and every answer resolves', () => {
        expect(task.items.map((i) => i.number)).toEqual(task.items.map((_, i) => i + 1));
        const letters = new Set(task.options.map((o) => o.letter));
        for (const item of task.items) {
          if (item.correctLetter !== null) expect(letters).toContain(item.correctLetter);
          expect(item.explanation.trim().length).toBeGreaterThan(10);
          expect(item.need.trim().length).toBeGreaterThan(10);
        }
      });

      it('no text is the answer for two different people', () => {
        const used = task.items.map((i) => i.correctLetter).filter((l): l is string => l !== null);
        expect(new Set(used).size).toBe(used.length);
      });

      it('includes the case where nothing fits', () => {
        expect(task.items.some((i) => i.correctLetter === null)).toBe(true);
      });
    });
  }
});

describe('error-finding tasks', () => {
  it('has unique ids', () => {
    const ids = ERROR_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of ERROR_TASKS) {
    describe(task.id, () => {
      it('items are numbered 1..n', () => {
        expect(task.items.map((i) => i.number)).toEqual(task.items.map((_, i) => i + 1));
      });

      it('marks exactly one whole word per sentence', () => {
        for (const item of task.items) {
          // A marker spanning two words would render as one chip among single
          // words and give the answer away before the sentence was read.
          const marked = item.sentence.split(/\s+/).filter((w) => w.includes('**'));
          expect(`${item.number}: ${marked.length} marked`).toBe(`${item.number}: 1 marked`);
          // Exactly one pair of asterisks, and both inside that single token.
          expect(item.sentence.split('**').length - 1).toBe(2);
        }
      });

      it('the correction differs from the marked word', () => {
        for (const item of task.items) {
          const wrong = (item.sentence.split(/\s+/).find((w) => w.includes('**')) ?? '')
            .replace(/\*\*/g, '').replace(/[.,;:!?]+$/, '');
          expect(item.correction).not.toBe(wrong);
          expect(item.correction.trim().length).toBeGreaterThan(0);
        }
      });

      it('explains every item and names what it tests', () => {
        for (const item of task.items) {
          expect(item.explanation.trim().length).toBeGreaterThan(10);
          expect(item.tests.trim().length).toBeGreaterThan(0);
        }
      });
    });
  }
});

describe('ordering tasks', () => {
  it('has unique ids', () => {
    const ids = ORDER_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of ORDER_TASKS) {
    describe(task.id, () => {
      it('items are numbered 1..n', () => {
        expect(task.items.map((i) => i.number)).toEqual(task.items.map((_, i) => i + 1));
      });

      it('has at least three parts, none of them identical', () => {
        for (const item of task.items) {
          expect(item.parts.length).toBeGreaterThanOrEqual(3);
          // Two identical parts would be interchangeable, so one correct
          // arrangement would be marked wrong.
          expect(`${item.number}: ${new Set(item.parts).size}`).toBe(`${item.number}: ${item.parts.length}`);
          expect(item.parts.every((p) => p.trim().length > 0)).toBe(true);
        }
      });

      it('explains every item and names what it tests', () => {
        for (const item of task.items) {
          expect(item.explanation.trim().length).toBeGreaterThan(10);
          expect(item.tests.trim().length).toBeGreaterThan(0);
        }
      });
    });
  }
});

describe('dictation tasks', () => {
  it('has unique ids', () => {
    const ids = DICTATION_TASKS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  for (const task of DICTATION_TASKS) {
    describe(task.id, () => {
      it('items are numbered 1..n', () => {
        expect(task.items.map((i) => i.number)).toEqual(task.items.map((_, i) => i + 1));
      });

      it('sentences are short enough to type on a phone', () => {
        for (const item of task.items) {
          const count = item.sentence.split(/\s+/).filter(Boolean).length;
          expect(`${item.number}: ${count} words`).toBe(`${item.number}: ${Math.min(count, 12)} words`);
          expect(count).toBeGreaterThanOrEqual(4);
        }
      });

      it('explains every item and names what it tests', () => {
        for (const item of task.items) {
          expect(item.explanation.trim().length).toBeGreaterThan(10);
          expect(item.tests.trim().length).toBeGreaterThan(0);
        }
      });
    });
  }
});

describe('grammar links across every format', () => {
  it('resolve to a lesson that exists', async () => {
    const ids = [...new Set([
      ...BANK_TASKS.flatMap((t) => t.gaps.map((g) => g.topicId)),
      ...ERROR_TASKS.flatMap((t) => t.items.map((i) => i.topicId)),
      ...ORDER_TASKS.flatMap((t) => t.items.map((i) => i.topicId)),
      ...DICTATION_TASKS.flatMap((t) => t.items.map((i) => i.topicId)),
    ].filter(Boolean) as string[])];
    const missing: string[] = [];
    for (const id of ids) {
      if (!(await getGrammarTopicByIdAsync(id))) missing.push(id);
    }
    expect(missing).toEqual([]);
  });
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

import { describe, expect, it } from 'vitest';

import { GRAMMAR_TOPICS_BY_LEVEL, loadGrammarTopicsForLevel } from '../../grammarTopics';
import { FLASHCARD_THEMES } from '../../themes';
import { getStaticFlashcardsForTheme } from '../../flashcards/staticDecks';
import type { CEFRLevel } from '../../../types';

/**
 * `practiceDecks` names decks by theme label, which is a string, which means a
 * typo compiles cleanly and ships as a button that opens an empty deck screen.
 * The label has to survive three hops — themes list, deck manifest, actual
 * cards — so all three are checked rather than just the first.
 */

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

async function allTopics() {
  for (const level of LEVELS) await loadGrammarTopicsForLevel(level);
  return LEVELS.flatMap((level) =>
    GRAMMAR_TOPICS_BY_LEVEL[level].map((topic) => ({ level, topic })),
  );
}

describe('topics that link to a flashcard deck', () => {
  it('has at least one topic wired to a deck', async () => {
    const topics = await allTopics();
    const wired = topics.filter(({ topic }) => (topic.practiceDecks ?? []).length > 0);
    expect(wired.length).toBeGreaterThan(0);
  });

  it('names only themes the picker actually offers', async () => {
    const labels = new Set(FLASHCARD_THEMES.map((theme) => theme.label));
    const dead: string[] = [];
    for (const { level, topic } of await allTopics()) {
      for (const deck of topic.practiceDecks ?? []) {
        if (!labels.has(deck)) dead.push(`${level} ${topic.id} -> "${deck}"`);
      }
    }
    expect(dead).toEqual([]);
  });

  it('names only decks that return cards', async () => {
    const empty: string[] = [];
    for (const { level, topic } of await allTopics()) {
      for (const deck of topic.practiceDecks ?? []) {
        const cards = await getStaticFlashcardsForTheme(deck);
        if (cards.length === 0) empty.push(`${level} ${topic.id} -> "${deck}" is empty`);
      }
    }
    expect(empty).toEqual([]);
  });

  it('never lists the same deck twice on one topic', async () => {
    const dupes: string[] = [];
    for (const { topic } of await allTopics()) {
      const decks = topic.practiceDecks ?? [];
      if (new Set(decks).size !== decks.length) dupes.push(topic.id);
    }
    expect(dupes).toEqual([]);
  });
});

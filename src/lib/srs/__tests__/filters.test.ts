import { describe, expect, it } from 'vitest';

import { DEFAULT_DECK_FILTERS, filterDeck } from '../filters';
import type { SRSItem } from '../../../types';

const sampleDeck: SRSItem[] = [
  {
    id: '1',
    word: 'Hund',
    translation: 'dog',
    nextReview: '2026-04-24T10:00:00.000Z',
    interval: 1,
    easeFactor: 2.5,
    repetitionCount: 3,
    status: 'review',
    partOfSpeech: 'noun',
    level: 'A1',
    theme: 'Family',
    isStarred: true,
  },
  {
    id: '2',
    word: 'laufen',
    translation: 'to run',
    nextReview: '2026-04-26T10:00:00.000Z',
    interval: 6,
    easeFactor: 2.5,
    repetitionCount: 2,
    status: 'learning',
    partOfSpeech: 'verb',
    level: 'A2',
    theme: 'Daily Conversation',
    isStarred: false,
  },
  {
    id: '3',
    word: 'Krankenhaus',
    translation: 'hospital',
    nextReview: '2026-04-23T10:00:00.000Z',
    interval: 22,
    easeFactor: 2.5,
    repetitionCount: 4,
    status: 'mastered',
    partOfSpeech: 'noun',
    level: 'B1',
    theme: 'In Hospital',
    isStarred: false,
  },
  {
    // Never-studied card whose nextReview (createdAt) is already in the past.
    // It must NOT count as "due" — it belongs to the New bucket.
    id: '4',
    word: 'Buch',
    translation: 'book',
    nextReview: '2026-04-20T10:00:00.000Z',
    interval: 1,
    easeFactor: 2.5,
    repetitionCount: 0,
    status: 'new',
    partOfSpeech: 'noun',
    level: 'A2',
    theme: 'Common Nouns',
    isStarred: false,
  },
];

describe('filterDeck', () => {
  it('returns due cards by default', () => {
    const result = filterDeck(sampleDeck, DEFAULT_DECK_FILTERS, new Date('2026-04-25T10:00:00.000Z'));
    expect(result.map((entry) => entry.id)).toEqual(['3', '1']);
  });

  it('combines starred, level, and due filters', () => {
    const result = filterDeck(
      sampleDeck,
      {
        ...DEFAULT_DECK_FILTERS,
        starredOnly: true,
        level: 'A1',
      },
      new Date('2026-04-25T10:00:00.000Z'),
    );

    expect(result.map((entry) => entry.id)).toEqual(['1']);
  });

  it('excludes never-studied (new) cards from due-only mode even when their date has passed', () => {
    const dueDefault = filterDeck(sampleDeck, DEFAULT_DECK_FILTERS, new Date('2026-04-25T10:00:00.000Z'));
    // Buch ('4') is new with a past nextReview — it is not "due", it is "new".
    expect(dueDefault.map((entry) => entry.id)).not.toContain('4');

    // …but it surfaces when the deck explicitly asks for new cards.
    const newDeck = filterDeck(
      sampleDeck,
      { ...DEFAULT_DECK_FILTERS, dueOnly: false, status: 'new' },
      new Date('2026-04-25T10:00:00.000Z'),
    );
    expect(newDeck.map((entry) => entry.id)).toEqual(['4']);
  });

  it('can target a specific theme and part of speech without due-only mode', () => {
    const result = filterDeck(
      sampleDeck,
      {
        ...DEFAULT_DECK_FILTERS,
        dueOnly: false,
        theme: 'Daily Conversation',
        partOfSpeech: 'verb',
      },
      new Date('2026-04-25T10:00:00.000Z'),
    );

    expect(result.map((entry) => entry.id)).toEqual(['2']);
  });
});

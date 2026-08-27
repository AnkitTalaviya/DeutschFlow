import { describe, it, expect } from 'vitest';
import { dedupeVocab, vocabKey } from '../dedupe';
import type { SRSItem } from '../../../types';

function card(over: Partial<SRSItem> & { word: string; translation: string }): SRSItem {
  return {
    id: over.word + (over.theme ?? '') + (over.id ?? ''),
    nextReview: '2026-01-01',
    interval: 1,
    easeFactor: 2.5,
    repetitionCount: 0,
    ...over,
  } as SRSItem;
}

describe('dedupeVocab', () => {
  it('collapses the same word carried by several decks', () => {
    const entries = dedupeVocab([
      card({ word: 'Termin', article: 'der', translation: 'appointment', theme: 'chapter-1' }),
      card({ word: 'Termin', article: 'der', translation: 'appointment', theme: 'letter-t' }),
      card({ word: 'Termin', article: 'der', translation: 'the appointment', theme: 'beim-amt' }),
    ]);
    expect(entries).toHaveLength(1);
    expect(entries[0].cards).toHaveLength(3);
  });

  it('keeps words that only look alike but differ in gender', () => {
    // der See = lake, die See = sea.
    const entries = dedupeVocab([
      card({ word: 'See', article: 'der', translation: 'lake' }),
      card({ word: 'See', article: 'die', translation: 'sea' }),
    ]);
    expect(entries).toHaveLength(2);
  });

  it('keeps two meanings of one word', () => {
    // Collapsing these would delete a meaning, not a duplicate.
    const entries = dedupeVocab([
      card({ word: 'Bank', article: 'die', translation: 'bench' }),
      card({ word: 'Bank', article: 'die', translation: 'bank' }),
    ]);
    expect(entries).toHaveLength(2);
  });

  it('ignores a leading article on the English gloss', () => {
    expect(
      vocabKey(card({ word: 'Tür', article: 'die', translation: 'the door' })),
    ).toBe(vocabKey(card({ word: 'Tür', article: 'die', translation: 'Door' })));
  });

  it('shows the card the learner has got furthest with', () => {
    const entries = dedupeVocab([
      card({ id: 'a', word: 'Haus', article: 'das', translation: 'house', repetitionCount: 1 }),
      card({ id: 'b', word: 'Haus', article: 'das', translation: 'house', repetitionCount: 9 }),
    ]);
    expect(entries[0].card.repetitionCount).toBe(9);
  });

  it('counts the word as starred when any of its cards is', () => {
    const entries = dedupeVocab([
      card({ id: 'a', word: 'Buch', article: 'das', translation: 'book', isStarred: false }),
      card({ id: 'b', word: 'Buch', article: 'das', translation: 'book', isStarred: true }),
    ]);
    expect(entries[0].starred).toBe(true);
  });

  it('leaves a deck with no repeats exactly as it was', () => {
    const items = [
      card({ word: 'Apfel', article: 'der', translation: 'apple' }),
      card({ word: 'Birne', article: 'die', translation: 'pear' }),
    ];
    expect(dedupeVocab(items).map((e) => e.card.word)).toEqual(['Apfel', 'Birne']);
  });
});

describe('dedupeVocab — which gloss is shown', () => {
  it('does not inherit a scrappy gloss from the most-studied card', () => {
    // The representative is chosen for progress; its wording should not decide
    // what the learner reads when the siblings say it better.
    const entries = dedupeVocab([
      card({ id: 'a', word: 'Termin', article: 'der', translation: 'the appointment', repetitionCount: 9 }),
      card({ id: 'b', word: 'Termin', article: 'der', translation: 'appointment', repetitionCount: 1 }),
      card({ id: 'c', word: 'Termin', article: 'der', translation: 'appointment', repetitionCount: 0 }),
    ]);
    expect(entries[0].card.repetitionCount).toBe(9);
    expect(entries[0].translation).toBe('appointment');
  });

  it('drops a redundant article even on a straight tie', () => {
    const entries = dedupeVocab([
      card({ id: 'a', word: 'Tür', article: 'die', translation: 'the door' }),
      card({ id: 'b', word: 'Tür', article: 'die', translation: 'door' }),
    ]);
    expect(entries[0].translation).toBe('door');
  });
});

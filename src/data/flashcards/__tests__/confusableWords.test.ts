import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * The Verwechslungsgefahr deck has one design rule that carries the whole idea:
 * a card holds BOTH members of the confusable pair. You never mix a word up with
 * the dictionary — you mix it up with exactly one other word, so splitting the
 * pair across two cards is what keeps it confusable. These tests hold that rule,
 * because a well-meaning later edit could easily "tidy" a pair into two cards.
 */

const DECK = join(process.cwd(), 'src/data/flashcards/topicwise/topic_verwechslungsgefahr.json');

interface Card {
  id: string;
  german: string;
  english: string;
  level?: string;
  tags?: string[];
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
}

const deck = JSON.parse(readFileSync(DECK, 'utf-8')) as {
  theme: string;
  flashcards: Card[];
  usageNotes?: string[];
};

describe('the Verwechslungsgefahr deck', () => {
  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === 'topic_verwechslungsgefahr.json');
    expect(entry).toBeTruthy();
    expect(entry!.theme).toBe(deck.theme);
    expect(entry!.count).toBe(deck.flashcards.length);
  });

  it('has unique ids and no repeated front', () => {
    const ids = deck.flashcards.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const fronts = deck.flashcards.map((c) => c.german);
    expect(new Set(fronts).size).toBe(fronts.length);
  });

  it('keeps both words of the pair on one card', () => {
    // The ↔ (or → for verb/noun and plural pairs) is the contrast itself.
    const singles = deck.flashcards.filter((c) => !/[↔→]/.test(c.german));
    expect(singles.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('shows each word of the pair in its own sentence', () => {
    // One example is not enough here: a pair card that only demonstrates one
    // half teaches the confusion rather than resolving it.
    for (const card of deck.flashcards) {
      expect(card.example1, card.id).toBeTruthy();
      expect(card.example2, card.id).toBeTruthy();
      expect(`${card.id}: distinct`).toBe(
        card.example1!.german === card.example2!.german ? `${card.id}: same` : `${card.id}: distinct`,
      );
      for (const ex of [card.example1!, card.example2!]) {
        expect(`${card.id}: ${ex.german.split(/\s+/).length >= 3}`).toBe(`${card.id}: true`);
        expect(`${card.id}: ${ex.english.length > 3}`).toBe(`${card.id}: true`);
      }
    }
  });

  it('explains the difference on the back, not just the words', () => {
    for (const card of deck.flashcards) {
      expect(`${card.id}: ${/[↔→]/.test(card.english) || card.english.length > 40}`)
        .toBe(`${card.id}: true`);
    }
  });

  it('covers every kind of confusion the deck claims to teach', () => {
    const tags = new Set(deck.flashcards.flatMap((c) => c.tags ?? []));
    for (const kind of [
      'umlaut', 'vowel-length', 'homophone', 'one-letter', 'verb-noun',
      'gender-meaning', 'verb-pair', 'capitalisation', 'plural-meaning',
      'same-spelling',
    ]) {
      expect(`${kind}: ${tags.has(kind)}`).toBe(`${kind}: true`);
    }
  });

  it('spans the levels it advertises', () => {
    const levels = new Set(deck.flashcards.map((c) => c.level ?? 'A2'));
    for (const l of ['A1', 'A2', 'B1', 'B2', 'C1']) {
      expect(`${l}: ${levels.has(l)}`).toBe(`${l}: true`);
    }
  });
});

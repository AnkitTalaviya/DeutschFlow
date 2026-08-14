import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { FLASHCARD_THEMES } from '../../themes';
import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * The Wortschatz-aufwerten deck has a shape no other deck has: the two example
 * slots are the SAME sentence said twice, once at the learner's current level
 * and once at the level they are aiming for. The level marker at the front of
 * each gloss is what makes the contrast readable, and the second sentence must
 * always be the higher of the two — a card whose "upgrade" is not actually an
 * upgrade teaches nothing.
 *
 * The markers live in the English gloss rather than in the German, on purpose:
 * the card's TTS button reads the German aloud, and "A2 colon" in the middle of
 * a spoken sentence is noise.
 */

const DECK = join(process.cwd(), 'src/data/flashcards/topicwise/topic_wortschatz_aufwerten.json');

interface Card {
  id: string;
  german: string;
  english: string;
  level?: string;
  tags?: string[];
  partOfSpeech?: string;
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
}

const deck = JSON.parse(readFileSync(DECK, 'utf-8')) as {
  theme: string;
  flashcards: Card[];
  usageNotes?: string[];
};

const RANK: Record<string, number> = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
const markerOf = (gloss: string) => gloss.slice(0, 2).toUpperCase();

describe('the Wortschatz-aufwerten deck', () => {
  it('is reachable from the theme dropdown', () => {
    expect(FLASHCARD_THEMES.map((t) => t.label)).toContain(deck.theme);
  });

  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === 'topic_wortschatz_aufwerten.json');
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

  it('shows the upgrade itself on the front', () => {
    const missing = deck.flashcards.filter((c) => !c.german.includes('→'));
    expect(missing.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('gives every card both halves of the before/after pair', () => {
    for (const card of deck.flashcards) {
      expect(card.example1, card.id).toBeTruthy();
      expect(card.example2, card.id).toBeTruthy();
      expect(`${card.id}: distinct`).toBe(
        card.example1!.german === card.example2!.german ? `${card.id}: same` : `${card.id}: distinct`,
      );
    }
  });

  it('labels each example with its CEFR level in the gloss', () => {
    const bad = deck.flashcards.filter((c) => {
      const a = markerOf(c.example1!.english);
      const b = markerOf(c.example2!.english);
      return !(a in RANK) || !(b in RANK);
    });
    expect(bad.map((c) => `${c.id}: ${c.example1!.english.slice(0, 12)}`)).toEqual([]);
  });

  it('always makes the second example the higher level', () => {
    // The whole promise of the deck. If the "after" is not above the "before",
    // the card is showing a synonym, not an upgrade.
    const notUp = deck.flashcards.filter(
      (c) => RANK[markerOf(c.example2!.english)] <= RANK[markerOf(c.example1!.english)],
    );
    expect(notUp.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('tags the card with the level it upgrades TO', () => {
    for (const card of deck.flashcards) {
      expect(`${card.id}: ${card.level}`).toBe(`${card.id}: ${markerOf(card.example2!.english)}`);
    }
  });

  it('covers more than verbs', () => {
    const kinds = new Set(deck.flashcards.map((c) => c.partOfSpeech));
    for (const kind of ['verb', 'adjective', 'noun', 'connector']) {
      expect(`${kind}: ${kinds.has(kind)}`).toBe(`${kind}: true`);
    }
  });

  it('warns that upgrading is not always right', () => {
    // Register is the part learners get wrong once they discover these words.
    const notes = (deck.usageNotes ?? []).join(' ').toLowerCase();
    expect(notes).toContain('register');
  });
});

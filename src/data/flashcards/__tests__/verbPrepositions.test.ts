import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * The Rektion deck exists because verb + preposition + case is one unit. Half a
 * unit is not usable: "warten auf" without the accusative still produces wrong
 * German. So the rule these tests hold is that every card teaching a specific
 * verb names its case, and that the deck really is grouped by preposition
 * rather than being an alphabetical verb list wearing a new title.
 */

const DECK = join(process.cwd(), 'src/data/flashcards/topicwise/topic_verb_praeposition.json');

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

/** Cards that teach one concrete pairing, as opposed to a group or a rule. */
const verbCards = deck.flashcards.filter((c) => c.partOfSpeech === 'verb');

describe('the Rektion deck', () => {
  it('is registered in the generated manifest', () => {
    const entry = TOPICWISE_MANIFEST.find((e) => e.file === 'topic_verb_praeposition.json');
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

  it('names the case on every card that teaches a specific verb', () => {
    // AKK/DAT on the front, or the case spelled out on the back. Without it the
    // learner has half a rule and will still build the wrong sentence.
    const names = (s: string) => /AKK|DAT/.test(s) || /(Akkusativ|Dativ|accusative|dative)/i.test(s);
    const caseless = verbCards.filter((c) => !names(c.german) && !names(c.english));
    expect(caseless.map((c) => `${c.id}: ${c.german}`)).toEqual([]);
  });

  it('shows each pairing in two real sentences', () => {
    for (const card of deck.flashcards) {
      expect(card.example1, card.id).toBeTruthy();
      expect(card.example2, card.id).toBeTruthy();
      for (const ex of [card.example1!, card.example2!]) {
        expect(`${card.id}: ${ex.german.split(/\s+/).length >= 3}`).toBe(`${card.id}: true`);
      }
    }
  });

  it('is grouped by preposition, with a group card for each major one', () => {
    const groups = deck.flashcards.filter((c) => c.partOfSpeech === 'group');
    expect(groups.length).toBeGreaterThanOrEqual(8);
    const tagged = new Set(groups.flatMap((c) => c.tags ?? []));
    for (const prep of ['auf', 'an', 'ueber', 'fuer', 'um', 'mit', 'von', 'vor', 'zu', 'nach', 'bei']) {
      expect(`${prep}: ${tagged.has(prep)}`).toBe(`${prep}: true`);
    }
  });

  it('covers both cases of the prepositions that take either', () => {
    // an is the pair that decides whether a learner has understood the system:
    // denken an + accusative against teilnehmen an + dative.
    const tags = deck.flashcards.map((c) => c.tags ?? []);
    const anAkk = tags.some((t) => t.includes('an') && t.includes('akkusativ'));
    const anDat = tags.some((t) => t.includes('an') && t.includes('dativ'));
    expect(`an+akk ${anAkk}, an+dat ${anDat}`).toBe('an+akk true, an+dat true');
  });

  it('teaches the wo(r)- / da(r)- system, not just the verb list', () => {
    const system = deck.flashcards.filter((c) => (c.tags ?? []).includes('wo-da'));
    expect(system.length).toBeGreaterThanOrEqual(3);
  });

  it('flags the pairs where one verb takes two prepositions', () => {
    const pairs = deck.flashcards.filter((c) => (c.tags ?? []).includes('pair'));
    expect(pairs.length).toBeGreaterThanOrEqual(8);
    for (const c of pairs) {
      expect(`${c.id}: ${/↔/.test(c.german)}`).toBe(`${c.id}: true`);
    }
  });
});

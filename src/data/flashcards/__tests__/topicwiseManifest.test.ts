import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { FLASHCARD_THEMES } from '../../themes';
import { TOPICWISE_MANIFEST } from '../topicwise/manifest.generated';

/**
 * manifest.generated.ts lets the app answer "which themes exist at level X?"
 * without downloading any card data, so the topic decks can load one-per-chunk
 * on demand. That only holds while the manifest matches the JSON on disk — and
 * a stale manifest fails silently: themes quietly vanish from the dropdown, or a
 * deck never loads. This test is the guard.
 *
 * If it fails: npx tsx scripts/content/build-deck-manifest.ts
 */
const DECK_DIR = join(process.cwd(), 'src/data/flashcards/topicwise');

interface RawDeck {
  theme?: string;
  topicTitle?: string;
  level?: string;
  flashcards?: Array<{ level?: string }>;
}

describe('topic-wise deck manifest', () => {
  const files = readdirSync(DECK_DIR).filter((f) => f.endsWith('.json')).sort();

  it('covers every deck file exactly once', () => {
    expect(TOPICWISE_MANIFEST.map((e) => e.file).sort()).toEqual(files);
  });

  it('records the right theme, levels and card count for each deck', () => {
    for (const entry of TOPICWISE_MANIFEST) {
      const deck = JSON.parse(readFileSync(join(DECK_DIR, entry.file), 'utf-8')) as RawDeck;
      const deckLevel = (deck.level ?? 'A2').toUpperCase();
      const cards = deck.flashcards ?? [];

      // Levels must include every per-card override — 20 of the 40 decks carry
      // them, and the chapter decks span all six levels.
      const expected = new Set<string>();
      for (const card of cards) expected.add((card.level ?? deckLevel).toUpperCase());
      if (expected.size === 0) expected.add(deckLevel);

      expect(entry.theme, entry.file).toBe(deck.theme || deck.topicTitle || entry.file.replace(/\.json$/, ''));
      expect(entry.levels, entry.file).toEqual([...expected].sort());
      expect(entry.count, entry.file).toBe(cards.length);
    }
  });

  it('has unique themes, so a theme maps to exactly one deck', () => {
    const themes = TOPICWISE_MANIFEST.map((e) => e.theme);
    expect(new Set(themes).size).toBe(themes.length);
  });

  it('gives every deck a matching FLASHCARD_THEMES label, so it is selectable', () => {
    // Step 3 of the "add a deck" recipe in topicwise/index.ts, and the one that
    // fails silently: without a label the deck builds, loads and tests fine —
    // it just never appears in the theme dropdown, so no user can ever open it.
    const labels = new Set(FLASHCARD_THEMES.map((t) => t.label));
    const orphans = TOPICWISE_MANIFEST.filter((e) => !labels.has(e.theme));
    expect(orphans.map((e) => `${e.file} → "${e.theme}"`)).toEqual([]);
  });
});

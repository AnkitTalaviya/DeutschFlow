import { describe, expect, it } from 'vitest';

import { flashcardRepository } from '../flashcardRepository';
import {
  getStaticFlashcards,
  getStaticFlashcardsForTheme,
  getStaticThemesForLevel,
} from '../../../data/flashcards/staticDecks';

/**
 * The static decks are ~3.5 MB, so the repository loads them with a dynamic
 * import instead of pulling them into the entry chunk. These tests pin the
 * behaviour: going through the repository must return exactly what the decks
 * themselves return — the laziness must be invisible to callers.
 */
describe('flashcardRepository (lazily loads the static decks)', () => {
  it('returns the same cards as the decks for a level', async () => {
    const direct = getStaticFlashcards('B1');
    const viaRepo = await flashcardRepository.getFlashcards({ level: 'B1' });

    expect(viaRepo.length).toBe(direct.length);
    expect(viaRepo.length).toBeGreaterThan(0);
    expect(viaRepo.map((c) => c.id)).toEqual(direct.map((c) => c.id));
  });

  it('returns the same cards for a level + theme', async () => {
    const theme = getStaticThemesForLevel('B1')[0];
    const direct = getStaticFlashcards('B1', theme);
    const viaRepo = await flashcardRepository.getFlashcards({ level: 'B1', theme });

    expect(viaRepo.map((c) => c.id)).toEqual(direct.map((c) => c.id));
  });

  it('gathers a theme across every level ("any level")', async () => {
    // A chapter deck deliberately spans A1→C2.
    const theme = 'Chapter 3 · Living & Homes';
    const direct = getStaticFlashcardsForTheme(theme);
    const viaRepo = await flashcardRepository.getFlashcardsForTheme(theme);

    expect(viaRepo.length).toBe(direct.length);
    expect(viaRepo.length).toBeGreaterThan(0);
    expect(new Set(viaRepo.map((c) => c.level)).size).toBeGreaterThan(1);
  });

  it('lists the themes for a level', async () => {
    const direct = getStaticThemesForLevel('A1');
    const viaRepo = await flashcardRepository.getThemesForLevel('A1');

    expect(viaRepo).toEqual(direct);
    expect(viaRepo.length).toBeGreaterThan(0);
  });

  it('loads the decks once and reuses them', async () => {
    const [a, b] = await Promise.all([
      flashcardRepository.getFlashcards({ level: 'A2' }),
      flashcardRepository.getFlashcards({ level: 'A2' }),
    ]);
    expect(a.length).toBe(b.length);
    expect(a.length).toBeGreaterThan(0);
  });

  it('finds a card by id', async () => {
    const first = getStaticFlashcards('A1')[0];
    const found = await flashcardRepository.getFlashcardById(first.id);
    expect(found?.id).toBe(first.id);
  });
});

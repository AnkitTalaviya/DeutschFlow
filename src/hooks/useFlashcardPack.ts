import { useEffect, useState } from 'react';

import type { CEFRLevel } from '../types';
import type { StaticFlashcard } from '../types/flashcards';
import { flashcardRepository } from '../lib/content/flashcardRepository';
import type { FlashcardQuery } from '../lib/content/contentTypes';

export interface UseFlashcardPackResult {
  cards: StaticFlashcard[];
  themes: string[];
  loading: boolean;
  error: string | null;
}

export function useFlashcardPack(level?: CEFRLevel, theme?: string): UseFlashcardPackResult {
  const [cards, setCards] = useState<StaticFlashcard[]>([]);
  const [themes, setThemes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const query: FlashcardQuery = { level, theme };

    Promise.all([
      flashcardRepository.getFlashcards(query),
      level ? flashcardRepository.getThemesForLevel(level) : Promise.resolve([]),
    ])
      .then(([fetchedCards, fetchedThemes]) => {
        if (!cancelled) {
          setCards(fetchedCards);
          setThemes(fetchedThemes);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load flashcards');
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [level, theme]);

  return { cards, themes, loading, error };
}

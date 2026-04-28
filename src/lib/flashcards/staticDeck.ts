import { StaticFlashcard } from '../../types/flashcards';
import { a1Flashcards } from '../../data/flashcards';
import { CEFRLevel, FlashcardPartOfSpeech, SRSItem } from '../../types';
import { buildNormalizedWord } from '../srs/defaults';

export function getStaticFlashcardsByLevel(level: CEFRLevel): StaticFlashcard[] {
  if (level === 'A1') return a1Flashcards;
  return []; // Placeholder for A2, B1 etc.
}

export function getStaticFlashcardsByTheme(level: CEFRLevel, theme: string): StaticFlashcard[] {
  const cards = getStaticFlashcardsByLevel(level);
  return cards.filter(card => card.theme === theme);
}

export function getAvailableStaticThemes(level: CEFRLevel): string[] {
  const cards = getStaticFlashcardsByLevel(level);
  const themes = new Set(cards.map(card => card.theme));
  return Array.from(themes).sort();
}

export function getAvailablePartsOfSpeech(level: CEFRLevel, theme?: string): FlashcardPartOfSpeech[] {
  let cards = getStaticFlashcardsByLevel(level);
  if (theme) {
    cards = cards.filter(c => c.theme === theme);
  }
  const pos = new Set(cards.map(card => card.partOfSpeech));
  return Array.from(pos).sort();
}

interface GetRandomStaticOptions {
  level: CEFRLevel;
  theme?: string;
  count: number;
  partOfSpeech?: FlashcardPartOfSpeech;
  excludeWords?: string[];
}

export function getRandomStaticFlashcards({ level, theme, count, partOfSpeech, excludeWords = [] }: GetRandomStaticOptions): StaticFlashcard[] {
  let cards = getStaticFlashcardsByLevel(level);
  
  if (theme) {
    cards = cards.filter(c => c.theme === theme);
  }
  if (partOfSpeech) {
    cards = cards.filter(c => c.partOfSpeech === partOfSpeech);
  }
  
  // Exclude already known words
  const normalizedExclude = excludeWords.map(w => buildNormalizedWord(w, ''));
  cards = cards.filter(c => !normalizedExclude.includes(buildNormalizedWord(c.word, c.article ?? '')));

  // Shuffle using Fisher-Yates
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
}

export function convertStaticToSRSItem(card: StaticFlashcard): Partial<SRSItem> {
  return {
    word: card.word,
    normalizedWord: buildNormalizedWord(card.word, card.article ?? ''),
    translation: card.translation,
    article: card.article || '',
    gender: card.gender || '',
    partOfSpeech: card.partOfSpeech,
    examples: card.examples,
    pronunciation: card.pronunciation || '',
    level: card.level,
    theme: card.theme,
    tags: card.tags || [],
    source: 'static',
    staticId: card.id,
    nextReview: new Date().toISOString(),
    interval: 0,
    easeFactor: 2.5,
    repetitionCount: 0,
    status: 'new',
    isStarred: false,
    mistakeCount: 0,
    correctCount: 0
  };
}

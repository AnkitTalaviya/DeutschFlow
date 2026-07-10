import type { StaticFlashcard } from '../../types/flashcards';
import type { SRSItem } from '../../types';
import { buildNormalizedWord } from '../srs/defaults';

export function convertContentFlashcardToSRSItem(card: StaticFlashcard): Partial<SRSItem> {
  return {
    word: card.word,
    normalizedWord: buildNormalizedWord(card.word, card.article ?? ''),
    translation: card.translation,
    article: card.article || '',
    gender: card.gender || '',
    plural: card.plural || '',
    forms: card.forms ?? null,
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
    correctCount: 0,
  };
}

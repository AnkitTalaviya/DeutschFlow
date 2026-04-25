import type { AIFlashcardEnrichmentResult, AIThemedVocabularyItem } from './types';
import type { CEFRLevel, FlashcardDraft, FlashcardPartOfSpeech } from '../../types';
import { FLASHCARD_THEME_LABELS } from '../../data/themes';
import {
  inferArticleFromWord,
  normalizeArticle,
  normalizeExamples,
  normalizeGender,
  normalizePartOfSpeech,
  normalizeWhitespace,
} from '../srs/defaults';
import type { WordLookupResult } from '../../services/language';

export const FLASHCARD_THEME_OPTIONS = FLASHCARD_THEME_LABELS as readonly string[];

export const FLASHCARD_CARD_COUNTS = [5, 10, 15, 20] as const;

function normalizePartOfSpeechWithFallback(value?: string | null): FlashcardPartOfSpeech {
  return normalizePartOfSpeech(value) ?? 'other';
}

export function mapAIFlashcardToDraft(
  value: AIFlashcardEnrichmentResult | AIThemedVocabularyItem,
  defaults?: {
    level?: CEFRLevel;
    theme?: string;
    source?: FlashcardDraft['source'];
    isStarred?: boolean;
  },
): FlashcardDraft {
  const article = normalizeArticle(value.article ?? inferArticleFromWord(value.word));

  return {
    word: normalizeWhitespace(value.word),
    translation: normalizeWhitespace(value.translation),
    article,
    gender: normalizeGender(value.gender, article),
    partOfSpeech: normalizePartOfSpeechWithFallback(value.partOfSpeech),
    pronunciation: normalizeWhitespace(value.pronunciation),
    example: normalizeExamples(value.examples)[0]?.de ?? '',
    examples: normalizeExamples(value.examples),
    level: value.level ?? defaults?.level,
    theme: normalizeWhitespace(value.theme) || defaults?.theme,
    tags: value.tags?.map((entry) => normalizeWhitespace(entry)).filter(Boolean),
    isStarred: defaults?.isStarred ?? false,
    source: defaults?.source ?? 'ai',
  };
}

export function mapLookupResultToDraft(
  value: WordLookupResult,
  defaults?: {
    level?: CEFRLevel;
    theme?: string;
    source?: FlashcardDraft['source'];
    isStarred?: boolean;
  },
): FlashcardDraft {
  const article = inferArticleFromWord(value.word);
  const partOfSpeech = normalizePartOfSpeech(value.partOfSpeech[0]) ?? (article ? 'noun' : 'other');
  const translations = value.translations.map((entry) => entry.text).filter(Boolean);

  return {
    word: normalizeWhitespace(value.word),
    translation: translations[0] ?? normalizeWhitespace(value.definitions[0]?.text),
    article,
    gender: normalizeGender('', article),
    partOfSpeech,
    pronunciation: '',
    examples: normalizeExamples(value.examples),
    example: normalizeExamples(value.examples)[0]?.de ?? '',
    level: defaults?.level,
    theme: defaults?.theme,
    tags: value.relatedWords.slice(0, 3).map((entry) => entry.text),
    isStarred: defaults?.isStarred ?? false,
    source: defaults?.source ?? 'dictionary',
  };
}

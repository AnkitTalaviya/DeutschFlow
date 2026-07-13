import type { CEFRLevel } from '../../types';
import type { GrammarTopicDefinition } from '../../data/grammarTopics';
import type { LearningChapter } from '../../data/learn/learningPathTypes';
import type { StaticFlashcard } from '../../types/flashcards';

export interface GrammarQuery {
  level?: CEFRLevel;
  ids?: string[];
}

export interface FlashcardQuery {
  level?: CEFRLevel;
  theme?: string;
  ids?: string[];
}

export interface LearningPathQuery {
  level?: CEFRLevel;
  chapterId?: string;
}

export interface IGrammarRepository {
  getTopics(query?: GrammarQuery): Promise<GrammarTopicDefinition[]>;
  getTopicById(id: string): Promise<GrammarTopicDefinition | null>;
  getTopicsForLevel(level: CEFRLevel): Promise<GrammarTopicDefinition[]>;
  isLevelLoaded(level: CEFRLevel): boolean;
}

export interface ILearningPathRepository {
  getChapters(query?: LearningPathQuery): Promise<LearningChapter[]>;
  getChapterById(id: string): Promise<LearningChapter | null>;
  getChaptersForLevel(level: CEFRLevel): Promise<LearningChapter[]>;
}

export interface IFlashcardRepository {
  getFlashcards(query?: FlashcardQuery): Promise<StaticFlashcard[]>;
  getFlashcardById(id: string): Promise<StaticFlashcard | null>;
  getThemesForLevel(level: CEFRLevel): Promise<string[]>;
  /** Every bundled card for a theme, across all CEFR levels ("any level"). */
  getFlashcardsForTheme(theme: string): Promise<StaticFlashcard[]>;
}

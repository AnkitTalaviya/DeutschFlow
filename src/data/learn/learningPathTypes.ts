import type { CEFRLevel } from '../../types';

export type UnitType =
  | 'vocabulary'
  | 'grammar'
  | 'reading'
  | 'listening'
  | 'speaking'
  | 'writing';

export type LearningActivityType =
  | 'grammar'
  | 'flashcards'
  | 'pronunciation'
  | 'story'
  | 'quiz'
  | 'listening'
  | 'writing'
  | 'speaking';

export type LearningActivityStatus = 'locked' | 'ready' | 'in_progress' | 'completed';

export interface LearningActivity {
  id: string;
  type: LearningActivityType;
  title: string;
  description: string;
  buttonLabel: string;
  estimatedMinutes: number;
  required: boolean;
  payload?: Record<string, unknown>;
}

export interface LearningUnit {
  id: string;
  level: CEFRLevel;
  type: UnitType;
  title: string;
  description: string;
  order: number;
  estimatedMinutes: number;
  contentRefs: {
    grammarTopicIds?: string[];
    vocabThemes?: string[];
    readingIds?: string[];
    listeningIds?: string[];
    speakingIds?: string[];
    writingIds?: string[];
  };
  requirements: {
    minQuizScore?: number;
    minWordsReviewed?: number;
    requiredUnits?: string[];
  };
  rewards?: {
    xp: number;
    badge?: string;
  };
}

export interface LearningChapter {
  id: string;
  level: CEFRLevel;
  order: number;
  title: string;
  subtitle: string;
  realLifeGoal: string;
  estimatedMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  unlockRequirement?: {
    previousChapterId?: string;
    minCompletionPercent?: number;
    minQuizScore?: number;
  };
  outcomes: string[];
  grammarTopicIds: string[];
  vocabThemes: string[];
  pronunciationFocus: string[];
  storyPrompt: {
    title: string;
    topic: string;
    level: string;
    fallbackStaticReadingId?: string;
  };
  listeningPrompt: {
    title: string;
    task: string;
    script?: string;
    translation?: string;
  };
  writingPrompt: {
    title: string;
    prompt: string;
    minWords: number;
  };
  activities: LearningActivity[];
  completionRules: {
    requiredActivityIds: string[];
    minQuizScore: number;
    minFlashcardsReviewed: number;
  };
}

export interface UnitProgress {
  unitId: string;
  completed: boolean;
  quizScore?: number;
  wordsReviewed: number;
  startedAt?: string;
  completedAt?: string;
}

export type ChapterProgressStatus = 'locked' | 'ready' | 'in_progress' | 'completed';

export interface LearningChapterProgress {
  id?: string;
  userId: string;
  level: CEFRLevel;
  chapterId: string;
  completedActivityIds: string[];
  quizBestScore: number;
  flashcardsReviewed: number;
  storyCompleted: boolean;
  pronunciationCompleted: boolean;
  writingCompleted: boolean;
  completionPercent: number;
  status: ChapterProgressStatus;
  startedAt?: string;
  completedAt?: string;
  lastAccessedAt?: string;
  createdAt: string;
}

export interface ResolvedLearningActivity extends LearningActivity {
  status: LearningActivityStatus;
  available: boolean;
  comingSoon?: boolean;
}

export interface ResolvedLearningChapter extends LearningChapter {
  availableGrammarTopicIds: string[];
  missingGrammarTopicIds: string[];
  activities: ResolvedLearningActivity[];
}


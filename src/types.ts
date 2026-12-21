import type { AIProviderProfileMetadata } from './lib/ai/types';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type DailyGoalMinutes = 5 | 10 | 20 | 30;

export type FlashcardArticle = 'der' | 'die' | 'das' | '';

export type FlashcardGender = 'masculine' | 'feminine' | 'neuter' | '';

export type FlashcardPartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'phrase'
  | 'preposition'
  | 'question'
  | 'number'
  | 'other';

// v2 primary rating — 4 levels
export type SRSRating = 'again' | 'hard' | 'good' | 'easy';

// Backward-compat union — old reviews stored 'know' / 'learn_again'
export type SRSReviewRating = SRSRating | 'know' | 'learn_again';

export type SRSStatus =
  | 'new'
  | 'learning'
  | 'review'
  | 'learn_again'
  | 'mastered'
  | 'suspended'
  | 'leech';

export type FlashcardSource = 'manual' | 'custom' | 'ai' | 'theme' | 'dictionary' | 'imported' | 'static';

export interface FlashcardExample {
  de: string;
  en?: string;
}

export interface SRSReviewHistoryEntry {
  reviewedAt: string;
  rating: SRSReviewRating;
  quality: number;
  intervalAfter: number;
  // v2 additions (optional for backward compat)
  stabilityAfter?: number;
  difficultyAfter?: number;
}

/** German verb conjugation forms shown on the card (from the DTZ word list). */
export interface FlashcardForms {
  present?: string;    // 3rd-person singular Präsens, e.g. "biegt ab"
  preterite?: string;  // Präteritum, e.g. "bog ab"
  perfect?: string;    // Perfekt incl. auxiliary, e.g. "ist abgebogen"
}

export interface FlashcardDraft {
  word: string;
  translation: string;
  article?: FlashcardArticle;
  gender?: FlashcardGender;
  partOfSpeech?: FlashcardPartOfSpeech;
  pronunciation?: string;
  plural?: string;
  forms?: FlashcardForms | null;
  example?: string;
  examples?: FlashcardExample[];
  level?: CEFRLevel;
  theme?: string;
  tags?: string[];
  notes?: string;
  isStarred?: boolean;
  source?: FlashcardSource;
  staticId?: string;
}

export interface UserProfile extends AIProviderProfileMetadata {
  id: string;
  email: string;
  username?: string;
  usernameLower?: string;
  searchableName?: string;
  usernameLocked?: boolean;
  onboardingCompleted?: boolean;
  inviteCode?: string;
  inviteLink?: string;
  displayName: string;
  photoURL: string;
  level: CEFRLevel;
  xp: number;
  streak: number;
  followersCount?: number;
  followingCount?: number;
  createdAt?: string;
  lastActive: string;
  lastStudyDate: string;
  badges: string[];
  dailyGoalMinutes?: DailyGoalMinutes;
  following: string[];
  followers: string[];
  todayWords: { word: string; translation: string }[];
  completedGrammarTopics?: string[];
  showOnLeaderboard?: boolean;
  tosAcceptedAt?: string | null;
  tosVersion?: string | null;
}

export interface SRSItem {
  id: string;
  word: string;
  normalizedWord?: string;
  translation: string;
  article?: FlashcardArticle;
  gender?: FlashcardGender;
  partOfSpeech?: FlashcardPartOfSpeech;
  plural?: string;
  forms?: FlashcardForms | null;
  example?: string;
  examples?: FlashcardExample[];
  pronunciation?: string;
  level?: CEFRLevel;
  theme?: string;
  tags?: string[];
  notes?: string;
  // Scheduling (v1 fields — kept for compat)
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  status?: SRSStatus;
  mistakeCount?: number;
  correctCount?: number;
  reviewHistory?: SRSReviewHistoryEntry[];
  lastReviewedAt?: string;
  // v2 additions (all optional — migrate on first review)
  dueDate?: string;
  intervalDays?: number;
  lapseCount?: number;
  stability?: number;
  difficulty?: number;
  suspended?: boolean;
  buriedUntil?: string;
  leech?: boolean;
  rootKey?: string;
  relatedGroupId?: string;
  lastSeenAt?: string;
  // Metadata
  isStarred?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  source?: FlashcardSource;
  staticId?: string;
}

export interface Story {
  id: string;
  title: string;
  content: string;
  translation?: string;
  level: string;
  topic: string;
  vocabIntroduced: string[];
}

export type AppView =
  | 'dashboard'
  | 'learn'
  | 'learn-path'
  | 'grammar-browser'
  | 'grammar-topic'
  | 'grammar-quiz'
  | 'quizzes'
  | 'training'
  | 'tutor'
  | 'srs'
  | 'sprechen'
  | 'profile'
  | 'billing'
  | 'credits'
  | 'qr-scanner'
  | 'story'
  | 'quiz'
  | 'dictionary'
  | 'search'
  | 'exam-plan'
  | 'starred'
  | 'phrasebook'
  | 'daily-tips'
  | 'games'
  | 'payment-result'
  | 'privacy-policy'
  | 'terms-of-service';

export const TIP_CATEGORIES = [
  'grammar',
  'vocabulary',
  'idioms',
  'pronunciation',
  'sentence-patterns',
  'daily-expressions',
  'common-mistakes',
  'cultural-context',
  'memory-tricks',
  'word-differences',
  'speaking',
  'listening',
  'writing',
] as const;

export type TipCategory = (typeof TIP_CATEGORIES)[number];

export const TIP_CATEGORY_META: Record<TipCategory, { label: string; emoji: string; color: string }> = {
  grammar:             { label: 'Grammar',            emoji: '📝', color: 'indigo' },
  vocabulary:          { label: 'Vocabulary',          emoji: '📚', color: 'violet' },
  idioms:              { label: 'Idioms',              emoji: '💬', color: 'amber' },
  pronunciation:       { label: 'Pronunciation',       emoji: '🗣️', color: 'rose' },
  'sentence-patterns': { label: 'Sentence Patterns',  emoji: '🔤', color: 'sky' },
  'daily-expressions': { label: 'Daily Expressions',  emoji: '☀️', color: 'orange' },
  'common-mistakes':   { label: 'Common Mistakes',    emoji: '⚠️', color: 'red' },
  'cultural-context':  { label: 'Cultural Context',   emoji: '🇩🇪', color: 'emerald' },
  'memory-tricks':     { label: 'Memory Tricks',      emoji: '🧠', color: 'purple' },
  'word-differences':  { label: 'Word Differences',   emoji: '🔀', color: 'teal' },
  speaking:            { label: 'Speaking',            emoji: '🎙️', color: 'pink' },
  listening:           { label: 'Listening',           emoji: '👂', color: 'cyan' },
  writing:             { label: 'Writing',             emoji: '✍️', color: 'lime' },
};

export interface TipExample {
  german: string;
  english: string;
  note?: string;
}

export interface DailyTip {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  level: CEFRLevel;
  category: TipCategory;
  title: string;
  tip: string;
  examples: TipExample[];
  memoryTrick?: string;
  proTip?: string;
  helpful?: boolean | null;
  saved: boolean;
  createdAt: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

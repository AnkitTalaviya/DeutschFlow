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

export interface FlashcardDraft {
  word: string;
  translation: string;
  article?: FlashcardArticle;
  gender?: FlashcardGender;
  partOfSpeech?: FlashcardPartOfSpeech;
  pronunciation?: string;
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
  university?: string;
  city?: string;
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
  showFollowersList?: boolean;
  showFollowingList?: boolean;
  showStatsPublicly?: boolean;
  allowEmailSearch?: boolean;
  allowFriendsToSeeVocab: boolean;
  following: string[];
  followers: string[];
  todayWords: { word: string; translation: string }[];
}

export interface SRSItem {
  id: string;
  word: string;
  normalizedWord?: string;
  translation: string;
  article?: FlashcardArticle;
  gender?: FlashcardGender;
  partOfSpeech?: FlashcardPartOfSpeech;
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
  | 'grammar-topic'
  | 'grammar-quiz'
  | 'srs'
  | 'profile'
  | 'find-friends'
  | 'qr-scanner'
  | 'story'
  | 'quiz'
  | 'dictionary'
  | 'starred'
  | 'phrasebook';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

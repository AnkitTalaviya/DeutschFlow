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

export type SRSStatus = 'new' | 'learning' | 'learn_again' | 'mastered';

export type FlashcardSource = 'manual' | 'custom' | 'ai' | 'theme' | 'dictionary' | 'imported' | 'static';

export interface FlashcardExample {
  de: string;
  en?: string;
}

export interface SRSReviewHistoryEntry {
  reviewedAt: string;
  rating: 'know' | 'learn_again';
  quality: number;
  intervalAfter: number;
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
  displayName: string;
  photoURL: string;
  level: CEFRLevel;
  xp: number;
  streak: number;
  followersCount?: number;
  followingCount?: number;
  lastActive: string;
  lastStudyDate: string; // YYYY-MM-DD, for streak/todayWords reset
  badges: string[];
  dailyGoalMinutes?: DailyGoalMinutes;
  showFollowersList?: boolean;
  showFollowingList?: boolean;
  showStatsPublicly?: boolean;
  allowEmailSearch?: boolean;
  allowFriendsToSeeVocab: boolean;
  following: string[];  // UIDs this user follows
  followers: string[];  // UIDs following this user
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
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  status?: SRSStatus;
  mistakeCount?: number;
  correctCount?: number;
  reviewHistory?: SRSReviewHistoryEntry[];
  lastReviewedAt?: string;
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
  | 'srs'
  | 'profile'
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

import type { AIProviderProfileMetadata } from './lib/ai/types';

export interface UserProfile extends AIProviderProfileMetadata {
  id: string;
  email: string;
  displayName: string;
  photoURL: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  xp: number;
  streak: number;
  lastActive: string;
  lastStudyDate: string; // YYYY-MM-DD, for streak/todayWords reset
  badges: string[];
  allowFriendsToSeeVocab: boolean;
  following: string[];  // UIDs this user follows
  followers: string[];  // UIDs following this user
  todayWords: { word: string; translation: string }[];
}

export interface SRSItem {
  id: string;
  word: string;
  translation: string;
  example?: string;
  pronunciation?: string;
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  isStarred?: boolean;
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

export type AppView = 'dashboard' | 'learn' | 'srs' | 'social' | 'profile' | 'story' | 'quiz' | 'dictionary' | 'starred';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

import type { CEFRLevel } from '../../types';

export const LEARN_QUIZ_INTENT_KEY = 'deutschflow:learn:quizIntent';
export const LEARN_RETURN_CHAPTER_KEY = 'deutschflow:learn:returnChapterId';
export const LEARN_DECK_INTENT_KEY = 'deutschflow:srs:learnDeck';
export const LEARN_PRONUNCIATION_INTENT_KEY = 'deutschflow:pronunciation:learnFocus';
export const LEARN_STORY_INTENT_KEY = 'deutschflow:story:learnPrompt';
export const FRIEND_WORDS_INTENT_KEY = 'deutschflow:srs:friendWords';

export interface LearnQuizIntent {
  chapterId: string;
  activityId: string;
  topicId: string;
  minQuizScore: number;
}

export interface LearnDeckIntent {
  chapterId?: string;
  chapterTitle?: string;
  level?: CEFRLevel;
  themes?: string[];
}

export interface FriendWordsIntent {
  friendName: string;
  words: Array<{ word: string; translation: string }>;
}

export const DATABASE_ID = 'deutschflow';

/** Appwrite collection IDs — must match what you create in the Appwrite console */
export const COLLECTIONS = {
  users: 'users',
  srsItems: 'srs_items',
  studySessions: 'study_sessions',
  grammarProgress: 'grammar_progress',
  grammarQuizAttempts: 'grammar_quiz_attempts',
  phrasebookStars: 'phrasebook_stars',
  notifications: 'notifications',
  userFollowing: 'user_following',
  userFollowers: 'user_followers',
  usernameClaims: 'username_claims',
  savedStories: 'saved_stories',
  dailyVocab: 'daily_vocab',
  learningChapterProgress: 'learning_chapter_progress',
  learningLevels: 'learning_levels',
  learningChapters: 'learning_chapters',
  learningActivities: 'learning_activities',
  grammarTopics: 'grammar_topics',
  grammarQuizzes: 'grammar_quizzes',
  vocabFlashcards: 'vocab_flashcards',
  storyReadings: 'story_readings',
  pronunciationPhrases: 'pronunciation_phrases',
  listeningExercises: 'listening_exercises',
  writingPrompts: 'writing_prompts',
  phrasebookItems: 'phrasebook_items',
  achievements: 'achievements',
  subscriptions: 'subscriptions',
  aiUsage: 'ai_usage',
  credits: 'credits',
  transactions: 'transactions',
  /** Remote version config — document ID: mobile_version_config */
  appConfig: 'app_config',
  dailyTips: 'daily_tips',
  // Game challenges — create in Appwrite console with fields:
  // challengerId (string), challengerName (string), challengerPhotoURL (string),
  // challengeeId (string, indexed), gameType (string), difficulty (string),
  // seed (integer), challengerScore (integer), challengeeScore (integer, optional),
  // status (string: 'pending'|'completed'), createdAt (string)
  gameChallenges: 'game_challenges',
} as const;

export type CollectionId = (typeof COLLECTIONS)[keyof typeof COLLECTIONS];

/** Appwrite realtime channel for a collection */
export function collectionChannel(collectionId: string) {
  return `databases.${DATABASE_ID}.collections.${collectionId}.documents`;
}

/** Appwrite realtime channel for a single document */
export function documentChannel(collectionId: string, documentId: string) {
  return `databases.${DATABASE_ID}.collections.${collectionId}.documents.${documentId}`;
}

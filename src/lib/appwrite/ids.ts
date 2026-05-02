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

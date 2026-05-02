import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../../lib/appwrite';
import { stringifyJson } from '../../lib/appwrite/json';
import type { QuizResult } from './quizScoring';

export async function saveQuizAttempt(uid: string, result: QuizResult): Promise<void> {
  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.grammarQuizAttempts,
    documentId: ID.unique(),
    data: {
      userId: uid,
      topicId: result.topicId,
      level: result.level,
      score: result.score,
      totalQuestions: result.totalQuestions,
      correctCount: result.correctCount,
      wrongCount: result.wrongCount,
      skippedCount: result.skippedCount,
      answers: stringifyJson(result.answers),
      startedAt: result.startedAt,
      completedAt: result.completedAt,
      durationSeconds: result.durationSeconds,
      rating: result.rating,
    },
    permissions: [
      Permission.read(Role.user(uid)),
      Permission.update(Role.user(uid)),
      Permission.delete(Role.user(uid)),
    ],
  });
}

export async function updateTopicQuizProgress(
  uid: string,
  topicId: string,
  result: QuizResult,
  currentBestScore: number | null,
  currentAttemptsCount: number,
): Promise<void> {
  const newBest = Math.max(result.score, currentBestScore ?? 0);
  const now = new Date().toISOString();

  const data = {
    userId: uid,
    topicId,
    lastScore: result.score,
    quizBestScore: newBest,
    quizAttemptsCount: currentAttemptsCount + 1,
    lastQuizScore: result.score,
    lastQuizAt: now,
    completedQuiz: newBest >= 80,
    updatedAt: now,
  };

  // Find existing progress document for this user + topic
  const existing = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.grammarProgress,
    queries: [Query.equal('userId', uid), Query.equal('topicId', topicId), Query.limit(1)],
  });

  if (existing.documents.length > 0) {
    await databases.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.grammarProgress,
      documentId: existing.documents[0].$id,
      data,
    });
  } else {
    await databases.createDocument({
      databaseId: DATABASE_ID,
      collectionId: COLLECTIONS.grammarProgress,
      documentId: ID.unique(),
      data,
      permissions: [
        Permission.read(Role.user(uid)),
        Permission.update(Role.user(uid)),
        Permission.delete(Role.user(uid)),
      ],
    });
  }
}

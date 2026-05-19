import { grammarApi } from '../../lib/api/index';
import type { QuizResult } from './quizScoring';

export async function saveQuizAttempt(_uid: string, result: QuizResult): Promise<void> {
  await grammarApi.recordAttempt({
    topicId:         result.topicId,
    level:           result.level,
    score:           result.score,
    totalQuestions:  result.totalQuestions,
    correctCount:    result.correctCount,
    wrongCount:      result.wrongCount,
    skippedCount:    result.skippedCount,
    answers:         result.answers,
    startedAt:       result.startedAt,
    completedAt:     result.completedAt,
    durationSeconds: result.durationSeconds,
    rating:          result.rating,
  });
}

export async function updateTopicQuizProgress(
  _uid: string,
  topicId: string,
  result: QuizResult,
  _currentBestScore: number | null,
  _currentAttemptsCount: number,
): Promise<void> {
  await grammarApi.updateProgress({
    topicId,
    lastScore:     result.score,
    completed:     result.score >= 80,
    completionPercent: result.score,
  });
}

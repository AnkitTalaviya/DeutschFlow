// Best-score persistence for the Quizzes section. Local-only (localStorage) —
// additive, no backend schema change. Keyed by quiz id + difficulty bucket.

import type { QuizDifficulty } from '../../data/quizzes/types';

const KEY_PREFIX = 'df:quiz-best';

/** 'mixed' is stored when a run draws from all difficulties. */
export type QuizRunBucket = QuizDifficulty | 'mixed';

function key(quizId: string, bucket: QuizRunBucket): string {
  return `${KEY_PREFIX}:${quizId}:${bucket}`;
}

export function getBestScore(quizId: string, bucket: QuizRunBucket): number | null {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(key(quizId, bucket));
  if (raw === null) return null;
  const value = Number.parseInt(raw, 10);
  return Number.isFinite(value) ? value : null;
}

/** Stores `score` only if it beats the existing best. Returns the new best. */
export function recordBestScore(quizId: string, bucket: QuizRunBucket, score: number): number {
  const prev = getBestScore(quizId, bucket) ?? 0;
  const best = Math.max(prev, Math.round(score));
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(key(quizId, bucket), String(best));
  }
  return best;
}

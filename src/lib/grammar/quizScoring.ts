import type { GrammarQuizQuestionDefinition } from '../../data/grammarTopics';

export type QuizRating = 'excellent' | 'good' | 'needs_practice';

export interface QuizAnswerRecord {
  questionId: string;
  type: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  skipped: boolean;
  explanation: string;
  prompt: string;
}

export interface QuizResult {
  topicId: string;
  level: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  answers: QuizAnswerRecord[];
  startedAt: number;
  completedAt: number;
  durationSeconds: number;
  rating: QuizRating;
}

export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .toLocaleLowerCase('de-DE')
    .replace(/[.,!?;:]+$/, '');
}

export function checkAnswer(
  question: GrammarQuizQuestionDefinition,
  userAnswer: string,
): boolean {
  const normalized = normalizeAnswer(userAnswer);
  if (Array.isArray(question.correctAnswer)) {
    return normalized === normalizeAnswer(question.correctAnswer.join(' '));
  }
  return normalized === normalizeAnswer(question.correctAnswer);
}

export function getCorrectAnswerDisplay(question: GrammarQuizQuestionDefinition): string {
  if (Array.isArray(question.correctAnswer)) {
    return question.correctAnswer.join(' ');
  }
  return question.correctAnswer;
}

export function getRating(scorePercent: number): QuizRating {
  if (scorePercent >= 85) return 'excellent';
  if (scorePercent >= 65) return 'good';
  return 'needs_practice';
}

export const RATING_LABELS: Record<QuizRating, string> = {
  excellent: 'Excellent',
  good: 'Good',
  needs_practice: 'Needs Practice',
};

export const RATING_COLORS: Record<QuizRating, string> = {
  excellent: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300',
  good: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-300',
  needs_practice: 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-300',
};

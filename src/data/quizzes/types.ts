// ─── Standalone Quiz section ─────────────────────────────────────────────────
//
// A self-contained "Quizzes" feature: topic-based practice quizzes (grammar,
// vocabulary, …) that are NOT tied to the grammar-browser lessons. Each quiz
// carries a bank of questions tagged by difficulty; a run samples & shuffles a
// subset so retakes stay fresh. Questions reuse the existing quiz engine
// (useGrammarQuiz + quizScoring), so the answer shape matches
// GrammarQuizQuestionDefinition, with two additions: a `difficulty` tag and the
// `true_false` question type.

import type { GrammarQuizType } from '../grammarTopics';

export type QuizDifficulty = 'easy' | 'medium' | 'hard';
export type QuizCategory = 'grammar' | 'vocabulary' | 'verbs' | 'other';

export interface QuizQuestion {
  id: string;
  /** Shares the grammar engine's types plus `true_false`. */
  type: GrammarQuizType;
  difficulty: QuizDifficulty;
  prompt: string;
  options?: string[];
  tokens?: string[];
  correctAnswer: string | string[];
  explanation: string;
}

export interface QuizDefinition {
  id: string;
  title: string;
  subtitle?: string;
  category: QuizCategory;
  /** Emoji shown on the quiz card. */
  icon: string;
  /** CEFR levels this quiz spans (display only). */
  levels: string[];
  description: string;
  questions: QuizQuestion[];
}

export const DIFFICULTY_ORDER: QuizDifficulty[] = ['easy', 'medium', 'hard'];

export const DIFFICULTY_LABELS: Record<QuizDifficulty, string> = {
  easy: 'Leicht',
  medium: 'Mittel',
  hard: 'Schwer',
};

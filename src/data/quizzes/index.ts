// ─── Quiz registry ───────────────────────────────────────────────────────────
//
// TO ADD A NEW QUIZ:
//   1. Drop a `<quiz>.json` file in this folder (shape = QuizDefinition).
//   2. Import it below and add it to the QUIZZES array.
// The Quizzes section (src/components/quizzes) picks it up automatically.

import type { QuizDefinition, QuizDifficulty, QuizQuestion } from './types';
import modalVerbs from './modal_verbs.json';
import chapter1Grammar from './chapter_1_grammar.json';
import chapter2Grammar from './chapter_2_grammar.json';
import chapter3Grammar from './chapter_3_grammar.json';
import chapter4Grammar from './chapter_4_grammar.json';
import chapter5Grammar from './chapter_5_grammar.json';
import chapter6Grammar from './chapter_6_grammar.json';
import chapter7Grammar from './chapter_7_grammar.json';
import chapter8Grammar from './chapter_8_grammar.json';

export const QUIZZES: QuizDefinition[] = [
  modalVerbs as unknown as QuizDefinition,
  chapter1Grammar as unknown as QuizDefinition,
  chapter2Grammar as unknown as QuizDefinition,
  chapter3Grammar as unknown as QuizDefinition,
  chapter4Grammar as unknown as QuizDefinition,
  chapter5Grammar as unknown as QuizDefinition,
  chapter6Grammar as unknown as QuizDefinition,
  chapter7Grammar as unknown as QuizDefinition,
  chapter8Grammar as unknown as QuizDefinition,
];

export function getQuizById(id: string): QuizDefinition | undefined {
  return QUIZZES.find((quiz) => quiz.id === id);
}

/** Questions of a given difficulty, or all when `difficulty` is null (Mixed). */
export function questionsForDifficulty(
  quiz: QuizDefinition,
  difficulty: QuizDifficulty | null,
): QuizQuestion[] {
  if (!difficulty) return quiz.questions;
  return quiz.questions.filter((q) => q.difficulty === difficulty);
}

/** Count of questions per difficulty (for the library cards). */
export function difficultyCounts(quiz: QuizDefinition): Record<QuizDifficulty, number> {
  return quiz.questions.reduce(
    (acc, q) => {
      acc[q.difficulty] += 1;
      return acc;
    },
    { easy: 0, medium: 0, hard: 0 } as Record<QuizDifficulty, number>,
  );
}

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * Build one quiz run: by default include ALL questions of the chosen difficulty
 * (or every question when Mixed), shuffle their order, and shuffle the answer
 * options / tokens within each question so retakes stay fresh. `true_false`
 * options keep their fixed order (Richtig, Falsch). Pass `limit` only if you
 * deliberately want a shorter sampled run.
 */
export function buildQuizRun(
  quiz: QuizDefinition,
  difficulty: QuizDifficulty | null,
  limit?: number,
): QuizQuestion[] {
  const pool = questionsForDifficulty(quiz, difficulty);
  const count = typeof limit === 'number' ? Math.min(limit, pool.length) : pool.length;
  return shuffle(pool)
    .slice(0, count)
    .map((q) => {
      if (q.type === 'multiple_choice' && q.options) {
        return { ...q, options: shuffle(q.options) };
      }
      if (q.type === 'sentence_order' && q.tokens) {
        return { ...q, tokens: shuffle(q.tokens) };
      }
      return q;
    });
}

export type { QuizDefinition, QuizDifficulty, QuizQuestion } from './types';

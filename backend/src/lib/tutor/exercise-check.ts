/**
 * A second opinion on every exercise, before the learner sees it.
 *
 * The mistake a tutor must not make is marking a right answer wrong. Models make it easily:
 * "Ich helfe ___ Kollegen" with both "dem" and "den" on offer has two right answers, one
 * for each number. Asking the author to be careful does not fix that, because the author
 * knows which answer it meant. So a separate call solves the exercise without being told
 * which answer is meant, and the learner only ever sees one with a single solution.
 */

import type { BaseChatModel } from '@langchain/core/language_models/chat_models';

import type { StoredExercise } from './types.js';

const PROMPT = `You check German exercises before a learner sees them. You are not told which option is meant to be right.

For EACH option, write one line: its number, the complete sentence with that option in the gap, then OK or WRONG.
OK means a careful native speaker would accept that sentence and it satisfies every hint in the task. Consider every reading: a noun may be singular or plural, "sie" may be she or they, the tense may be free. If the task gives no context that rules a reading out, that reading counts.
Finish with one line: "CORRECT: " and the numbers of all OK options, separated by commas.`;

/** Reads the verdict line. Null when there is none, which is different from "no option fits". */
export function parseVerdict(answer: string, optionCount: number): number[] | null {
  const verdict = /CORRECT:[ \t]*(.*)/.exec(answer);
  if (!verdict) return null;
  const numbers = (verdict[1]!.match(/\d+/g) ?? []).map(Number);
  return [...new Set(numbers)].filter((n) => n >= 1 && n <= optionCount).map((n) => n - 1);
}

/** Indexes of the options that fit, or null when the check itself did not work. */
export type ExerciseSolver = (question: string, options: string[]) => Promise<number[] | null>;

export function createSolver(
  model: BaseChatModel,
  onAnswer: (message: Awaited<ReturnType<BaseChatModel['invoke']>>) => void,
  signal?: AbortSignal,
): ExerciseSolver {
  return async (question, options) => {
    try {
      const answer = await model.invoke(
        [
          ['system', PROMPT],
          ['human', `TASK: ${question}\n${options.map((o, i) => `${i + 1}. ${o}`).join('\n')}`],
        ],
        // Without the tag, LangGraph streams this call into the learner's answer.
        { tags: ['langsmith:nostream'], signal },
      );
      onAnswer(answer);
      return parseVerdict(answer.text, options.length);
    } catch {
      return null;
    }
  };
}

/**
 * Applies the verdict. A wrong option that turned out to be right as well is dropped,
 * which leaves a sound exercise without asking the model to write another. What cannot be
 * repaired is an answer key the check disagrees with; that comes back as a problem,
 * phrased for the model that has to fix it.
 */
export function settleExercise(exercise: StoredExercise, fitting: number[]): StoredExercise | { problem: string } {
  const { options, correctIndex } = exercise;
  const answer = options[correctIndex]!;

  if (fitting.length === 0) return { problem: 'An independent check found that none of the options is correct.' };
  if (!fitting.includes(correctIndex)) {
    const others = fitting.map((i) => `"${options[i]}"`).join(' or ');
    return { problem: `An independent check found that ${others} is correct, not "${answer}".` };
  }

  const kept = options.filter((_, i) => i === correctIndex || !fitting.includes(i));
  if (kept.length < 2) return { problem: 'An independent check found every option correct. Use answers that are clearly wrong.' };
  return { ...exercise, options: kept, correctIndex: kept.indexOf(answer) };
}

/**
 * Satzlücke — which word does this sentence need?
 *
 * Every other vocabulary game in the hub asks a word in isolation: what is the
 * German for "regular customer". That is recall, and recall is the easy half.
 * The half that decides whether someone can actually read a B2 text is knowing
 * which word belongs in a sentence that is already running — and the three
 * B2.1 chapters happen to ship 826 hand-written sentences to ask it with.
 *
 * The four options are always the same word class from the same chapter. That
 * constraint is the exercise, not a detail: with a noun against three verbs the
 * gap's shape answers the question and the sentence is never read.
 */
import { useMemo } from 'react';
import { buildSatzlueckeRound } from '../../lib/games/kapitelRounds';
import type { KapitelScope } from '../../lib/games/kapitelRounds';
import { ChoiceGame } from './ChoiceGame';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface SatzlueckeProps {
  seed: number;
  questionCount: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Practice settings — see ChoiceGame. */
  timer?: boolean;
  endless?: boolean;
  /** Which chapter to draw from; travels in the challenge link. */
  kapitel?: KapitelScope;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number, correctAnswers?: number) => void;
  /** Score so far, so a live opponent can watch it climb. */
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

export function Satzluecke({
  seed,
  questionCount,
  mode,
  difficulty,
  timer,
  endless,
  kapitel = 'all',
  opponentName,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: SatzlueckeProps) {
  // Built from the seed and the scope alone, so a challenger and their friend
  // read the same sentences with the same wrong answers under them.
  const questions = useMemo(
    () =>
      buildSatzlueckeRound(questionCount, seed, difficulty, kapitel).map((q) => ({
        prompt: q.gapped,
        hint: q.gloss,
        options: q.options,
        answer: q.answer,
      })),
    [questionCount, seed, difficulty, kapitel],
  );

  return (
    <ChoiceGame
      questions={questions}
      mode={mode}
      difficulty={difficulty}
      timer={timer}
      endless={endless}
      // Longer than the single-word games: a sentence has to be read before the
      // question even starts, and rushing that turns it back into a guess.
      secondsPerQuestion={15}
      opponentName={opponentName}
      opponentScore={opponentScore}
      onComplete={onComplete}
      onProgress={onProgress}
      onBack={onBack}
    />
  );
}

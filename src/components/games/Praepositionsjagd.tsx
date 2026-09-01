/**
 * Präpositionsjagd — which preposition does this verb take?
 *
 * The one part of German that cannot be reasoned out. warten auf is not "wait
 * on", denken an is not "think at", and sich freuen auf is not "be happy on":
 * the preposition in a verb pair has nothing to do with its ordinary meaning,
 * so it has to be learned as one unit with the verb and the case. A learner who
 * translates from English gets it wrong every time, confidently.
 *
 * Which makes it exactly the thing a timed round is for. The sentence is real,
 * the verb is named so the question is about the pair rather than a guess, and
 * the case appears after answering — because knowing the preposition and not
 * the case is knowing half of it.
 */
import { useMemo } from 'react';
import { buildPraepositionRound } from '../../lib/games/rektionRounds';
import { ChoiceGame } from './ChoiceGame';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface PraepositionsjagdProps {
  seed: number;
  questionCount: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Practice settings — see ChoiceGame. */
  timer?: boolean;
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number, correctAnswers?: number) => void;
  /** Score so far, so a live opponent can watch it climb. */
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

export function Praepositionsjagd({
  seed,
  questionCount,
  mode,
  difficulty,
  timer,
  endless,
  opponentName,
  opponentScore,
  onComplete,
  onProgress,
  onBack,
}: PraepositionsjagdProps) {
  // Built from the seed alone, so a challenger and their friend answer the same
  // sentences with the same wrong prepositions under them.
  const questions = useMemo(
    () =>
      buildPraepositionRound(questionCount, seed, difficulty).map((q) => ({
        prompt: q.gapped,
        // The verb, because the question is "what does this verb take", not
        // "what sounds right here". The gloss stops it being a vocabulary test
        // as well — and it is a fair trap: "to wait for" tempts für, which is
        // exactly the mistake the pair exists to break.
        //
        // A few pairs have no gloss: the deck's wording for them names the
        // preposition outright, so the generator withholds it rather than
        // print the answer above the options. Those show the verb alone.
        hint: q.english ? `${q.verb} — ${q.english}` : q.verb,
        options: q.options,
        answer: q.answer,
        note: q.note,
      })),
    [questionCount, seed, difficulty],
  );

  return (
    <ChoiceGame
      questions={questions}
      mode={mode}
      difficulty={difficulty}
      timer={timer}
      endless={endless}
      // A sentence has to be read before the question starts, as in Satzlücke.
      secondsPerQuestion={14}
      opponentName={opponentName}
      opponentScore={opponentScore}
      onComplete={onComplete}
      onProgress={onProgress}
      onBack={onBack}
    />
  );
}

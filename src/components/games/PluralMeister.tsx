/**
 * Plural-Meister — the plural of a noun.
 *
 * German plurals are close to unpredictable: -e, -en, -er, -s, an umlaut, or
 * nothing at all, and the article changes to die regardless. Learners tend to
 * pick up the singular and simply never learn the plural, then discover at B1
 * that half their nouns are unusable in the plural.
 *
 * The wrong options are other words' real plural forms, so every choice on
 * screen is a shape German genuinely uses. "Which one looks German?" does not
 * narrow it down, which is the point.
 */
import { useMemo } from 'react';
import { buildPluralRound } from '../../lib/games/rounds';
import { ChoiceGame } from './ChoiceGame';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

interface PluralMeisterProps {
  seed: number;
  questionCount: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Practice settings — see ChoiceGame. */
  timer?: boolean;
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number) => void;
  /** Score so far, so a live opponent can watch it climb. */
  onProgress?: (scoreSoFar: number) => void;
  onBack: () => void;
}

export function PluralMeister({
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
}: PluralMeisterProps) {
  const questions = useMemo(
    () =>
      buildPluralRound(questionCount, seed, difficulty).map((q) => ({
        prompt: q.singular,
        // The gloss, plus the one part of German plurals that IS regular: the
        // article is always die. Saying so every round is free reinforcement.
        hint: `${q.english} · die … ?`,
        options: q.options,
        answer: q.answer,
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
      secondsPerQuestion={10}
      opponentName={opponentName}
      opponentScore={opponentScore}
      onComplete={onComplete}
      onProgress={onProgress}
      onBack={onBack}
    />
  );
}

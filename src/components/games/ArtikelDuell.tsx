/**
 * Artikel-Duell — der, die or das.
 *
 * Gender is the thing English speakers get wrong for years, because nothing in
 * the word tells you and there is no equivalent to fall back on: it is pure
 * recall, which is exactly what a timed round is good at drilling.
 *
 * The three options are tinted with the gender colours the rest of the app
 * uses for articles, so the colour and the word are learned together rather
 * than as two separate facts.
 */
import { useMemo } from 'react';
import { colors } from '../../lib/theme/tokens';
import { buildArtikelRound } from '../../lib/games/rounds';
import { ChoiceGame } from './ChoiceGame';
import type { GameDifficulty, GameMode } from '../../lib/games/gameTypes';

const ARTICLES = ['der', 'die', 'das'];

const ARTICLE_COLOR: Record<string, string> = {
  der: colors.gender.der,
  die: colors.gender.die,
  das: colors.gender.das,
};

interface ArtikelDuellProps {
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

export function ArtikelDuell({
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
}: ArtikelDuellProps) {
  // Built from the seed alone, so a challenger and their friend answer the
  // same nouns in the same order.
  const questions = useMemo(
    () =>
      buildArtikelRound(questionCount, seed, difficulty).map((q) => ({
        prompt: q.word,
        hint: q.english,
        options: ARTICLES,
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
      secondsPerQuestion={8}
      opponentName={opponentName}
      opponentScore={opponentScore}
      optionColor={(option) => ARTICLE_COLOR[option]}
      onComplete={onComplete}
      onProgress={onProgress}
      onBack={onBack}
    />
  );
}

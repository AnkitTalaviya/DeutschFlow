/**
 * Renders whichever game a round is for.
 *
 * Extracted so there is exactly one place that maps a GameType to a component.
 * The games hub had this switch inline, and a shared challenge link needs the
 * same mapping — two copies would drift the moment an eighth game arrived,
 * which is precisely how the hub came to be missing three of them.
 *
 * Everything here is pure with respect to the account: a round is built from
 * the seed alone, so this renders identically for a signed-in learner and for
 * someone who just opened a link.
 */
import { useMemo } from 'react';
import { buildChallengePool } from '../../lib/games/wordPool';
import { GAME_WORD_POOL } from '../../lib/games/wordPool';
import { WordDuel } from './WordDuel';
import { SpellingBee } from './SpellingBee';
import { WordScramble } from './WordScramble';
import { ArtikelDuell } from './ArtikelDuell';
import { PluralMeister } from './PluralMeister';
import { Wortsuche } from './Wortsuche';
import { Satzbau } from './Satzbau';
import type { GameDifficulty, GameMode, GameType, GameWord } from '../../lib/games/gameTypes';

export interface GameRunnerProps {
  gameType: GameType;
  seed: number;
  /** Questions, or words, depending on the game. */
  count: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Supplied by the hub for a solo round, which personalises from your deck. */
  words?: GameWord[];
  opponentName?: string;
  opponentScore?: number;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function GameRunner({
  gameType,
  seed,
  count,
  mode,
  difficulty,
  words,
  opponentName,
  opponentScore,
  onComplete,
  onBack,
}: GameRunnerProps) {
  // The word games take a list; the German ones build their own from the seed.
  const list = useMemo(
    () => words ?? buildChallengePool(count, seed),
    [words, count, seed],
  );
  const allWords = useMemo(
    () => [...list, ...GAME_WORD_POOL].filter((w, i, arr) => arr.findIndex((x) => x.de === w.de) === i),
    [list],
  );

  const shared = { mode, difficulty, opponentName, opponentScore, onComplete, onBack };

  switch (gameType) {
    case 'word-duel':
      return <WordDuel words={list} allWords={allWords} {...shared} />;
    case 'spelling-bee':
      return <SpellingBee words={list} {...shared} />;
    case 'word-scramble':
      return <WordScramble words={list} {...shared} />;
    case 'artikel-duell':
      return <ArtikelDuell seed={seed} questionCount={count} {...shared} />;
    case 'plural-meister':
      return <PluralMeister seed={seed} questionCount={count} {...shared} />;
    case 'wortsuche':
      return <Wortsuche seed={seed} wordCount={count} {...shared} />;
    case 'satzbau':
      return <Satzbau seed={seed} questionCount={count} {...shared} />;
  }
}

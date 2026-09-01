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
import { useMemo, useState } from 'react';
import { buildChallengePool, buildDistractorPool } from '../../lib/games/wordPool';
import { WordDuel } from './WordDuel';
import { SpellingBee } from './SpellingBee';
import { WordScramble } from './WordScramble';
import { ArtikelDuell } from './ArtikelDuell';
import { PluralMeister } from './PluralMeister';
import { Wortsuche } from './Wortsuche';
import { Satzbau } from './Satzbau';
import { Praepositionsjagd } from './Praepositionsjagd';
import { Satzluecke } from './Satzluecke';
import { Sortierduell } from './Sortierduell';
import { Paarjagd } from './Paarjagd';
import { Trendpfeil } from './Trendpfeil';
import { useLiveRace } from '../../hooks/useLiveRace';
import type { GameDifficulty, GameMode, GameType, GameWord } from '../../lib/games/gameTypes';
import type { KapitelScope } from '../../lib/games/kapitelRounds';

export interface GameRunnerProps {
  gameType: GameType;
  seed: number;
  /** Questions, or words, depending on the game. */
  count: number;
  mode: GameMode;
  difficulty: GameDifficulty;
  /** Supplied by the hub for a solo round, which personalises from your deck. */
  words?: GameWord[];
  /**
   * Which B2.1 chapter a Kapitel game draws from. Ignored by the classic games.
   *
   * Like `difficulty`, it has to travel with a challenge link: a Kapitel 1
   * round and a mixed round are different games even from the same seed, so a
   * sender and a recipient who disagreed on it would compare two scores from
   * two different sets of questions.
   */
  kapitel?: KapitelScope;
  /**
   * Practice settings, applied to every game.
   *
   * `timer: false` removes the countdown and the speed bonus; `endless` turns
   * the back button into the way a round ends, because an unlimited round has
   * no last question.
   */
  timer?: boolean;
  endless?: boolean;
  opponentName?: string;
  opponentScore?: number;
  /**
   * Set when this round is one side of a real challenge, which turns the
   * opponent's number into a live one. Null for a solo round, and for a round
   * played from a shared link — reporting progress needs a session, and the
   * whole point of the link is that it does not require one.
   */
  liveChallengeId?: number | null;
  onComplete: (score: number, correctAnswers?: number) => void;
  onBack: () => void;
}

export function GameRunner({
  gameType,
  seed,
  count,
  mode,
  difficulty,
  words,
  kapitel,
  timer = true,
  endless = false,
  opponentName,
  opponentScore,
  liveChallengeId = null,
  onComplete,
  onBack,
}: GameRunnerProps) {
  const [myProgress, setMyProgress] = useState(0);
  const live = useLiveRace(liveChallengeId, myProgress);
  // The word games take a list; the German ones build their own from the seed.
  const list = useMemo(
    () => words ?? buildChallengePool(count, seed, difficulty),
    [words, count, seed, difficulty],
  );
  /**
   * The pool the wrong answers come from — same level as the right one.
   *
   * This used to be the round's own words plus GAME_WORD_POOL, a hand-written
   * hundred of A1 nouns. A B1 round therefore offered a B1 answer beside Hund,
   * Katze and Haus, and could be won by picking whichever word looked hardest
   * without reading the question at all.
   */
  const allWords = useMemo(
    () => [...list, ...buildDistractorPool(seed, difficulty)]
      .filter((w, i, arr) => arr.findIndex((x) => x.de === w.de) === i),
    [list, seed, difficulty],
  );

  // The highest of everything known, rather than a preference order.
  //
  // The progress column defaults to 0 instead of null, so a ??-chain that
  // consulted it first would show "0" as the score to beat to anyone accepting
  // a finished challenge. A max cannot: in-progress score never exceeds the
  // final score it becomes, and the number a player is chasing never drops.
  const rivalScore = Math.max(
    live.opponentScore ?? 0,
    live.opponentProgress ?? 0,
    opponentScore ?? 0,
  ) || opponentScore;

  const shared = {
    mode,
    difficulty,
    timer,
    endless,
    opponentName,
    opponentScore: rivalScore,
    onProgress: liveChallengeId === null ? undefined : setMyProgress,
    onComplete,
    onBack,
  };

  switch (gameType) {
    case 'word-duel':
      return <WordDuel words={list} allWords={allWords} seed={seed} {...shared} />;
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
    case 'praepositionsjagd':
      return <Praepositionsjagd seed={seed} questionCount={count} {...shared} />;
    case 'satzluecke':
      return <Satzluecke seed={seed} questionCount={count} kapitel={kapitel} {...shared} />;
    case 'sortierduell':
      return <Sortierduell seed={seed} itemCount={count} kapitel={kapitel} {...shared} />;
    case 'paarjagd':
      return <Paarjagd seed={seed} pairCount={count} kapitel={kapitel} {...shared} />;
    case 'trendpfeil':
      return <Trendpfeil seed={seed} questionCount={count} {...shared} />;
  }
}

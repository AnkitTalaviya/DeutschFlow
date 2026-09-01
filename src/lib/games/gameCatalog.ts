/**
 * What each game is called, how long a round is, and how it looks.
 *
 * One catalogue rather than a table inside the hub, because a shared challenge
 * link has to know a round's size without loading the hub — and because the
 * hub already proved what happens when the list of games exists in two places:
 * three games registered correctly and none of them appeared on screen.
 *
 * `Record<GameType, …>` means adding a game to the union is a compile error
 * until it is described here.
 */
import type { GameType } from './gameTypes';

export interface GameInfo {
  labelKey: string;
  descKey: string;
  emoji: string;
  /** Tailwind gradient for the tile. */
  bgClass: string;
  /** Questions, or words, depending on the game. */
  roundSize: number;
  /**
   * Which pool the game draws from, which is also how the hub groups the tiles.
   *
   * 'classic' games use the general word pool and work at any level; 'kapitel'
   * games are built from the B2.1 chapter decks and take a chapter scope, so
   * they get their own section with the chapter chips above it.
   */
  group: 'classic' | 'kapitel';
}

export const GAME_CATALOG: Record<GameType, GameInfo> = {
  'word-duel': {
    labelKey: 'games.wordDuel',
    descKey: 'games.wordDuelDesc',
    emoji: '⚔️',
    bgClass: 'from-indigo-500 to-indigo-800',
    roundSize: 10,
    group: 'classic',
  },
  'spelling-bee': {
    labelKey: 'games.spellingBee',
    descKey: 'games.spellingBeeDesc',
    emoji: '🐝',
    bgClass: 'from-amber-400 to-amber-700',
    roundSize: 8,
    group: 'classic',
  },
  'artikel-duell': {
    labelKey: 'games.artikelDuell',
    descKey: 'games.artikelDuellDesc',
    emoji: '🎯',
    bgClass: 'from-violet-500 to-violet-800',
    roundSize: 12,
    group: 'classic',
  },
  'plural-meister': {
    labelKey: 'games.pluralMeister',
    descKey: 'games.pluralMeisterDesc',
    emoji: '➕',
    bgClass: 'from-sky-500 to-sky-800',
    roundSize: 10,
    group: 'classic',
  },
  'satzbau': {
    labelKey: 'games.satzbau',
    descKey: 'games.satzbauDesc',
    emoji: '🧩',
    bgClass: 'from-teal-500 to-teal-800',
    roundSize: 8,
    group: 'classic',
  },
  'wortsuche': {
    labelKey: 'games.wortsuche',
    descKey: 'games.wortsucheDesc',
    emoji: '🔎',
    bgClass: 'from-rose-500 to-rose-800',
    roundSize: 7,
    group: 'classic',
  },
  'word-scramble': {
    labelKey: 'games.wordScramble',
    descKey: 'games.wordScrambleDesc',
    emoji: '🔀',
    bgClass: 'from-emerald-500 to-emerald-800',
    roundSize: 8,
    group: 'classic',
  },
  'praepositionsjagd': {
    labelKey: 'games.praepositionsjagd',
    descKey: 'games.praepositionsjagdDesc',
    emoji: '🔗',
    bgClass: 'from-fuchsia-500 to-fuchsia-800',
    roundSize: 12,
    group: 'classic',
  },
  'satzluecke': {
    labelKey: 'games.satzluecke',
    descKey: 'games.satzlueckeDesc',
    emoji: '✏️',
    bgClass: 'from-orange-500 to-orange-800',
    roundSize: 12,
    group: 'kapitel',
  },
  'sortierduell': {
    labelKey: 'games.sortierduell',
    descKey: 'games.sortierduellDesc',
    emoji: '⚖️',
    bgClass: 'from-cyan-500 to-cyan-800',
    roundSize: 20,
    group: 'kapitel',
  },
  'paarjagd': {
    labelKey: 'games.paarjagd',
    descKey: 'games.paarjagdDesc',
    emoji: '🔗',
    bgClass: 'from-lime-500 to-lime-800',
    roundSize: 6,
    group: 'kapitel',
  },
  'trendpfeil': {
    labelKey: 'games.trendpfeil',
    descKey: 'games.trendpfeilDesc',
    emoji: '📈',
    bgClass: 'from-amber-500 to-amber-800',
    roundSize: 10,
    group: 'kapitel',
  },
};

/** Hub order. Object key order, so the catalogue above is the running order. */
export const GAME_TYPES = Object.keys(GAME_CATALOG) as GameType[];

export const GAME_ROUND_SIZE: Record<GameType, number> = Object.fromEntries(
  GAME_TYPES.map((g) => [g, GAME_CATALOG[g].roundSize]),
) as Record<GameType, number>;

export const GAME_LABEL_KEY: Record<GameType, string> = Object.fromEntries(
  GAME_TYPES.map((g) => [g, GAME_CATALOG[g].labelKey]),
) as Record<GameType, string>;

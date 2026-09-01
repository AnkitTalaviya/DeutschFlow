/**
 * Question builders for the German-specific games.
 *
 * Every one of these is pure and seeded: the same seed produces the same
 * questions, in the same order, with the same wrong answers. That is what lets
 * two people on two devices be compared on one score — and it is what the
 * original challenge implementation got wrong by mixing in personal decks.
 *
 * Distractors are seeded too. Getting the right answers but different wrong
 * ones would still be two different games: "der Tisch" against die/das is a
 * different question from "der Tisch" against two other masculine nouns.
 */
import { seededShuffle } from './gameTypes';
import { GENDER_POOL, PLURAL_POOL, GENERAL_POOL } from '../../data/games/wordPool.generated';
import type { GenderWord, PluralWord, PoolWord } from '../../data/games/wordPool.generated';
import type { GameDifficulty } from './gameTypes';
import type { CEFRLevel } from '../../types';

/**
 * Difficulty is CEFR level, not speed.
 *
 * A German learner's idea of "hard" is Rechtschreibung on a C1 noun, not the
 * same A1 noun with less time on the clock. The timer is the game's tension;
 * the vocabulary is the difficulty.
 */
const LEVELS_FOR: Record<GameDifficulty, CEFRLevel[]> = {
  easy:   ['A1', 'A2'],
  medium: ['A2', 'B1', 'B2'],
  hard:   ['B1', 'B2', 'C1', 'C2'],
};

function atLevel<T extends PoolWord>(pool: T[], difficulty: GameDifficulty): T[] {
  const wanted = new Set<string>(LEVELS_FOR[difficulty]);
  const matching = pool.filter((w) => w.level && wanted.has(w.level));
  // A narrow level band must never leave a round short; fall back to everything.
  return matching.length >= 40 ? matching : pool;
}

// ── Artikel-Duell ────────────────────────────────────────────────────────────

export interface ArtikelQuestion {
  word: string;
  english: string;
  answer: 'der' | 'die' | 'das';
}

/**
 * der / die / das for a noun.
 *
 * The options are always all three articles, so there is nothing to seed on
 * the answer side — which also means the game never accidentally hints by
 * offering only two.
 */
export function buildArtikelRound(count: number, seed: number, difficulty: GameDifficulty): ArtikelQuestion[] {
  return seededShuffle(atLevel(GENDER_POOL, difficulty), seed)
    .slice(0, count)
    .map((w: GenderWord) => ({ word: w.de, english: w.en, answer: w.article }));
}

// ── Plural-Meister ───────────────────────────────────────────────────────────

export interface PluralQuestion {
  singular: string;
  english: string;
  answer: string;
  options: string[];
}

/**
 * Singular → plural, chosen from four real plurals.
 *
 * The distractors are other words' actual plural forms rather than invented
 * ones, so every option is a shape German really uses (-e, -en, -er, -s,
 * umlaut). Guessing by "which looks German" does not work, which is the point.
 */
export function buildPluralRound(count: number, seed: number, difficulty: GameDifficulty): PluralQuestion[] {
  const pool = atLevel(PLURAL_POOL, difficulty);
  const shuffled = seededShuffle(pool, seed);
  const picked = shuffled.slice(0, count);

  return picked.map((w: PluralWord, i) => {
    // Offset the seed per question so every question draws different wrong
    // answers, while staying reproducible from the round seed alone.
    const others = seededShuffle(
      pool.filter((o) => o.plural !== w.plural && o.de !== w.de),
      seed + i * 7919,
    ).slice(0, 3);

    return {
      singular: w.de,
      english: w.en,
      answer: w.plural,
      options: seededShuffle([w.plural, ...others.map((o) => o.plural)], seed + i),
    };
  });
}

// ── Wortsuche ────────────────────────────────────────────────────────────────

export interface WordsuchePlacement {
  word: string;
  english: string;
  row: number;
  col: number;
  dRow: number;
  dCol: number;
}

export interface WortsucheRound {
  size: number;
  grid: string[][];
  placements: WordsuchePlacement[];
}

/** Across, down, and both diagonals. No reversed words — this is a beginner aid. */
const DIRECTIONS = [
  { dRow: 0, dCol: 1 },
  { dRow: 1, dCol: 0 },
  { dRow: 1, dCol: 1 },
  { dRow: -1, dCol: 1 },
];

const FILLER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Deterministic RNG so a grid is reproducible from its seed. */
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

/**
 * Umlauts and ß cannot go in a letter grid — there is no single cell for "ß"
 * that a learner would scan for — so they are folded to their spelled-out
 * forms, which is how Germans write them when the character is unavailable.
 */
export function gridForm(word: string): string {
  return word
    .toUpperCase()
    .replace(/Ä/g, 'AE').replace(/Ö/g, 'OE').replace(/Ü/g, 'UE')
    .replace(/ß/g, 'SS')
    .replace(/[^A-Z]/g, '');
}

export function buildWortsucheRound(
  wordCount: number,
  seed: number,
  difficulty: GameDifficulty,
  size = 10,
): WortsucheRound {
  const random = rng(seed);
  /**
   * A grid holds what a grid holds.
   *
   * An unlimited round asks for far more words than any 10x10 could take, and
   * without this the loop would try every candidate in the pool and hand back a
   * grid so dense it is unreadable. Two more than the grid's width is about
   * where a puzzle stops being solvable and starts being a wall of letters.
   */
  const target = Math.min(wordCount, size + 2);
  const candidates = seededShuffle(atLevel(GENERAL_POOL, difficulty), seed)
    .map((w) => ({ ...w, grid: gridForm(w.de) }))
    .filter((w) => w.grid.length >= 3 && w.grid.length <= size);

  const grid: (string | null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  const placements: WordsuchePlacement[] = [];

  const fits = (word: string, row: number, col: number, dRow: number, dCol: number) => {
    for (let i = 0; i < word.length; i += 1) {
      const r = row + dRow * i;
      const c = col + dCol * i;
      if (r < 0 || r >= size || c < 0 || c >= size) return false;
      const cell = grid[r][c];
      // Overlapping on a shared letter is the whole charm of a word grid.
      if (cell !== null && cell !== word[i]) return false;
    }
    return true;
  };

  for (const candidate of candidates) {
    if (placements.length >= target) break;
    // Bounded attempts: a crowded grid can simply have no room left, and the
    // round is still perfectly playable with the words that did fit.
    for (let attempt = 0; attempt < 60; attempt += 1) {
      const dir = DIRECTIONS[Math.floor(random() * DIRECTIONS.length)];
      const row = Math.floor(random() * size);
      const col = Math.floor(random() * size);
      if (!fits(candidate.grid, row, col, dir.dRow, dir.dCol)) continue;

      for (let i = 0; i < candidate.grid.length; i += 1) {
        grid[row + dir.dRow * i][col + dir.dCol * i] = candidate.grid[i];
      }
      placements.push({
        word: candidate.grid,
        english: candidate.en,
        row, col, dRow: dir.dRow, dCol: dir.dCol,
      });
      break;
    }
  }

  const filled = grid.map((row) =>
    row.map((cell) => cell ?? FILLER[Math.floor(random() * FILLER.length)]),
  );

  return { size, grid: filled, placements };
}

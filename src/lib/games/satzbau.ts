/**
 * Round building and answer checking for Satzbau.
 *
 * Checking is a set membership test, not a string comparison, because German
 * main clauses have more than one correct order. See src/data/games/satzbau.ts
 * for how those orders are derived.
 */
import { seededShuffle } from './gameTypes';
import { SATZBAU_ITEMS, type SatzbauItem } from '../../data/games/satzbau';
import type { GameDifficulty } from './gameTypes';
import type { CEFRLevel } from '../../types';

export interface SatzbauQuestion {
  item: SatzbauItem;
  /** The chunk indices in the jumbled order the player is shown. */
  shuffled: number[];
}

const LEVELS_FOR: Record<GameDifficulty, CEFRLevel[]> = {
  easy: ['A1'],
  medium: ['A1', 'A2'],
  hard: ['A2', 'B1'],
};

/** True when this arrangement is one the language actually allows. */
export function isValidArrangement(item: SatzbauItem, arrangement: number[]): boolean {
  const attempt = arrangement.join(',');
  return item.valid.some((valid) => valid.join(',') === attempt);
}

/** The sentence as the player built it. */
export function renderArrangement(item: SatzbauItem, arrangement: number[]): string {
  return arrangement.map((i) => item.chunks[i]).join(' ');
}

/** The first stored order, for showing the answer after a wrong attempt. */
export function renderAnswer(item: SatzbauItem): string {
  return renderArrangement(item, item.valid[0]);
}

export function buildSatzbauRound(
  count: number,
  seed: number,
  difficulty: GameDifficulty,
): SatzbauQuestion[] {
  const wanted = new Set<string>(LEVELS_FOR[difficulty]);
  const matching = SATZBAU_ITEMS.filter((i) => wanted.has(i.level));
  // A narrow band must never leave a round short.
  const pool = matching.length >= count ? matching : SATZBAU_ITEMS;

  return seededShuffle(pool, seed)
    .slice(0, count)
    .map((item, i) => {
      const indices = item.chunks.map((_, index) => index);
      // Offset per question so two sentences in a round are not jumbled the
      // same way, while the whole round still follows from the one seed.
      let shuffled = seededShuffle(indices, seed + i * 104729);
      // Handing someone an already-finished sentence is not a puzzle. One
      // re-shuffle is enough; if it lands correct twice the sentence is
      // probably two chunks long and there is nothing to solve anyway.
      if (isValidArrangement(item, shuffled)) {
        shuffled = seededShuffle(indices, seed + i * 104729 + 1);
      }
      return { item, shuffled };
    });
}

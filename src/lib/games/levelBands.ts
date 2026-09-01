/**
 * Which CEFR levels a round may draw from, given the level the learner picked.
 *
 * Extracted so the word pool and the question builders share one definition.
 * They did not: rounds.ts filtered by level while buildChallengePool did not
 * filter at all, so Artikel-Duell respected the setting and Word-Duel ignored
 * it. Setting B1 changed nothing for three of the eleven games.
 */
import type { GameDifficulty } from './gameTypes';
import type { CEFRLevel } from '../../types';

/**
 * A level, then its neighbours, in the order they may be added.
 *
 * Widening one step at a time is what makes this safe. The version before it
 * fell back to the *entire* pool whenever a band was thin, so the easiest
 * setting could serve C2 vocabulary and nothing would report it. A1 reaches A2
 * and stops; C2 reaches C1 and B2, because 23 C2 plurals exist and a round of
 * twelve cannot be dealt from that. The two ends can never meet.
 */
export const NEIGHBOURS: Record<GameDifficulty, CEFRLevel[]> = {
  A1: ['A1', 'A2'],
  A2: ['A2', 'A1', 'B1'],
  B1: ['B1', 'A2', 'B2'],
  B2: ['B2', 'B1', 'C1'],
  C1: ['C1', 'B2', 'C2'],
  C2: ['C2', 'C1', 'B2'],
};

/** Enough to build a round without the same word coming round twice. */
export const MIN_POOL = 40;

/**
 * Narrow a pool to the chosen level, widening only as far as needed.
 *
 * `want` lets a caller ask for more than a round's worth — the wrong answers in
 * a multiple-choice game have to come from the same band as the right one, and
 * three per question over twelve questions needs a deeper pool than twelve.
 */
export function atLevel<T extends { level?: CEFRLevel }>(
  pool: T[],
  difficulty: GameDifficulty,
  want = MIN_POOL,
): T[] {
  const wanted: CEFRLevel[] = [];
  let picked: T[] = [];
  for (const level of NEIGHBOURS[difficulty]) {
    wanted.push(level);
    picked = pool.filter((w) => w.level && wanted.includes(w.level));
    if (picked.length >= want) return picked;
  }
  // Every neighbour exhausted and still thin: better a short round of the right
  // words than a long one of the wrong ones.
  return picked.length > 0 ? picked : pool;
}

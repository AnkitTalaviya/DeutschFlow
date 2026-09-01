/**
 * Question builders for the B2.1 Kapitel games.
 *
 * The same contract as rounds.ts: pure and seeded, so the same seed produces
 * the same questions, in the same order, with the same wrong answers. Two
 * people on two devices can only be compared on one score if they answered
 * one game.
 *
 * The chapter scope has to be part of that contract too. A round built from
 * Kapitel 1 and a round built from all three are different games even with the
 * same seed, which is why the scope travels inside the challenge link rather
 * than sitting in local state.
 */
import { seededShuffle } from './gameTypes';
import { KAPITEL_POOL } from '../../data/games/kapitelPool.generated';
import type { KapitelWord } from '../../data/games/kapitelPool.generated';
import { SORT_MODES } from '../../data/games/kapitelItems';
import type { SortItem, SortMode, SortModeSpec } from '../../data/games/kapitelItems';
import type { GameDifficulty, KapitelScope } from './gameTypes';

// KapitelScope lives in gameTypes because it travels in a challenge payload,
// which must not depend on the generated pool. Re-exported here so the round
// builders and the games that use them have one import.
export { KAPITEL_SCOPES, isKapitelScope } from './gameTypes';
export type { KapitelScope } from './gameTypes';

/**
 * Difficulty is CEFR level, the same way rounds.ts treats it — the clock is the
 * game's tension, the vocabulary is the difficulty.
 *
 * The bands are narrower here because a B2.1 chapter only spans B1 to C1: there
 * is no A1 vocabulary to make an easy round out of, so 'easy' means the B1
 * words the chapter assumes you already know.
 */
const LEVELS_FOR: Record<GameDifficulty, string[]> = {
  easy:   ['B1'],
  medium: ['B1', 'B2'],
  hard:   ['B2', 'C1'],
};

/**
 * Narrow the pool to a chapter and a level band.
 *
 * Both filters fall back rather than starve a round. A learner who picks
 * Kapitel 3 on easy should get a short, easy Kapitel 3 round — not an empty
 * screen — so the level band relaxes first and the chapter is kept, because the
 * chapter is the thing they actually chose.
 */
export function scopedPool(scope: KapitelScope, difficulty: GameDifficulty): KapitelWord[] {
  const inChapter = scope === 'all' ? KAPITEL_POOL : KAPITEL_POOL.filter((w) => w.kapitel === scope);
  const wanted = new Set(LEVELS_FOR[difficulty]);
  const banded = inChapter.filter((w) => wanted.has(w.level));
  return banded.length >= 40 ? banded : inChapter;
}

// ── Satzlücke ────────────────────────────────────────────────────────────────

export interface SatzlueckeQuestion {
  /** The chapter's own sentence with the headword replaced by ___ */
  gapped: string;
  /** The English of the same sentence. */
  gloss: string;
  /** The inflected form that was removed. */
  answer: string;
  options: string[];
}

/**
 * A real sentence from the chapter with one word taken out.
 *
 * This asks a different question from Word-Duel. Word-Duel asks what the German
 * for something is, with nothing around it; this asks which word the sentence
 * needs, which is collocation and context rather than recall — and it is the
 * only game that uses the 826 hand-written example sentences in the decks.
 *
 * The three wrong answers come from the same chapter AND the same word class.
 * That constraint is the whole exercise: offering a noun, a verb and an
 * adjective as alternatives to a noun means the sentence never has to be read.
 * With four nouns from the same chapter, it does.
 */
export function buildSatzlueckeRound(
  count: number,
  seed: number,
  difficulty: GameDifficulty,
  scope: KapitelScope = 'all',
): SatzlueckeQuestion[] {
  const pool = scopedPool(scope, difficulty);
  const shuffled = seededShuffle(pool, seed);
  const picked = shuffled.slice(0, count);

  return picked.map((word, i) => {
    // Same class, same chapter, and never the answer itself. Compared on the
    // surface form because two different headwords can share one — the learner
    // sees the surface, so that is what must be distinct.
    const siblings = pool.filter(
      (w) => w.pos === word.pos && w.kapitel === word.kapitel && w.surface !== word.surface,
    );
    // A distinct seed per question, or every question in the round would draw
    // its distractors in the same order.
    const distractors = seededShuffle(siblings, seed + i * 7919).slice(0, 3).map((w) => w.surface);

    return {
      gapped: word.gapped,
      gloss: word.gloss,
      answer: word.surface,
      options: seededShuffle([word.surface, ...distractors], seed + i),
    };
  });
}

// ── Sortierduell ─────────────────────────────────────────────────────────────

export interface SortRound {
  mode: SortMode;
  titleKey: string;
  leftKey: string;
  rightKey: string;
  items: SortItem[];
}

/**
 * Which sorts a chapter offers.
 *
 * Kapitel 1 teaches duzen and siezen; Kapitel 3 teaches the participles and the
 * genitive prepositions; the verb-position contrast runs through Kapitel 2 and
 * 3 both. 'all' offers everything.
 */
export function sortModesFor(scope: KapitelScope): SortModeSpec[] {
  if (scope === 'all') return SORT_MODES;
  const matching = SORT_MODES.filter((m) => (m.kapitel as string[]).includes(scope));
  // Kapitel 2 alone only has verbstellung, and a chapter must never come back
  // empty — the learner picked it.
  return matching.length > 0 ? matching : SORT_MODES;
}

/**
 * One sort, balanced between the two baskets.
 *
 * The balance is the point. A round that happened to be nine lefts and one
 * right can be won by tapping the same side ten times, which teaches the
 * opposite of the contrast. Taking half from each side and shuffling the result
 * means the only way through is to read each item.
 */
export function buildSortRound(
  count: number,
  seed: number,
  scope: KapitelScope = 'all',
): SortRound {
  const modes = sortModesFor(scope);
  const spec = modes[Math.abs(seed) % modes.length];

  const half = Math.floor(count / 2);
  const left = seededShuffle(spec.items.filter((i) => !i.right), seed).slice(0, count - half);
  const right = seededShuffle(spec.items.filter((i) => i.right), seed + 101).slice(0, half);

  return {
    mode: spec.mode,
    titleKey: spec.titleKey,
    leftKey: spec.leftKey,
    rightKey: spec.rightKey,
    items: seededShuffle([...left, ...right], seed + 7),
  };
}

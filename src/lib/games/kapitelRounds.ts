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
import { PAIR_ITEMS } from '../../data/games/kapitelPairs';
import type { PairItem } from '../../data/games/kapitelPairs';
import { TREND_ITEMS } from '../../data/games/kapitelTrends';
import type { GameDifficulty, KapitelScope } from './gameTypes';

// KapitelScope lives in gameTypes because it travels in a challenge payload,
// which must not depend on the generated pool. Re-exported here so the round
// builders and the games that use them have one import.
export { KAPITEL_SCOPES, isKapitelScope } from './gameTypes';
export type { KapitelScope } from './gameTypes';

/**
 * The chapter decks are B2.1 material: they hold B1, B2 and C1 words and
 * nothing below.
 *
 * So the six levels map onto the three that exist here rather than pretending
 * otherwise. Choosing A1 gives the B1 end of the chapter — the words it assumes
 * you already know — because a Kapitel game with no B2.1 vocabulary in it would
 * not be the game the learner picked.
 */
const LEVELS_FOR: Record<GameDifficulty, string[]> = {
  A1: ['B1'],
  A2: ['B1'],
  B1: ['B1', 'B2'],
  B2: ['B2'],
  C1: ['B2', 'C1'],
  C2: ['C1', 'B2'],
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

// ── Paarjagd ─────────────────────────────────────────────────────────────────

export interface PairRound {
  pairs: PairItem[];
  /** The complements, shuffled independently of the verbs. */
  left: string[];
  /** The verbs, shuffled independently of the complements. */
  right: string[];
}

/**
 * Six collocations, their two halves shuffled apart.
 *
 * The two columns are shuffled separately and with different seeds — shuffling
 * them together, or with one seed, can leave a pair sitting on the same row,
 * and a learner who notices that stops reading and starts matching by position.
 *
 * A verb like `sein` or `gehen` belongs to several pairs, so a round must never
 * hold two of them: with "in Erfüllung / gehen" and "auf die Nerven / gehen"
 * both on screen there are two right answers for one tile, and one of them gets
 * marked wrong.
 */
export function buildPaarjagdRound(
  count: number,
  seed: number,
  scope: KapitelScope = 'all',
): PairRound {
  /**
   * Two columns of eight is the most a phone can show without scrolling, and
   * scrolling is fatal here — a tile you cannot see beside the one you are
   * looking at cannot be matched against it. An unlimited round therefore means
   * a full board, not a longer one.
   */
  const boardSize = Math.min(count, 8);
  const inScope = scope === 'all' ? PAIR_ITEMS : PAIR_ITEMS.filter((p) => p.kapitel === scope);
  const pool = inScope.length >= boardSize ? inScope : PAIR_ITEMS;

  const pairs: PairItem[] = [];
  const usedVerbs = new Set<string>();
  for (const candidate of seededShuffle(pool, seed)) {
    if (pairs.length >= boardSize) break;
    if (usedVerbs.has(candidate.right)) continue;
    usedVerbs.add(candidate.right);
    pairs.push(candidate);
  }

  const left = seededShuffle(pairs.map((p) => p.left), seed + 31);
  const right = seededShuffle(pairs.map((p) => p.right), seed + 977);

  /**
   * Force a derangement: no pair may end up on the same row.
   *
   * Two independent shuffles align a row about one time in six by chance, and
   * three of six rows roughly one round in sixteen — often enough for a learner
   * to notice that reading straight across sometimes works, and start matching
   * by position instead of by German. Swapping each offender forward removes
   * the possibility rather than making it rare, and stays deterministic, so two
   * players still see the same board.
   */
  for (let i = 0; i < left.length; i += 1) {
    const partner = pairs.find((p) => p.left === left[i])?.right;
    if (right[i] !== partner) continue;
    const swap = (i + 1) % right.length;
    [right[i], right[swap]] = [right[swap], right[i]];
  }

  return { pairs, left, right };
}

// ── Trendpfeil ───────────────────────────────────────────────────────────────

export interface TrendQuestion {
  series: number[];
  answer: string;
  options: string[];
}

/**
 * A chart line and four descriptions of it.
 *
 * The wrong answers come from the item itself rather than from the other items.
 * Two Redemittel can describe one curve — "ist gestiegen" and "ist stark
 * angestiegen" are both true of a steep rise — so only whoever chose the
 * numbers can say which alternatives this particular line rules out.
 */
export function buildTrendRound(count: number, seed: number): TrendQuestion[] {
  return seededShuffle(TREND_ITEMS, seed)
    .slice(0, count)
    .map((item, i) => ({
      series: item.series,
      answer: item.answer,
      options: seededShuffle([item.answer, ...item.wrong], seed + i),
    }));
}

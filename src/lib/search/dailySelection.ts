/**
 * The day's vocabulary, from the app's own decks.
 *
 * This used to be a Gemini call. That made a free daily habit cost credits, put
 * it behind a rate cap, and — the part that mattered most — gated it on having
 * an AI provider configured at all: `if (!client) return`. A learner who had
 * never set up a key simply had no daily selection, for a feature whose whole
 * point is that it shows up every day without being asked for.
 *
 * The words were always in the library. Nine thousand of them, with levels,
 * articles and examples, already on the device for the dictionary's local
 * lookup. Generating a list of B1 nouns from a model when the app knows exactly
 * which words it teaches at B1 was work done twice, badly.
 */
import { getLocalISODate } from '../date';
import { NEIGHBOURS } from '../games/levelBands';
import type { AIDailyVocabularyEntry } from '../ai/types';
import type { GameDifficulty } from '../games/gameTypes';
import type { LocalEntry } from '../../data/search/localDictionary.generated';

type Index = typeof import('../../data/search/localDictionary.generated');

let indexPromise: Promise<Index> | null = null;

function loadIndex(): Promise<Index> {
  // Shared with the dictionary's own lookup, so the second consumer of the day
  // costs nothing. Reset on failure, or one bad chunk fetch would poison every
  // later attempt for the session.
  indexPromise ??= import('../../data/search/localDictionary.generated').catch((e) => {
    indexPromise = null;
    throw e;
  });
  return indexPromise;
}

/**
 * A stable number from the day and level.
 *
 * The selection has to be the same all day — a learner who reloads should not
 * get a different word — and different tomorrow, and different per level so two
 * levels are not handed the same list. Hashing the date string gives all three
 * without storing anything.
 */
function daySeed(dayKey: string, level: string): number {
  let hash = 2166136261;
  for (const ch of `${dayKey}:${level}`) {
    hash ^= ch.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** The same LCG the games use, so one seed always deals one order. */
function seededOrder<T>(items: T[], seed: number): T[] {
  let s = seed;
  const rng = () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Words worth waking up to.
 *
 * Rule cards and multi-word phrases are already excluded from the index, but a
 * daily card is a narrower slot than a dictionary result: it shows one word, its
 * meaning and its part of speech, so anything that needs a sentence to make
 * sense reads as broken there.
 */
function suitable(entry: LocalEntry): boolean {
  if (entry.w.includes(' ')) return false;
  if (entry.w.length < 3 || entry.w.length > 24) return false;
  // A trailing hyphen marks a declension stub — "beid-" is the stem of beide,
  // not a word anyone would be shown as the vocabulary of the day.
  if (entry.w.endsWith('-')) return false;
  return Boolean(entry.t.trim());
}

export interface DailySelectionOptions {
  level: GameDifficulty;
  count: number;
  /** Words already shown, so a second batch does not repeat the first. */
  exclude?: string[];
  /** Overridable for tests; defaults to today in the learner's own timezone. */
  dayKey?: string;
}

/**
 * The day's words, drawn from the level the learner is on.
 *
 * Deterministic: the same day and level always produce the same list, in the
 * same order, so the card survives a reload and a second batch continues rather
 * than reshuffles.
 */
export async function buildDailySelection({
  level,
  count,
  exclude = [],
  dayKey = getLocalISODate(),
}: DailySelectionOptions): Promise<AIDailyVocabularyEntry[]> {
  const { LOCAL_DICTIONARY, POS_NAMES } = await loadIndex();

  const skip = new Set(exclude.map((w) => w.toLowerCase()));
  const allowed = new Set<string>(NEIGHBOURS[level] ?? [level]);

  const pool = Object.values(LOCAL_DICTIONARY).filter(
    (entry) => allowed.has(entry.lv) && suitable(entry) && !skip.has(entry.w.toLowerCase()),
  );
  if (pool.length === 0) return [];

  /**
   * Words that mean the same thing, taken from the library rather than guessed.
   *
   * An exact translation match is a narrow test and that is the point: "Arbeit"
   * and "Job" both glossed "work" really are alternatives, while anything looser
   * would put half the deck under every card.
   */
  const byMeaning = new Map<string, string[]>();
  for (const entry of pool) {
    const key = entry.t.trim().toLowerCase();
    const list = byMeaning.get(key);
    if (list) { if (list.length < 4) list.push(entry.w); }
    else byMeaning.set(key, [entry.w]);
  }

  return seededOrder(pool, daySeed(dayKey, level))
    .slice(0, count)
    .map((entry) => ({
      word: entry.a ? `${entry.a} ${entry.w}` : entry.w,
      translation: entry.t,
      pos: entry.pos !== undefined ? POS_NAMES[entry.pos] ?? '' : '',
      synonyms: (byMeaning.get(entry.t.trim().toLowerCase()) ?? []).filter((w) => w !== entry.w),
      antonyms: [],
    }));
}

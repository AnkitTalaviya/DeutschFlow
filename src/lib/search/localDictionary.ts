/**
 * Look a word up in the app's own vocabulary before asking anyone else.
 *
 * The Dictionary's chain is PONS, then a free dictionary API, then Gemini. All
 * three are network calls and the last costs credits — yet a large share of what
 * a learner types is a word from a deck they were revising ten minutes ago. That
 * answer is already on the device.
 *
 * So this runs first. A hit is instant, works with no connection, and spends
 * nothing. A miss falls through to the existing chain untouched.
 *
 * The index is imported dynamically and cached for the session: nothing is
 * downloaded until the first lookup, and nothing is downloaded twice.
 */
import { fold, norm, stem } from './germanStem';
import { buildGermanDictionaryQueryCandidates } from '../dictionaryQueries';
import type { LocalEntry } from '../../data/search/localDictionary.generated';

export interface LocalLookup {
  entry: LocalEntry;
  /** Part of speech, resolved from the index. */
  partOfSpeech?: string;
  /** Deck names the word appears in — where the learner already met it. */
  decks: string[];
  /**
   * How it was found. 'exact' is the headword itself; 'stem' matched an
   * inflected form; 'english' came in through the reverse index.
   */
  via: 'exact' | 'stem' | 'english';
}

type Index = typeof import('../../data/search/localDictionary.generated');
type Reverse = typeof import('../../data/search/localDictionaryReverse.generated');

let indexPromise: Promise<Index> | null = null;
let reversePromise: Promise<Reverse> | null = null;

function loadIndex(): Promise<Index> {
  indexPromise ??= import('../../data/search/localDictionary.generated');
  return indexPromise;
}

/** Only pulled when the query looks English — see lookupLocal. */
function loadReverse(): Promise<Reverse> {
  reversePromise ??= import('../../data/search/localDictionaryReverse.generated');
  return reversePromise;
}

/**
 * Does this look like German rather than English?
 *
 * Only used to decide whether the English index is worth downloading, so it can
 * afford to be rough: an umlaut or ß is decisive, and anything else is treated
 * as possibly-English, which costs one extra lookup and never a wrong answer.
 */
function looksGerman(query: string): boolean {
  return /[äöüßÄÖÜ]/.test(query);
}

/**
 * The app's own answer for a word, or null.
 *
 * Tries, in order: the query as typed, the article-stripped and re-cased
 * variants the Dictionary already builds, then the stem — so "Stammgäste" finds
 * Stammgast. English is tried last and only when the query could be English,
 * because that index is a separate download.
 */
export async function lookupLocal(query: string): Promise<LocalLookup | null> {
  const trimmed = query.trim();
  if (!trimmed || trimmed.length < 2) return null;

  const { LOCAL_DICTIONARY, STEM_KEYS, DICT_DECKS, POS_NAMES } = await loadIndex();

  const dress = (entry: LocalEntry, via: LocalLookup['via']): LocalLookup => ({
    entry,
    partOfSpeech: entry.pos !== undefined ? POS_NAMES[entry.pos] : undefined,
    decks: entry.d.map((i) => DICT_DECKS[i]).filter(Boolean),
    via,
  });

  // The Dictionary already knows how to strip a leading article and try the
  // other capitalisations; reusing it keeps the two in step.
  const candidates = buildGermanDictionaryQueryCandidates(trimmed);

  for (const candidate of candidates) {
    const hit = LOCAL_DICTIONARY[norm(candidate)];
    if (hit) return dress(hit, 'exact');
  }

  /**
    * Inflected input: Stammgäste → Stammgast.
    *
    * Through STEM_KEYS rather than straight into LOCAL_DICTIONARY — the two are
    * different namespaces on purpose. A stem is lossy, and letting one answer an
    * exact query means "Seite" (which stems to "seit") returns the preposition.
    */
  /**
   * Anything that is not the headword itself: a recorded plural first, then a
   * stem.
   *
   * The order matters. A plural is a fact the deck states — Stammgäste is
   * listed against Stammgast — while a stem is a guess, and the guess is a poor
   * one for exactly this case: the stemmer strips a fixed number of characters,
   * so a singular and its longer plural stem to different strings however much
   * they are folded.
   */
  for (const candidate of candidates) {
    const key =
      STEM_KEYS[norm(candidate)]
      ?? STEM_KEYS[fold(candidate)]
      ?? STEM_KEYS[stem(candidate)]
      ?? STEM_KEYS[stem(fold(candidate))];
    const hit = key ? LOCAL_DICTIONARY[key] : undefined;
    if (hit) return dress(hit, 'stem');
  }

  if (looksGerman(trimmed)) return null;

  const { REVERSE_INDEX } = await loadReverse();
  const keys = REVERSE_INDEX[trimmed.toLowerCase()];
  if (!keys?.length) return null;
  const entry = LOCAL_DICTIONARY[keys[0]];
  return entry ? dress(entry, 'english') : null;
}

/**
 * Every German word this app teaches for an English one, best first.
 *
 * Separate from lookupLocal because a single answer is the wrong shape here:
 * "change" is wechseln, ändern, verändern and Wandel, and picking one silently
 * would be worse than showing the choice.
 */
export async function lookupEnglish(query: string): Promise<LocalLookup[]> {
  const trimmed = query.trim().toLowerCase();
  if (trimmed.length < 3) return [];

  const [{ LOCAL_DICTIONARY, DICT_DECKS, POS_NAMES }, { REVERSE_INDEX }] =
    await Promise.all([loadIndex(), loadReverse()]);

  const keys = REVERSE_INDEX[trimmed];
  if (!keys?.length) return [];

  return keys
    .map((key) => LOCAL_DICTIONARY[key])
    .filter((entry): entry is LocalEntry => Boolean(entry))
    .map((entry) => ({
      entry,
      partOfSpeech: entry.pos !== undefined ? POS_NAMES[entry.pos] : undefined,
      decks: entry.d.map((i) => DICT_DECKS[i]).filter(Boolean),
      via: 'english' as const,
    }));
}

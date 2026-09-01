/**
 * Build the offline dictionary from every word the app already teaches.
 *
 * The Dictionary screen asks PONS, then a free dictionary API, then Gemini. All
 * three are network calls, the last one costs credits — and for a large share of
 * lookups the answer was already sitting in the learner's own decks. Someone
 * searching a word they met in a flashcard an hour ago should not wait on three
 * services to be told what it means.
 *
 * So the app's whole vocabulary is flattened here into one module the Dictionary
 * loads *dynamically*: nothing is paid for until a word is actually looked up,
 * and a hit costs no network and no credits.
 *
 * Source is the staticDecks API rather than the raw JSON, because that is what
 * the app actually serves — the same reasoning build-db.ts uses. It covers the
 * topic decks, the letter decks and the A1/A2/B1 chapter decks together, which
 * is the "all vocab in one place" part.
 *
 * This is deliberately NOT build-word-index.ts. That index is token-level and
 * feeds sentence analysis; this one is headword-level and carries meanings.
 * Merging them would make the sentence analyser download translations it never
 * reads, and would risk a shipped feature for no gain.
 *
 * Regenerate:  npm run content:dictionary
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { getStaticThemesForLevel, getStaticFlashcardsForTheme } from '../../src/data/flashcards/staticDecks';
import { fold, norm, stem } from '../../src/lib/search/germanStem';

const OUT = resolve(process.cwd(), 'src/data/search/localDictionary.generated.ts');
/**
 * The English index is a separate module because it serves a separate case.
 *
 * Looking up a German word never needs it, and looking up an English one never
 * needs the German examples. Shipping them together made every lookup pay for
 * both — a third of the weight, for a path most searches do not take.
 */
const OUT_REVERSE = resolve(process.cwd(), 'src/data/search/localDictionaryReverse.generated.ts');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** CEFR order, so a word met in two decks keeps the lower level. */
const RANK: Record<string, number> = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5 };

interface Entry {
  w: string;
  t: string;
  a?: string;
  p?: string;
  /** Index into POS_NAMES — eight values written out 9,339 times cost 118 KB. */
  pos?: number;
  lv: string;
  /**
   * The German example only.
   *
   * Carrying its English translation too came to 835 KB of an 1,877 KB file —
   * nearly half — for the least load-bearing field in the entry. The headword's
   * own translation is right there; what the example adds is seeing the word in
   * a real German sentence, and that survives the trim intact.
   */
  ex?: string;
  d: number[];
}

const POS_NAMES: string[] = [];
function posId(name: string): number {
  const i = POS_NAMES.indexOf(name);
  if (i >= 0) return i;
  POS_NAMES.push(name);
  return POS_NAMES.length - 1;
}

const decks: string[] = [];
const deckIndex = new Map<string, number>();
const entries = new Map<string, Entry>();
/** Normalised English word → the German keys that translate it. */
const reverse = new Map<string, string[]>();

function deckId(theme: string): number {
  const existing = deckIndex.get(theme);
  if (existing !== undefined) return existing;
  const id = decks.length;
  decks.push(theme);
  deckIndex.set(theme, id);
  return id;
}

/**
 * English words worth indexing in reverse.
 *
 * A translation like "to think about" would otherwise index "to" and "about"
 * against thousands of headwords, which is both useless and most of the file's
 * weight. Only content words earn a reverse key.
 */
const STOP = new Set([
  'to', 'a', 'an', 'the', 'of', 'in', 'on', 'at', 'for', 'with', 'by', 'from',
  'and', 'or', 'but', 'be', 'is', 'are', 'was', 'were', 'it', 'that', 'this',
  'as', 'sth', 'sb', 'someone', 'something', 'oneself', 'up', 'out', 'off',
]);

for (const level of LEVELS) {
  for (const theme of await getStaticThemesForLevel(level)) {
    const di = deckId(theme);
    for (const card of await getStaticFlashcardsForTheme(theme, level)) {
      const word = card.word?.trim();
      const translation = card.translation?.trim();
      if (!word || !translation) continue;
      /**
       * Rule and pattern cards are not dictionary entries.
       *
       * The decks that teach a pattern carry cards whose headword is a
       * demonstration rather than a word: "leisten → die Leistung", or
       * "Vogel ↔ Vögel · Apfel ↔ Äpfel". Indexing those meant searching
       * "change" answered with a card about umlaut plurals, because the word
       * change happened to appear in its explanation.
       *
       * Three shapes give them away: an arrow either way, a middot list, and a
       * headword long enough to be a sentence. A real lookup is none of those.
       */
      // The decks mark their own rule cards, and `regelkarte` means exactly
      // "this teaches a pattern rather than a word".
      if (Array.isArray(card.tags) && card.tags.includes('regelkarte')) continue;

      /**
        * Key on the bare noun, with the article moved into its own field.
        *
        * 1,193 headwords are written with their article attached — "die Arbeit"
        * as well as "Arbeit" — so the index held both as separate entries with
        * different translations, and which one a learner got depended on
        * whether they happened to type the article. Stripping it here merges
        * them, and the article is not lost: it is exactly what `a` is for.
        */
      const articled = /^(der|die|das)\s+(.+)$/i.exec(word);
      const headword = articled ? articled[2] : word;
      const article = card.article || (articled ? articled[1].toLowerCase() : undefined);

      /**
       * The shape checks run on the stripped headword, not the raw word.
       *
       * "das -r ist das Dativzeichen" only shows what it is once the article is
       * gone: a rule about the dative marker, not a noun. A dictionary result
       * has to be a word, so an arrow either way, a middot list, a leading
       * hyphen (suffix cards like "-ung") and anything sentence-length are all
       * out. Without these, searching "change" answered with a card about
       * umlaut plurals, because the word change appeared in its rule text.
       */
      if (/[→↔]/.test(headword) || headword.includes(' · ')) continue;
      if (headword.startsWith('-') || headword.length > 40) continue;

      const key = norm(headword);
      if (!key || key.length < 2) continue;

      const example = card.examples?.[0];
      const candidate: Entry = {
        w: headword,
        t: translation,
        ...(article ? { a: article } : {}),
        ...(card.plural ? { p: card.plural } : {}),
        ...(card.partOfSpeech ? { pos: posId(card.partOfSpeech) } : {}),
        lv: level,
        ...(example?.de ? { ex: example.de } : {}),
        d: [di],
      };

      const existing = entries.get(key);
      if (!existing) {
        entries.set(key, candidate);
      } else {
        // Same word in two decks: keep the lower level, since that is where a
        // learner meets it, and gather the decks so the result can say where.
        if (RANK[level] < RANK[existing.lv]) {
          candidate.d = existing.d.includes(di) ? existing.d : [...existing.d, di];
          entries.set(key, candidate);
        } else if (!existing.d.includes(di)) {
          existing.d.push(di);
        }
      }

      for (const raw of translation.toLowerCase().split(/[^a-zäöüß]+/)) {
        if (raw.length < 3 || STOP.has(raw)) continue;
        const list = reverse.get(raw);
        if (!list) reverse.set(raw, [key]);
        else if (!list.includes(key) && list.length < 6) list.push(key);
      }
    }
  }
}

/**
 * Stem → headword key, for input that is inflected.
 *
 * Without this "Stammgäste" finds nothing, which is most of what a learner
 * actually types: they meet a word in a sentence, not in its dictionary form.
 *
 * A stem that is already a headword is skipped rather than recorded. Sharing
 * one namespace let a lossy stem answer an exact query — "Seite" stems to
 * "seit", so searching the preposition returned the noun — and build-word-index
 * carries a note about the same trap.
 */
const stemKeys = new Map<string, string>();
function addStem(candidate: string, key: string) {
  if (!candidate || candidate.length < 3 || candidate === key) return;
  if (entries.has(candidate) || stemKeys.has(candidate)) return;
  stemKeys.set(candidate, key);
}
for (const [key, entry] of entries) {
  /**
   * The recorded plural first, because it is a fact rather than a guess.
   *
   * The stemmer strips a fixed number of characters, so it cannot align a
   * singular with a longer plural: Stammgast stems to "stammga" and Stammgäste
   * to "stammgas", and no amount of folding closes a gap that is really about
   * length. The deck already says the plural is Stammgäste — using that is both
   * exact and free.
   */
  if (entry.p) {
    addStem(norm(entry.p), key);
    addStem(fold(entry.p), key);
  }
  addStem(stem(entry.w), key);
  /**
   * The folded stem as well, because German pluralises with an umlaut.
   *
   * norm keeps umlauts — deliberately, since Bar and Bär are different words —
   * so Stammgast stems to "stammga" while Stammgäste stems to "stammgas", and
   * the plural a learner actually met in a sentence found nothing. Folding both
   * sides collapses that: Gast/Gäste, Buch/Bücher, Mutter/Mütter.
   */
  addStem(stem(fold(entry.w)), key);
  addStem(fold(stem(entry.w)), key);
}

const sorted = (map: Map<string, unknown>) =>
  [...map.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));

const stemBody = sorted(stemKeys)
  .map(([k, v]) => `  ${JSON.stringify(k)}:${JSON.stringify(v)},`)
  .join('\n');

const body = sorted(entries)
  .map(([k, v]) => `  ${JSON.stringify(k)}:${JSON.stringify(v)},`)
  .join('\n');

const reverseBody = sorted(reverse)
  .map(([k, v]) => `  ${JSON.stringify(k)}:${JSON.stringify(v)},`)
  .join('\n');

const out = `// AUTO-GENERATED by scripts/content/build-local-dictionary.ts — do not edit.
// Regenerate:  npm run content:dictionary
//
// Every word the app teaches, with its meaning — so the Dictionary can answer
// from what the learner already has before asking PONS, a free dictionary API
// and Gemini in turn.
//
// Loaded dynamically by src/lib/search/localDictionary.ts. Nothing here is
// downloaded until a word is actually looked up.

export interface LocalEntry {
  /** The headword as its deck spells it. */
  w: string;
  /** What it means. */
  t: string;
  /** Article, where the deck records one. */
  a?: string;
  /** Plural, where the deck records one. */
  p?: string;
  /** Index into POS_NAMES, where the deck records one. */
  pos?: number;
  /** The lowest CEFR level any deck teaches it at. */
  lv: string;
  /** One German example sentence. */
  ex?: string;
  /** Indices into DICT_DECKS — where the learner has already met it. */
  d: number[];
}

/** Deck names, so a result can say where the word came from. */
export const DICT_DECKS: string[] = ${JSON.stringify(decks)};

/** Part-of-speech names, referenced by index from each entry. */
export const POS_NAMES: string[] = ${JSON.stringify(POS_NAMES)};

/** Keyed by src/lib/search/germanStem.ts \`norm\` of the headword. */
export const LOCAL_DICTIONARY: Record<string, LocalEntry> = {
${body}
};

/**
 * Lossy stem -> key into LOCAL_DICTIONARY, so an inflected word still lands.
 * Only consulted when the exact lookup misses.
 */
export const STEM_KEYS: Record<string, string> = {
${stemBody}
};

`;

const outReverse = `// AUTO-GENERATED by scripts/content/build-local-dictionary.ts — do not edit.
// Regenerate:  npm run content:dictionary
//
// English content word -> keys into LOCAL_DICTIONARY, so a search typed in
// English finds a word the learner already has instead of going to the network.
//
// Split from the main module on purpose: a German lookup never loads this, and
// an English one never loads the German examples.

export const REVERSE_INDEX: Record<string, string[]> = {
${reverseBody}
};
`;

writeFileSync(OUT, out, 'utf-8');
writeFileSync(OUT_REVERSE, outReverse, 'utf-8');
const kb = (Buffer.byteLength(out, 'utf-8') / 1024).toFixed(0);
const kbReverse = (Buffer.byteLength(outReverse, 'utf-8') / 1024).toFixed(0);
console.log(
  `local dictionary: ${entries.size} headwords (+${stemKeys.size} stems) across ${decks.length} decks, ${kb} KB
`
  + `  english index:  ${reverse.size} keys, ${kbReverse} KB`,
);

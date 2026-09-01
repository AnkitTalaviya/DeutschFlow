import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardPartOfSpeech, FlashcardArticle, FlashcardGender } from '../../types';

import a1Raw from './a1_flashcards/a1Flashcards.json';
import a2Raw from './a2_flashcards/a2Flashcards.json';
import b1Raw from './b1_flashcards/b1Flashcards.json';
import type { TopicwiseDeck } from './topicwise';
import { TOPICWISE_MANIFEST } from './topicwise/manifest.generated';

// ─── Topic-wise decks are loaded per deck, on demand ─────────────────────────
//
// 40 decks / 4,120 cards / ~2.1 MB — the biggest thing left in this module. A
// learner studying one theme has no use for the other 39, so each deck is its
// own chunk now (manifest.generated.ts holds a literal dynamic import per deck).
//
// The manifest also records which CEFR levels each deck has cards for, so
// theme/level questions are answered from metadata alone. That index can't be
// derived from a deck's declared `level`: 20 of the 40 decks carry per-card
// overrides, and the 8 chapter decks span all six levels.

const loadedTopicFiles = new Set<string>();
const topicLoadPromises = new Map<string, Promise<void>>();

function loadTopicDeck(entry: (typeof TOPICWISE_MANIFEST)[number]): Promise<void> {
  if (loadedTopicFiles.has(entry.file)) return Promise.resolve();
  let promise = topicLoadPromises.get(entry.file);
  if (!promise) {
    promise = entry.load().then((mod) => {
      const deck = ((mod as { default?: unknown }).default ?? mod) as TopicwiseDeck;
      addDeck(deck);
      loadedTopicFiles.add(entry.file);
    });
    topicLoadPromises.set(entry.file, promise);
  }
  return promise;
}

/** Load exactly the topic decks a (level, theme) query could draw cards from. */
function ensureTopicDecks(level?: string, theme?: string): Promise<void> {
  const upper = level?.toUpperCase();
  const needed = TOPICWISE_MANIFEST.filter((entry) => {
    if (theme && entry.theme !== theme) return false;
    if (upper && !entry.levels.includes(upper)) return false;
    return true;
  });
  return Promise.all(needed.map(loadTopicDeck)).then(() => undefined);
}

// ─── Letter-wise decks are loaded on demand ──────────────────────────────────
//
// The A–Z decks are 1.6 MB — ~46% of this module — but they only matter to the
// alphabetical browsing feature. Importing them statically meant every learner
// who opened a flashcard paid for all 2,744 letter cards, even when studying a
// chapter deck. They now live in their own chunk, fetched only when a letter
// deck is actually needed.
//
// Their shape is uniform and verified: 26 decks, themes "German Words: A".."Z",
// every deck (and card) at A2. That lets us answer "what themes exist at A2?"
// from the names alone — no card data required — so the dropdown stays instant.

const LETTERWISE_LEVEL = 'A2';
const LETTERWISE_THEMES: string[] = Array.from({ length: 26 }, (_, i) =>
  `German Words: ${String.fromCharCode(65 + i)}`,
);
const LETTERWISE_THEME_SET = new Set(LETTERWISE_THEMES);

let letterwiseLoaded = false;
let letterwisePromise: Promise<void> | null = null;

/** Merge the letter decks into the index. Idempotent; safe to await repeatedly. */
function ensureLetterwise(): Promise<void> {
  if (letterwiseLoaded) return Promise.resolve();
  letterwisePromise ??= import('./letterwise').then(({ LETTERWISE_DECKS }) => {
    for (const deck of LETTERWISE_DECKS) addDeck(deck);
    letterwiseLoaded = true;
  });
  return letterwisePromise;
}

/**
 * Whether a query can be answered without the letter decks. A themed lookup only
 * needs them for a "German Words: X" theme; a level-wide lookup needs them when
 * it would sweep up A2 (or every level).
 */
function needsLetterwise(level?: string, theme?: string): boolean {
  if (theme) return LETTERWISE_THEME_SET.has(theme);
  return !level || level.toUpperCase() === LETTERWISE_LEVEL;
}

// ─── JSON card shape (shared across all three files) ─────────────────────────

interface RawCard {
  id: string;
  german: string;
  english: string;
  /** Optional per-card CEFR level; falls back to the deck's level when absent. */
  level?: string;
  phonetics?: string;
  partOfSpeech?: string;
  gender?: string;
  plural?: string;
  forms?: { present?: string; preterite?: string; perfect?: string };
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
  examples?: Array<{ german: string; english: string }>;
  tags?: string[];
}

interface RawChapter {
  chapterId: string;
  chapterTitle: string;
  level?: string;
  flashcards: RawCard[];
}

// ─── B1 chapter ID lookup (flat array uses b1-chXX prefix) ───────────────────

const B1_CHAPTER_IDS: string[] = [
  'b1-chapter-01-bridge-real-conversations',
  'b1-chapter-02-past-experiences',
  'b1-chapter-03-plans-goals-future',
  'b1-chapter-04-opinions-reasons',
  'b1-chapter-05-work-professional',
  'b1-chapter-06-university-study',
  'b1-chapter-07-housing-contracts',
  'b1-chapter-08-health-insurance',
  'b1-chapter-09-travel-complaints',
  'b1-chapter-10-relative-clauses',
  'b1-chapter-11-konjunktiv-ii',
  'b1-chapter-12-passive-voice',
  'b1-chapter-13-formal-emails',
  'b1-chapter-14-discussion-skills',
  'b1-chapter-15-media-technology',
  'b1-chapter-16-review-final-challenge',
];

function b1ChapterFromId(cardId: string): string {
  const m = cardId.match(/^b1-ch(\d+)-/);
  const idx = m ? parseInt(m[1], 10) - 1 : 0;
  return B1_CHAPTER_IDS[Math.min(idx, B1_CHAPTER_IDS.length - 1)];
}

// ─── Field mappers ─────────────────────────────────────────────────────────────

function mapPoS(raw: string | undefined): FlashcardPartOfSpeech {
  switch ((raw ?? '').toLowerCase().trim()) {
    case 'noun':                return 'noun';
    case 'verb':
    case 'verb phrase':         return 'verb';
    case 'adjective':           return 'adjective';
    case 'adverb':
    case 'adverb / noun':       return 'adverb';
    case 'phrase':
    case 'sentence-pattern':    return 'phrase';
    case 'preposition':         return 'preposition';
    case 'numeral':             return 'number';
    default:                    return 'other';
  }
}

function mapArticle(gender: string | undefined): FlashcardArticle {
  const g = (gender ?? '').trim().toLowerCase();
  if (g.startsWith('der')) return 'der';
  if (g === 'die')          return 'die';
  if (g === 'das')          return 'das';
  return '';
}

function mapGender(gender: string | undefined): FlashcardGender {
  const article = mapArticle(gender);
  if (article === 'der') return 'masculine';
  if (article === 'die') return 'feminine';
  if (article === 'das') return 'neuter';
  return '';
}

// ─── Card transformer ─────────────────────────────────────────────────────────

function toStaticFlashcard(
  raw: RawCard,
  level: StaticFlashcard['level'],
  chapterId: string,
): StaticFlashcard {
  const examples: StaticFlashcard['examples'] = [];
  if (raw.examples?.length) {
    for (const ex of raw.examples) {
      if (ex?.german) examples.push({ de: ex.german, en: ex.english ?? '' });
    }
  } else {
    if (raw.example1?.german) examples.push({ de: raw.example1.german, en: raw.example1.english });
    if (raw.example2?.german) examples.push({ de: raw.example2.german, en: raw.example2.english });
  }

  return {
    id:           raw.id,
    level,
    theme:        chapterId,
    word:         raw.german,
    translation:  raw.english,
    article:      mapArticle(raw.gender),
    gender:       mapGender(raw.gender),
    plural:       raw.plural || undefined,
    forms:        raw.forms ?? null,
    partOfSpeech: mapPoS(raw.partOfSpeech),
    pronunciation: raw.phonetics || undefined,
    examples,
    tags:         raw.tags ?? [],
    source:       'static',
  };
}

// ─── Build the deck index: level → chapterId → cards ─────────────────────────

type DeckIndex = Map<string, Map<string, StaticFlashcard[]>>;

// Module-level so the lazy letter decks can be merged in after the initial build.
const DECK_INDEX: DeckIndex = new Map();

/**
 * The same cards keyed by theme alone, in the order they were authored.
 *
 * DECK_INDEX groups by CEFR level first, so gathering a theme across levels
 * hands back blocks — every A1 card, then every A2 card. For a curated deck
 * whose order carries meaning that is destructive: the Endungen and Wortfamilien
 * decks open each family with a rule card and then list its words, and those
 * words are not all at the rule's level. 44 of the 64 topic decks span more than
 * one level, so this was most of them, and the theme picker defaults to deck
 * order precisely because that order is supposed to mean something.
 */
const THEME_INDEX: Map<string, StaticFlashcard[]> = new Map();

/**
 * A rule card introduces a family instead of teaching a word, so it has no CEFR
 * level of its own — it carries one only because every card needs one. Filtering
 * a theme to a single level would therefore strip families of the very rule that
 * explains them, which is why these ride along with every level of their theme.
 *
 * The marker is 'regelkarte', not 'regel': the auto-verkehr deck already uses
 * 'regel' as a topic tag for actual traffic rules (rechts vor links), and keying
 * off that would inject its C1 cards into every level of that deck.
 */
const RULE_TAG = 'regelkarte';

function isRuleCard(card: StaticFlashcard): boolean {
  // Array.isArray rather than a bare .includes: three cards in a2Flashcards
  // had their fields written one key out of step, so `tags` held the frequency
  // rank — the number 400. Calling .includes on it threw, and because this runs
  // inside a .some() over every card of a theme, one malformed card took the
  // whole deck down. A2 / a2-chapter-10-reasons-connectors would not open.
  //
  // The data is repaired, but the guard stays: a deck should not be destroyed
  // by one bad field, and nothing else in the pipeline validates this.
  return Array.isArray(card.tags) && card.tags.includes(RULE_TAG);
}

function add(card: StaticFlashcard) {
  if (!DECK_INDEX.has(card.level)) DECK_INDEX.set(card.level, new Map());
  const lvl = DECK_INDEX.get(card.level)!;
  if (!lvl.has(card.theme)) lvl.set(card.theme, []);
  lvl.get(card.theme)!.push(card);

  if (!THEME_INDEX.has(card.theme)) THEME_INDEX.set(card.theme, []);
  THEME_INDEX.get(card.theme)!.push(card);
}

/**
 * One level of a theme, plus that theme's rule cards from every other level,
 * back in authored order — so each family still opens with the rule that
 * explains it. A theme with no rule cards (every chapter and letter deck) is
 * handed back exactly as it was.
 */
function withRuleCards(theme: string, atLevel: StaticFlashcard[]): StaticFlashcard[] {
  const authored = THEME_INDEX.get(theme);
  if (!authored || !authored.some(isRuleCard)) return atLevel;
  const wanted = new Set(atLevel.map((card) => card.id));
  return authored.filter((card) => wanted.has(card.id) || isRuleCard(card));
}

/** Add one topic/letter-shaped deck to the index (theme = the deck's label). */
function addDeck(deck: TopicwiseDeck) {
  const deckLevel = deck.level.toUpperCase() as StaticFlashcard['level'];
  const theme = deck.theme || deck.topicTitle;
  for (const raw of deck.flashcards) {
    // A card may declare its own level (a mixed-level theme); otherwise it
    // inherits the deck's level. Keeps single-level decks working unchanged.
    const level = (raw.level ? raw.level.toUpperCase() : deckLevel) as StaticFlashcard['level'];
    add(toStaticFlashcard(raw, level, theme));
  }
}

function buildIndex(): void {

  // A1: { chapters: [...] }
  const a1Chapters = (a1Raw as unknown as { chapters: RawChapter[] }).chapters;
  for (const ch of a1Chapters) {
    for (const raw of ch.flashcards) {
      add(toStaticFlashcard(raw, 'A1', ch.chapterId));
    }
  }

  // A2: direct array of chapters
  const a2Chapters = a2Raw as unknown as RawChapter[];
  for (const ch of a2Chapters) {
    const level = (ch.level?.toUpperCase() as StaticFlashcard['level']) ?? 'A2';
    for (const raw of ch.flashcards) {
      add(toStaticFlashcard(raw, level, ch.chapterId));
    }
  }

  // B1: flat array, chapter derived from card ID
  const b1Cards = b1Raw as unknown as RawCard[];
  for (const raw of b1Cards) {
    add(toStaticFlashcard(raw, 'B1', b1ChapterFromId(raw.id)));
  }

  // Topic-wise and letter-wise decks are merged in on demand by
  // ensureTopicDecks() / ensureLetterwise() — see the notes at the top.
}

buildIndex();

// ─── Public API ───────────────────────────────────────────────────────────────

export async function getStaticFlashcards(
  level: string,
  chapterId?: string,
): Promise<StaticFlashcard[]> {
  if (needsLetterwise(level, chapterId)) await ensureLetterwise();
  await ensureTopicDecks(level, chapterId);
  const lvl = DECK_INDEX.get(level.toUpperCase());
  if (!lvl) return [];
  if (!chapterId) return [...lvl.values()].flat();
  const atLevel = lvl.get(chapterId) ?? [];
  // A theme with nothing at this level stays empty, so callers can still tell
  // "no cards here" apart from "rule cards only".
  if (atLevel.length === 0) return [];
  return withRuleCards(chapterId, atLevel);
}

/**
 * Theme names for a level. Answered from the eager index plus the statically
 * known letter theme names, so listing themes never downloads the letter decks.
 */
export async function getStaticThemesForLevel(level: string): Promise<string[]> {
  const upper = level.toUpperCase();
  const lvl = DECK_INDEX.get(upper);
  const themes = new Set(lvl ? lvl.keys() : []);
  // Both lazy deck families answer from metadata — no card data downloaded.
  if (upper === LETTERWISE_LEVEL) for (const t of LETTERWISE_THEMES) themes.add(t);
  for (const entry of TOPICWISE_MANIFEST) {
    if (entry.levels.includes(upper)) themes.add(entry.theme);
  }
  return [...themes];
}

// Every card for a theme. With `level` it scopes to that CEFR level; without it
// (the "any / random level" case) it gathers the whole theme across all levels.
// Unlike a level-less getStaticFlashcards() it never falls back to a catch-all —
// an unknown theme returns [], not the entire library.
export async function getStaticFlashcardsForTheme(
  theme: string,
  level?: string,
): Promise<StaticFlashcard[]> {
  if (level) return getStaticFlashcards(level, theme);
  if (LETTERWISE_THEME_SET.has(theme)) await ensureLetterwise();
  await ensureTopicDecks(undefined, theme);
  // Authored order, not level-grouped order — see THEME_INDEX.
  return [...(THEME_INDEX.get(theme) ?? [])];
}

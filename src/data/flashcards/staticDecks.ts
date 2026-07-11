import type { StaticFlashcard } from '../../types/flashcards';
import type { FlashcardPartOfSpeech, FlashcardArticle, FlashcardGender } from '../../types';

import a1Raw from './a1_flashcards/a1Flashcards.json';
import a2Raw from './a2_flashcards/a2Flashcards.json';
import b1Raw from './b1_flashcards/b1Flashcards.json';
import { TOPICWISE_DECKS } from './topicwise';
import { LETTERWISE_DECKS } from './letterwise';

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

function buildIndex(): DeckIndex {
  const index: DeckIndex = new Map();

  function add(card: StaticFlashcard) {
    if (!index.has(card.level)) index.set(card.level, new Map());
    const lvl = index.get(card.level)!;
    if (!lvl.has(card.theme)) lvl.set(card.theme, []);
    lvl.get(card.theme)!.push(card);
  }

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

  // Topic-wise + letter-wise decks: theme = the deck's `theme` label (matches
  // the dropdown), level = the deck's declared CEFR level. See the respective
  // ./topicwise/index.ts and ./letterwise/index.ts manifests.
  for (const deck of [...TOPICWISE_DECKS, ...LETTERWISE_DECKS]) {
    const deckLevel = deck.level.toUpperCase() as StaticFlashcard['level'];
    const theme = deck.theme || deck.topicTitle;
    for (const raw of deck.flashcards) {
      // A card may declare its own level (a mixed-level theme); otherwise it
      // inherits the deck's level. Keeps single-level decks working unchanged.
      const level = (raw.level ? raw.level.toUpperCase() : deckLevel) as StaticFlashcard['level'];
      add(toStaticFlashcard(raw, level, theme));
    }
  }

  return index;
}

const DECK_INDEX: DeckIndex = buildIndex();

// ─── Public API ───────────────────────────────────────────────────────────────

export function getStaticFlashcards(
  level: string,
  chapterId?: string,
): StaticFlashcard[] {
  const lvl = DECK_INDEX.get(level.toUpperCase());
  if (!lvl) return [];
  if (!chapterId) return [...lvl.values()].flat();
  return lvl.get(chapterId) ?? [];
}

export function getStaticThemesForLevel(level: string): string[] {
  const lvl = DECK_INDEX.get(level.toUpperCase());
  if (!lvl) return [];
  return [...lvl.keys()];
}

// Every card for a theme. With `level` it scopes to that CEFR level; without it
// (the "any / random level" case) it gathers the whole theme across all levels.
// Unlike a level-less getStaticFlashcards() it never falls back to a catch-all —
// an unknown theme returns [], not the entire library.
export function getStaticFlashcardsForTheme(
  theme: string,
  level?: string,
): StaticFlashcard[] {
  if (level) return getStaticFlashcards(level, theme);
  const out: StaticFlashcard[] = [];
  for (const themes of DECK_INDEX.values()) {
    const cards = themes.get(theme);
    if (cards) out.push(...cards);
  }
  return out;
}

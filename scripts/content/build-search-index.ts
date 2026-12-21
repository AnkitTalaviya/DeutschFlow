/**
 * Build the content search index.
 *
 * Everything searchable lives in modules that are deliberately expensive to
 * load: grammarTopics is a 1.6 MB chunk, the decks another 1.4 MB. A search
 * screen that imported them would drag the whole library into the bundle just
 * to match a string against a title.
 *
 * So the titles are extracted here, at build time, into one small module the
 * search page can import cheaply. Same reasoning — and the same drift test — as
 * build-deck-manifest.ts.
 *
 * Regenerate:  npx tsx scripts/content/build-search-index.ts
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { FLASHCARD_THEMES } from '../../src/data/themes';
import { TOPICWISE_MANIFEST } from '../../src/data/flashcards/topicwise/manifest.generated';
import {
  GRAMMAR_TOPIC_FLAT,
  loadGrammarTopicsForLevel,
} from '../../src/data/grammarTopics';
import { CLOZE_TASKS } from '../../src/data/training/clozeTasks';
import { READING_TASKS } from '../../src/data/training/readingTasks';
import { PRODUCTION_TASKS } from '../../src/data/training/productionTasks';
import { BANK_TASKS } from '../../src/data/training/bankTasks';
import { MATCHING_TASKS } from '../../src/data/training/matchingTasks';
import { ERROR_TASKS } from '../../src/data/training/errorTasks';
import { ORDER_TASKS } from '../../src/data/training/orderTasks';
import { DICTATION_TASKS } from '../../src/data/training/dictationTasks';
import type { CEFRLevel } from '../../src/types';

const OUT = resolve(process.cwd(), 'src/data/search/index.generated.ts');
const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface Entry {
  kind: 'deck' | 'grammar' | 'training' | 'tool';
  id: string;
  title: string;
  subtitle?: string;
  level?: string;
  group?: string;
  quiz?: boolean;
  keywords?: string;
}

const entries: Entry[] = [];

// ── Flashcard decks ─────────────────────────────────────────────────────────
// Keyed by theme label, which is the contract between themes.ts and the decks.
const byTheme = new Map(TOPICWISE_MANIFEST.map((d) => [d.theme, d]));
for (const theme of FLASHCARD_THEMES) {
  const deck = byTheme.get(theme.label);
  entries.push({
    kind: 'deck',
    id: theme.label,
    title: theme.label,
    subtitle: theme.description,
    level: deck?.levels?.length ? deck.levels.join(', ') : undefined,
    group: deck ? `${deck.count} Karten` : undefined,
    keywords: theme.id.replace(/-/g, ' '),
  });
}

// ── Grammar topics (and the quizzes that hang off them) ─────────────────────
await Promise.all(LEVELS.map((level) => loadGrammarTopicsForLevel(level)));
for (const topic of GRAMMAR_TOPIC_FLAT) {
  const quiz = Array.isArray(topic.quiz) && topic.quiz.length > 0;
  entries.push({
    kind: 'grammar',
    id: topic.id,
    title: topic.title,
    subtitle: typeof topic.summary === 'string' ? topic.summary : undefined,
    level: topic.level,
    group: typeof topic.category === 'string' ? topic.category : undefined,
    quiz,
    keywords: topic.id.replace(/-/g, ' '),
  });
}

// ── Zertifikatstraining ─────────────────────────────────────────────────────
const SECTION: Record<string, string> = {
  sprachbausteine: 'Sprachbausteine',
  lesen: 'Leseverstehen',
  hoeren: 'Hörverstehen',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
};
const training = [
  ...CLOZE_TASKS, ...READING_TASKS, ...PRODUCTION_TASKS, ...BANK_TASKS,
  ...MATCHING_TASKS, ...ERROR_TASKS, ...ORDER_TASKS, ...DICTATION_TASKS,
];
// The format is how a learner refers to these ("the Wortbank one", "Diktat"),
// but it lives only in the data shape — no title contains it. Without this,
// searching a format name returns nothing at all.
const FORMAT_WORDS: Record<string, string> = {
  bank: 'wortbank luckentext wortschatz einsetzen',
  matching: 'zuordnung zuordnen matching',
  error: 'fehler finden korrektur fehlerkorrektur',
  order: 'reihenfolge satzbau ordnen wortstellung',
  dictation: 'diktat horen und schreiben',
  truefalse: 'richtig falsch steht nicht im text',
};

for (const task of training) {
  const format = 'format' in task && typeof task.format === 'string' ? task.format : '';
  const formatWords = FORMAT_WORDS[format]
    ?? (task.skill === 'schreiben' || task.skill === 'sprechen'
      ? 'freier text produktion'
      : 'auswahl multiple choice luckentext');
  entries.push({
    kind: 'training',
    id: task.id,
    title: task.title,
    subtitle: task.focus,
    level: task.level,
    group: SECTION[task.skill] ?? task.skill,
    keywords: `zertifikatstraining prufung ${formatWords} ${task.id.replace(/-/g, ' ')}`,
  });
}

// ── Tools and screens ───────────────────────────────────────────────────────
// Hand-written because they are not content: a learner who types "streak" or
// "wörterbuch" is looking for a screen, and nothing else in the index knows
// these exist.
const TOOLS: Entry[] = [
  { kind: 'tool', id: 'dictionary', title: 'Wörterbuch', subtitle: 'Dictionary — look up any German word', keywords: 'dictionary worterbuch lookup translate ubersetzen pons' },
  { kind: 'tool', id: 'srs', title: 'Vokabeln üben', subtitle: 'Spaced repetition review', keywords: 'srs flashcards karteikarten vokabeln review wiederholen study' },
  { kind: 'tool', id: 'quizzes', title: 'Grammatik-Quiz', subtitle: 'Every grammar quiz, by level and section', keywords: 'quiz quizzes test grammatik grammar practice uben' },
  { kind: 'tool', id: 'training', title: 'Zertifikatstraining', subtitle: 'Exam formats A1–C2, all five sections', keywords: 'zertifikat training prufung exam telc goethe lesen horen schreiben sprechen' },
  { kind: 'tool', id: 'grammar-browser', title: 'Grammatik', subtitle: 'Browse every grammar topic A1–C2', keywords: 'grammar grammatik topics regeln rules browse' },
  { kind: 'tool', id: 'phrasebook', title: 'Phrasebook', subtitle: 'Ready-made phrases by situation', keywords: 'phrasebook phrases redemittel satze situations' },
  { kind: 'tool', id: 'starred', title: 'Markierte Vokabeln', subtitle: 'Words you starred', keywords: 'starred favourites favorites saved markiert vokabeln' },
  { kind: 'tool', id: 'games', title: 'Spiele', subtitle: 'Spelling Bee, Word Duel, Word Scramble', keywords: 'games spiele spelling bee word duel scramble multiplayer challenge' },
  { kind: 'tool', id: 'story', title: 'KI-Geschichten', subtitle: 'AI story generator', keywords: 'story stories ai ki geschichte generator lesen' },
  { kind: 'tool', id: 'quiz', title: 'Aussprache', subtitle: 'Pronunciation practice with speech feedback', keywords: 'pronunciation aussprache speaking sprechen accent phonetics' },
  { kind: 'tool', id: 'tutor', title: 'Tutor', subtitle: 'Ask anything about German and get tested on it', keywords: 'tutor ai ki chat frage fragen erklaren explain question ask help hilfe lehrer teacher correct korrigieren' },
  { kind: 'tool', id: 'sprechen', title: 'Sprechen', subtitle: 'Conversation practice', keywords: 'speaking sprechen conversation gesprach unterhaltung' },
  { kind: 'tool', id: 'daily-tips', title: 'Tipp des Tages', subtitle: 'Daily tips', keywords: 'tips tipp daily taglich hinweis' },
  { kind: 'tool', id: 'profile', title: 'Profil & Fortschritt', subtitle: 'Streak, XP, level and stats', keywords: 'profile profil streak xp level stats fortschritt progress settings einstellungen' },
  { kind: 'tool', id: 'credits', title: 'Credits & KI', subtitle: 'AI credits, API key and usage', keywords: 'credits ki ai api key quota usage guthaben' },
  { kind: 'tool', id: 'billing', title: 'Abo & Zahlung', subtitle: 'Plans and payment', keywords: 'billing abo payment zahlung subscription plan upgrade kaufen' },
];
entries.push(...TOOLS);

// ── Guards ──────────────────────────────────────────────────────────────────
for (const e of entries) {
  if (!e.id || !e.title) throw new Error(`entry without id/title: ${JSON.stringify(e)}`);
}
const seen = new Set<string>();
for (const e of entries) {
  const key = `${e.kind}:${e.id}`;
  if (seen.has(key)) throw new Error(`duplicate entry: ${key}`);
  seen.add(key);
}

const body = entries
  .map((e) => `  ${JSON.stringify(e)},`)
  .join('\n');

const out = `// AUTO-GENERATED by scripts/content/build-search-index.ts — do not edit by hand.
// Regenerate:  npx tsx scripts/content/build-search-index.ts
//
// Titles only. The modules these come from are the two biggest chunks in the
// build, and the search screen must not pull them in just to match a string.

export type SearchKind = 'deck' | 'grammar' | 'training' | 'tool';

export interface SearchEntry {
  kind: SearchKind;
  /** Navigation target: theme label for decks, topic id for grammar, task id for training, AppView for tools. */
  id: string;
  title: string;
  subtitle?: string;
  level?: string;
  /** Section, category or card count — whatever situates the result. */
  group?: string;
  /** Grammar topics only: this topic also has a quiz. */
  quiz?: boolean;
  /** Extra text worth matching that the learner never sees. */
  keywords?: string;
}

export const SEARCH_INDEX: SearchEntry[] = [
${body}
];
`;

writeFileSync(OUT, out, 'utf-8');
const counts = entries.reduce<Record<string, number>>((acc, e) => {
  acc[e.kind] = (acc[e.kind] ?? 0) + 1;
  return acc;
}, {});
counts.quiz = entries.filter((e) => e.quiz).length;
console.log(`search index: ${entries.length} entries ${JSON.stringify(counts)} -> ${OUT}`);

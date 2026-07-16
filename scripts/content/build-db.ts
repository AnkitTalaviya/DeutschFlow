/**
 * Build the local content database.
 *
 *   npm run content:build
 *
 * Reads the app's OWN content modules (so the database always mirrors exactly
 * what the app ships) and writes a single SQLite file:
 *
 *   content/db/deutschflow.db
 *
 * Zero new dependencies: Node's built-in `node:sqlite` + the existing `tsx`.
 *
 * The import is LOSSLESS — any source field that has no dedicated column is
 * kept in `card.extra` / `learn_chapter.raw` as JSON.
 *
 * It also VALIDATES: every card is cross-checked against the app's public
 * flashcard API (staticDecks), so a mismatch fails the build rather than
 * silently shipping a database that disagrees with the app.
 *
 * No user data ever lives here (progress, streaks, SRS schedules stay in
 * Postgres) — this database holds static learning content only.
 */
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FLASHCARD_THEMES, THEME_CATEGORIES } from '../../src/data/themes';
import { TOPICWISE_DECKS } from '../../src/data/flashcards/topicwise';
import { LETTERWISE_DECKS } from '../../src/data/flashcards/letterwise';
import a1Raw from '../../src/data/flashcards/a1_flashcards/a1Flashcards.json';
import a2Raw from '../../src/data/flashcards/a2_flashcards/a2Flashcards.json';
import b1Raw from '../../src/data/flashcards/b1_flashcards/b1Flashcards.json';
import {
  getStaticThemesForLevel,
  getStaticFlashcardsForTheme,
} from '../../src/data/flashcards/staticDecks';
import { QUIZZES } from '../../src/data/quizzes';
import { GRAMMAR_TOPICS_BY_LEVEL, loadGrammarTopicsForLevel } from '../../src/data/grammarTopics';
import { LEARNING_CHAPTERS_BY_LEVEL } from '../../src/data/learn';
import type { CEFRLevel } from '../../src/types';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DB_DIR = path.join(ROOT, 'content', 'db');
const DB_FILE = path.join(DB_DIR, 'deutschflow.db');
const SCHEMA = path.join(DB_DIR, 'schema.sql');

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

type Json = Record<string, unknown>;
const j = (v: unknown) => (v === undefined || v === null ? null : JSON.stringify(v));
/** Bind-safe text: null, or a string (objects/numbers get stringified). */
const s = (v: unknown): string | null => {
  if (v === undefined || v === null || v === '') return null;
  return typeof v === 'string' ? v : String(v);
};
/** Structural faults — these fail the build. */
const errors: { kind: string; detail: string }[] = [];
/** Pre-existing content gaps — reported, queryable, but don't block the build. */
const warnings: { kind: string; detail: string }[] = [];
const err = (kind: string, detail: string) => errors.push({ kind, detail });
const warn = (kind: string, detail: string) => warnings.push({ kind, detail });

// ── 1. Authoritative (level, theme) per card, straight from the app's API ────
// This is what the app actually serves. Every raw card must appear here.
const placement = new Map<string, { level: string; theme: string }>();
for (const level of LEVELS) {
  for (const theme of await getStaticThemesForLevel(level)) {
    for (const card of await getStaticFlashcardsForTheme(theme, level)) {
      placement.set(card.id, { level, theme });
    }
  }
}

// ── 2. Collect raw decks (lossless) from every source ────────────────────────
interface RawDeck {
  id: string;
  kind: 'level' | 'topic' | 'letter';
  slug: string;
  title: string;
  level?: string;
  category?: string;
  icon?: string;
  description?: string;
  sourceFile: string;
  cards: Json[];
}
const decks: RawDeck[] = [];

// A1 — { chapters: [{ chapterId, chapterTitle, flashcards }] }
for (const ch of (a1Raw as unknown as { chapters: Json[] }).chapters) {
  decks.push({
    id: `level:${ch.chapterId}`, kind: 'level', slug: String(ch.chapterId),
    title: String(ch.chapterTitle), level: 'A1',
    sourceFile: 'src/data/flashcards/a1_flashcards/a1Flashcards.json',
    cards: ch.flashcards as Json[],
  });
}
// A2 — a bare array of chapters
for (const ch of a2Raw as unknown as Json[]) {
  decks.push({
    id: `level:${ch.chapterId}`, kind: 'level', slug: String(ch.chapterId),
    title: String(ch.chapterTitle), level: String(ch.level ?? 'A2').toUpperCase(),
    sourceFile: 'src/data/flashcards/a2_flashcards/a2Flashcards.json',
    cards: ch.flashcards as Json[],
  });
}
// B1 — a flat array of cards; the chapter is derived from the card id, so group
// by the placement the app itself computed.
{
  const byTheme = new Map<string, Json[]>();
  for (const raw of b1Raw as unknown as Json[]) {
    const p = placement.get(String(raw.id));
    if (!p) { err('card_not_served', `B1 card not served by the app: ${raw.id}`); continue; }
    if (!byTheme.has(p.theme)) byTheme.set(p.theme, []);
    byTheme.get(p.theme)!.push(raw);
  }
  for (const [theme, cards] of byTheme) {
    decks.push({
      id: `level:${theme}`, kind: 'level', slug: theme,
      title: theme.replace(/^b1-chapter-\d+-/, '').replace(/-/g, ' '),
      level: 'B1',
      sourceFile: 'src/data/flashcards/b1_flashcards/b1Flashcards.json',
      cards,
    });
  }
}
// Topic-wise + letter-wise manifests
for (const [list, kind] of [[TOPICWISE_DECKS, 'topic'], [LETTERWISE_DECKS, 'letter']] as const) {
  for (const d of list as unknown as Json[]) {
    decks.push({
      id: `${kind}:${d.topicId}`, kind, slug: String(d.topicId),
      title: String(d.topicTitle ?? d.theme),
      level: String(d.level ?? '').toUpperCase() || undefined,
      category: d.category as string | undefined,
      icon: d.icon as string | undefined,
      description: d.description as string | undefined,
      sourceFile: `src/data/flashcards/${kind}wise/`,
      cards: d.flashcards as Json[],
    });
  }
}

// ── 3. Write the database ────────────────────────────────────────────────────
fs.mkdirSync(DB_DIR, { recursive: true });
for (const f of [DB_FILE, `${DB_FILE}-wal`, `${DB_FILE}-shm`]) {
  if (fs.existsSync(f)) fs.unlinkSync(f);
}
const db = new DatabaseSync(DB_FILE);
db.exec(fs.readFileSync(SCHEMA, 'utf8'));
db.exec('BEGIN');

// themes
const insCat = db.prepare('INSERT INTO theme_category (id,label,icon,sort_order) VALUES (?,?,?,?)');
for (const c of THEME_CATEGORIES) insCat.run(c.id, c.label, c.icon, c.order);
const insTheme = db.prepare(
  'INSERT INTO theme (id,label,description,category_id,curated) VALUES (?,?,?,?,?)',
);
for (const t of FLASHCARD_THEMES) {
  insTheme.run(t.id, t.label, t.description, t.category, t.curated ? 1 : 0);
}

// decks + cards
const insDeck = db.prepare(
  `INSERT INTO deck (id,kind,slug,title,theme_label,level,category,icon,description,card_count,source_file)
   VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
);
const insCard = db.prepare(
  `INSERT INTO card (id,deck_id,position,german,english,level,part_of_speech,gender,plural,phonetics,
                     form_present,form_preterite,form_perfect,tags,extra)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
);
const insEx = db.prepare('INSERT INTO card_example (card_id,idx,german,english) VALUES (?,?,?,?)');

const CORE = new Set([
  'id', 'german', 'english', 'level', 'partOfSpeech', 'gender', 'plural', 'phonetics',
  'forms', 'tags', 'examples', 'example1', 'example2',
]);
const seenCards = new Set<string>();

for (const d of decks) {
  // A deck's theme is whatever the app placed its cards under.
  const themes = new Set(
    d.cards.map((c) => placement.get(String(c.id))?.theme).filter(Boolean) as string[],
  );
  if (themes.size > 1) err('deck_multi_theme', `deck ${d.id} spans multiple themes: ${[...themes].join(', ')}`);
  const themeLabel = [...themes][0] ?? null;

  insDeck.run(
    d.id, d.kind, d.slug, d.title, themeLabel, s(d.level),
    s(d.category), s(d.icon), s(d.description), d.cards.length, d.sourceFile,
  );

  d.cards.forEach((raw, i) => {
    const id = String(raw.id);
    if (seenCards.has(id)) { err('duplicate_card_id', `duplicate card id: ${id}`); return; }
    seenCards.add(id);

    const p = placement.get(id);
    if (!p) { err('card_not_served', `card not served by the app: ${id} (deck ${d.id})`); return; }

    const forms = (raw.forms ?? {}) as Json;
    const extra: Json = {};
    for (const [k, v] of Object.entries(raw)) if (!CORE.has(k)) extra[k] = v;

    insCard.run(
      id, d.id, i, String(raw.german), String(raw.english),
      p.level,                                   // effective level, exactly as the app computes it
      s(raw.partOfSpeech), s(raw.gender), s(raw.plural), s(raw.phonetics),
      s(forms.present), s(forms.preterite), s(forms.perfect),
      j(raw.tags ?? []),
      Object.keys(extra).length ? j(extra) : null,
    );

    // examples: prefer the `examples[]` array, else example1/example2
    const exs = (raw.examples as Json[] | undefined)?.length
      ? (raw.examples as Json[])
      : [raw.example1, raw.example2].filter(Boolean) as Json[];
    exs.forEach((ex, k) => {
      const de = s(ex?.german);
      if (!de) return;
      insEx.run(id, k, de, s(ex?.english));
    });
  });
}

// quizzes
const insQuiz = db.prepare(
  'INSERT INTO quiz (id,title,subtitle,category,icon,levels,description,question_count) VALUES (?,?,?,?,?,?,?,?)',
);
const insQQ = db.prepare(
  `INSERT INTO quiz_question (id,quiz_id,position,type,difficulty,prompt,options,tokens,correct_answer,explanation)
   VALUES (?,?,?,?,?,?,?,?,?,?)`,
);
for (const q of QUIZZES) {
  insQuiz.run(q.id, q.title, q.subtitle ?? null, q.category, q.icon, j(q.levels), q.description, q.questions.length);
  q.questions.forEach((qq, i) => {
    insQQ.run(qq.id, q.id, i, qq.type, qq.difficulty, qq.prompt,
      j(qq.options ?? null), j(qq.tokens ?? null), j(qq.correctAnswer), qq.explanation);
    // integrity: the correct answer must be one of the offered options
    if ((qq.type === 'multiple_choice' || qq.type === 'true_false')
        && !(qq.options ?? []).includes(qq.correctAnswer as string)) {
      err('quiz_answer_not_in_options', `quiz ${q.id}/${qq.id}: correct answer is not among the options`);
    }
  });
}

// grammar (B2/C1/C2 are lazy-loaded — pull them in so the DB is complete)
for (const lvl of ['B2', 'C1', 'C2'] as CEFRLevel[]) await loadGrammarTopicsForLevel(lvl);
const insGT = db.prepare(
  `INSERT INTO grammar_topic (id,level,title,summary,explanation,why_it_matters,quick_tip,common_mistakes,examples,quiz_count)
   VALUES (?,?,?,?,?,?,?,?,?,?)`,
);
const insGQ = db.prepare(
  `INSERT INTO grammar_question (id,topic_id,position,type,prompt,options,tokens,correct_answer,explanation)
   VALUES (?,?,?,?,?,?,?,?,?)`,
);
const grammarIds = new Set<string>();
for (const level of LEVELS) {
  for (const t of GRAMMAR_TOPICS_BY_LEVEL[level] ?? []) {
    if (grammarIds.has(t.id)) { err('duplicate_grammar_id', `duplicate grammar topic id: ${t.id}`); continue; }
    grammarIds.add(t.id);
    insGT.run(t.id, t.level, t.title, t.summary, t.explanation, t.whyItMatters, t.quickTip,
      j(t.commonMistakes), j(t.examples), t.quiz.length);
    t.quiz.forEach((q, i) => {
      insGQ.run(q.id, t.id, i, q.type, q.prompt, j(q.options ?? null), j(q.tokens ?? null),
        j(q.correctAnswer), q.explanation);
    });
  }
}

// learn path
const insLC = db.prepare(
  `INSERT INTO learn_chapter (id,level,ord,title,subtitle,real_life_goal,estimated_minutes,difficulty,
                              outcomes,grammar_topic_ids,vocab_themes,raw)
   VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
);
for (const level of LEVELS) {
  for (const ch of LEARNING_CHAPTERS_BY_LEVEL[level] ?? []) {
    insLC.run(ch.id, ch.level, ch.order, ch.title, ch.subtitle ?? null, ch.realLifeGoal ?? null,
      ch.estimatedMinutes ?? null, ch.difficulty ?? null,
      j(ch.outcomes ?? []), j(ch.grammarTopicIds ?? []), j(ch.vocabThemes ?? []), JSON.stringify(ch));
    // integrity: a chapter must not point at a grammar topic that doesn't exist
    for (const gid of ch.grammarTopicIds ?? []) {
      if (!grammarIds.has(gid)) warn('learn_grammar_ref_missing', `learn chapter ${ch.id} → unknown grammar topic "${gid}"`);
    }
  }
}

db.exec('COMMIT');

// ── 4. Cross-check: the DB must agree with the app, card for card ────────────
const dbCards = db.prepare('SELECT COUNT(*) AS n FROM card').get() as { n: number };
if (dbCards.n !== placement.size) {
  err('card_count_drift', `card count mismatch — app serves ${placement.size}, database has ${dbCards.n}`);
}

// meta + the integrity report itself, so it's queryable like any other content
db.exec('BEGIN');
const insMeta = db.prepare('INSERT INTO meta (key,value) VALUES (?,?)');
insMeta.run('built_at', new Date().toISOString());
insMeta.run('schema_version', '1');
insMeta.run('source', 'app content modules (src/data/**)');
insMeta.run('errors', String(errors.length));
insMeta.run('warnings', String(warnings.length));
const insIssue = db.prepare('INSERT INTO integrity_issue (severity,kind,detail) VALUES (?,?,?)');
for (const e of errors) insIssue.run('error', e.kind, e.detail);
for (const w of warnings) insIssue.run('warning', w.kind, w.detail);
db.exec('COMMIT');

// ── 5. Report ────────────────────────────────────────────────────────────────
const one = (sql: string) => (db.prepare(sql).get() as Record<string, number>);
const rows = (sql: string) => db.prepare(sql).all() as Record<string, unknown>[];

console.log('\n═══ Deutschflow content database ═══');
console.log(`  file: content/db/deutschflow.db  (${(fs.statSync(DB_FILE).size / 1024 / 1024).toFixed(2)} MB)\n`);
console.log(`  decks              ${one('SELECT COUNT(*) n FROM deck').n}`);
console.log(`  cards              ${one('SELECT COUNT(*) n FROM card').n}`);
console.log(`  card examples      ${one('SELECT COUNT(*) n FROM card_example').n}`);
console.log(`  themes             ${one('SELECT COUNT(*) n FROM theme').n}  (${one('SELECT COUNT(*) n FROM theme_category').n} categories)`);
console.log(`  quizzes            ${one('SELECT COUNT(*) n FROM quiz').n}  → ${one('SELECT COUNT(*) n FROM quiz_question').n} questions`);
console.log(`  grammar topics     ${one('SELECT COUNT(*) n FROM grammar_topic').n}  → ${one('SELECT COUNT(*) n FROM grammar_question').n} questions`);
console.log(`  learn chapters     ${one('SELECT COUNT(*) n FROM learn_chapter').n}`);

console.log('\n  cards by deck kind');
for (const r of rows('SELECT kind, COUNT(*) decks, SUM(card_count) cards FROM deck GROUP BY kind ORDER BY kind'))
  console.log(`    ${String(r.kind).padEnd(8)} ${String(r.decks).padStart(3)} decks  ${String(r.cards).padStart(5)} cards`);

console.log('\n  cards by CEFR level');
for (const r of rows('SELECT * FROM v_level_counts'))
  console.log(`    ${String(r.level).padEnd(4)} ${String(r.cards).padStart(5)}`);

db.close();

// ── 6. Integrity ─────────────────────────────────────────────────────────────
if (warnings.length) {
  const byKind = new Map<string, number>();
  for (const w of warnings) byKind.set(w.kind, (byKind.get(w.kind) ?? 0) + 1);
  console.log(`\n  ⚠ ${warnings.length} warning(s) — pre-existing content gaps, not build failures:`);
  for (const [kind, n] of byKind) console.log(`    ${kind}  ×${n}`);
  console.log('    inspect:  npm run content:query "SELECT * FROM integrity_issue WHERE severity=\'warning\'"');
}

if (errors.length) {
  console.error(`\n✗ ${errors.length} ERROR(s) — the database disagrees with the app:`);
  for (const e of errors.slice(0, 20)) console.error(`   • [${e.kind}] ${e.detail}`);
  if (errors.length > 20) console.error(`   … and ${errors.length - 20} more`);
  process.exit(1);
}

console.log('\n✓ built and validated — the database agrees with the app, card for card.\n');

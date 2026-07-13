-- ═══════════════════════════════════════════════════════════════════════════
--  Deutschflow — local content database
-- ═══════════════════════════════════════════════════════════════════════════
--
--  ONE local SQLite file that holds ALL static learning content:
--  flashcard decks & cards, quizzes & questions, grammar topics & their
--  practice questions, the flashcard themes, and the learn-path chapters.
--
--  Built from the app's own content modules by `npm run content:build`, so the
--  database always mirrors exactly what the app ships. Query it with
--  `npm run content:query "SELECT ..."` — one place to get everything from.
--
--  This file is generated/rebuilt; it never holds user data (no progress,
--  streaks, SRS schedules). Those stay in Postgres, untouched.
-- ═══════════════════════════════════════════════════════════════════════════

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;

-- ── Build metadata ─────────────────────────────────────────────────────────
CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- ── Themes (the flashcard theme picker) ────────────────────────────────────
CREATE TABLE theme_category (
  id         TEXT PRIMARY KEY,
  label      TEXT NOT NULL,
  icon       TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE theme (
  id          TEXT PRIMARY KEY,
  label       TEXT NOT NULL UNIQUE,   -- decks join to this by label
  description TEXT,
  category_id TEXT REFERENCES theme_category(id),
  curated     INTEGER NOT NULL DEFAULT 0   -- 1 = a bundled static deck exists
);

-- ── Flashcard decks & cards ────────────────────────────────────────────────
CREATE TABLE deck (
  id          TEXT PRIMARY KEY,       -- "<kind>:<slug>"  e.g. topic:chapter-1
  kind        TEXT NOT NULL CHECK (kind IN ('level', 'topic', 'letter')),
  slug        TEXT NOT NULL,
  title       TEXT NOT NULL,
  theme_label TEXT,                   -- matches theme.label when the deck is themed
  level       TEXT,                   -- the deck's default CEFR level
  category    TEXT,
  icon        TEXT,
  description TEXT,
  card_count  INTEGER NOT NULL DEFAULT 0,
  source_file TEXT
);

CREATE TABLE card (
  id             TEXT PRIMARY KEY,    -- globally unique across every deck
  deck_id        TEXT NOT NULL REFERENCES deck(id) ON DELETE CASCADE,
  position       INTEGER NOT NULL,
  german         TEXT NOT NULL,
  english        TEXT NOT NULL,
  level          TEXT,                -- per-card CEFR (A1…C2); falls back to deck.level
  part_of_speech TEXT,
  gender         TEXT,                -- der | die | das
  plural         TEXT,
  phonetics      TEXT,
  form_present   TEXT,
  form_preterite TEXT,
  form_perfect   TEXT,
  tags           TEXT,                -- JSON array
  extra          TEXT                 -- JSON: every source field not mapped above
                                      -- (mnemonic, synonyms, grammarTip, …) so the
                                      -- import is lossless and can round-trip
);

CREATE TABLE card_example (
  card_id TEXT    NOT NULL REFERENCES card(id) ON DELETE CASCADE,
  idx     INTEGER NOT NULL,
  german  TEXT    NOT NULL,
  english TEXT,
  PRIMARY KEY (card_id, idx)
);

-- ── Quizzes (the standalone Quizzes section) ───────────────────────────────
CREATE TABLE quiz (
  id             TEXT PRIMARY KEY,
  title          TEXT NOT NULL,
  subtitle       TEXT,
  category       TEXT,
  icon           TEXT,
  levels         TEXT,                -- JSON array
  description    TEXT,
  question_count INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE quiz_question (
  id             TEXT PRIMARY KEY,
  quiz_id        TEXT NOT NULL REFERENCES quiz(id) ON DELETE CASCADE,
  position       INTEGER NOT NULL,
  type           TEXT NOT NULL,       -- true_false | multiple_choice | fill_blank | sentence_order
  difficulty     TEXT,                -- easy | medium | hard
  prompt         TEXT NOT NULL,
  options        TEXT,                -- JSON array
  tokens         TEXT,                -- JSON array
  correct_answer TEXT NOT NULL,       -- JSON (string or array of strings)
  explanation    TEXT
);

-- ── Grammar browser (topics + their practice questions) ────────────────────
CREATE TABLE grammar_topic (
  id             TEXT PRIMARY KEY,
  level          TEXT NOT NULL,
  title          TEXT NOT NULL,
  summary        TEXT,
  explanation    TEXT,
  why_it_matters TEXT,
  quick_tip      TEXT,
  common_mistakes TEXT,               -- JSON array
  examples       TEXT,                -- JSON array of {german, english}
  quiz_count     INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE grammar_question (
  id             TEXT PRIMARY KEY,
  topic_id       TEXT NOT NULL REFERENCES grammar_topic(id) ON DELETE CASCADE,
  position       INTEGER NOT NULL,
  type           TEXT NOT NULL,
  prompt         TEXT NOT NULL,
  options        TEXT,                -- JSON array
  tokens         TEXT,                -- JSON array
  correct_answer TEXT NOT NULL,       -- JSON (string or array)
  explanation    TEXT
);

-- ── Learn path (chapters) ──────────────────────────────────────────────────
CREATE TABLE learn_chapter (
  id                TEXT PRIMARY KEY,
  level             TEXT NOT NULL,
  ord               INTEGER NOT NULL,
  title             TEXT NOT NULL,
  subtitle          TEXT,
  real_life_goal    TEXT,
  estimated_minutes INTEGER,
  difficulty        TEXT,
  outcomes          TEXT,             -- JSON array
  grammar_topic_ids TEXT,             -- JSON array (refs grammar_topic.id)
  vocab_themes      TEXT,             -- JSON array (free-form theme labels)
  raw               TEXT NOT NULL     -- full chapter JSON — lossless round-trip
);

-- ── Integrity report (written by the build; query it like anything else) ───
-- severity 'error'   = structural, fails the build (dup ids, orphans, drift)
-- severity 'warning' = a pre-existing content gap worth knowing about
CREATE TABLE integrity_issue (
  id       INTEGER PRIMARY KEY,
  severity TEXT NOT NULL CHECK (severity IN ('error', 'warning')),
  kind     TEXT NOT NULL,
  detail   TEXT NOT NULL
);

-- ── Indexes ────────────────────────────────────────────────────────────────
CREATE INDEX idx_card_deck        ON card(deck_id);
CREATE INDEX idx_card_level       ON card(level);
CREATE INDEX idx_card_pos         ON card(part_of_speech);
CREATE INDEX idx_card_german      ON card(german);
CREATE INDEX idx_deck_kind        ON deck(kind);
CREATE INDEX idx_deck_theme       ON deck(theme_label);
CREATE INDEX idx_qq_quiz          ON quiz_question(quiz_id);
CREATE INDEX idx_qq_difficulty    ON quiz_question(difficulty);
CREATE INDEX idx_gq_topic         ON grammar_question(topic_id);
CREATE INDEX idx_gt_level         ON grammar_topic(level);
CREATE INDEX idx_lc_level         ON learn_chapter(level);

-- ── Convenience views ──────────────────────────────────────────────────────

-- Every card with its deck + theme context — the main "get everything" view.
CREATE VIEW v_card AS
SELECT
  c.id, c.german, c.english,
  COALESCE(c.level, d.level) AS level,
  c.part_of_speech, c.gender, c.plural, c.phonetics,
  c.form_present, c.form_preterite, c.form_perfect, c.tags,
  d.id   AS deck_id,
  d.kind AS deck_kind,
  d.title AS deck_title,
  d.theme_label,
  t.category_id AS theme_category
FROM card c
JOIN deck d ON d.id = c.deck_id
LEFT JOIN theme t ON t.label = d.theme_label;

-- Deck summary with per-deck card counts.
CREATE VIEW v_deck AS
SELECT d.*, (SELECT COUNT(*) FROM card c WHERE c.deck_id = d.id) AS cards
FROM deck d;

-- Quiz questions with their quiz.
CREATE VIEW v_quiz_question AS
SELECT q.id AS quiz_id, q.title AS quiz_title, q.category,
       qq.id, qq.type, qq.difficulty, qq.prompt, qq.correct_answer, qq.explanation
FROM quiz_question qq
JOIN quiz q ON q.id = qq.quiz_id;

-- Cards-per-level rollup.
CREATE VIEW v_level_counts AS
SELECT COALESCE(c.level, d.level) AS level, COUNT(*) AS cards
FROM card c JOIN deck d ON d.id = c.deck_id
GROUP BY 1 ORDER BY 1;

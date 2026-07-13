# The local content database

One local SQLite file that holds **all** of Deutschflow's static learning content —
so there is a single place to query it from instead of chasing 162 files.

```
content/db/deutschflow.db     ← the database (generated, git-ignored)
content/db/schema.sql         ← the schema (committed)
scripts/content/build-db.ts   ← builds the DB from the app's own modules
scripts/content/query.ts      ← read-only SQL CLI
```

**Zero new dependencies.** It uses Node 24's built-in `node:sqlite` and the `tsx`
that was already a devDependency.

> **User data never goes in here.** Progress, streaks, XP, SRS schedules and
> vocabulary stay in Postgres, untouched. This database is static content only.

---

## Commands

```bash
npm run content:build     # (re)build the database from src/data/**
npm run content:tables    # list every table/view with row counts
npm run content:query "SELECT ..."          # run a read-only query
npm run content:query -- --json "SELECT ..." # same, as JSON
```

The database is **generated**, so it is git-ignored — rebuild it any time with
`npm run content:build` (takes a couple of seconds).

---

## What's inside

| Table | Rows | What it holds |
|---|---:|---|
| `deck` | 109 | every flashcard deck — `level`, `topic` and `letter` kinds |
| `card` | 8 181 | every flashcard, with its **effective** CEFR level |
| `card_example` | 10 751 | the example sentences for each card |
| `theme` / `theme_category` | 66 / 7 | the flashcard theme picker |
| `quiz` / `quiz_question` | 9 / 540 | the standalone Quizzes section |
| `grammar_topic` / `grammar_question` | 230 / 716 | the grammar browser + its practice questions |
| `learn_chapter` | 92 | the learn-path chapters (full JSON kept in `raw`) |
| `integrity_issue` | — | the health report from the last build |

### Views (the easy way in)

| View | What it gives you |
|---|---|
| `v_card` | every card **joined to its deck and theme** — the main one |
| `v_deck` | decks with live card counts |
| `v_quiz_question` | quiz questions joined to their quiz |
| `v_level_counts` | cards per CEFR level |

---

## Examples

```bash
# Where does a word appear, anywhere in the app?
npm run content:query "SELECT german, english, level, deck_title FROM v_card WHERE german LIKE 'Kaution%'"

# All C2 vocabulary
npm run content:query "SELECT german, english, deck_title FROM v_card WHERE level='C2'"

# Every verb with its three tenses
npm run content:query "SELECT german, form_present, form_preterite, form_perfect FROM card WHERE part_of_speech='verb' AND form_present IS NOT NULL LIMIT 20"

# Deck sizes, biggest first
npm run content:query "SELECT kind, title, cards FROM v_deck ORDER BY cards DESC LIMIT 15"

# Quiz question mix
npm run content:query "SELECT quiz_id, difficulty, type, COUNT(*) n FROM quiz_question GROUP BY 1,2,3"

# Duplicate German words across decks (near-duplicate content)
npm run content:query "SELECT german, COUNT(*) n, GROUP_CONCAT(deck_title,' | ') decks FROM v_card GROUP BY german HAVING n>1 ORDER BY n DESC LIMIT 20"
```

---

## How it stays honest

The build **does not re-implement** the content rules. It imports the app's own
modules (`staticDecks`, `themes`, `QUIZZES`, `GRAMMAR_TOPICS_BY_LEVEL`,
`LEARNING_CHAPTERS_BY_LEVEL`) and then **cross-checks every card against the
app's public flashcard API**. If the database and the app ever disagree — a card
count drift, a duplicate id, a quiz whose correct answer isn't among its options —
the build **fails**. So the DB can't silently drift from what ships.

The import is also **lossless**: any source field without a dedicated column is
preserved as JSON in `card.extra` (mnemonics, synonyms, grammar tips…) and
`learn_chapter.raw`.

### Errors vs warnings

- **errors** → structural faults; the build exits non-zero.
- **warnings** → pre-existing content gaps; recorded, queryable, but they don't
  block the build.

```bash
npm run content:query "SELECT kind, COUNT(*) n FROM integrity_issue GROUP BY kind"
```

**The table is currently empty — the content is clean.**

The very first build earned its keep: it found **208 dangling references** —
every B2/C1/C2 learn-path chapter pointed at grammar topics that existed
nowhere, so a learner at those levels got a "coming soon" screen instead of the
lesson. The cause was a granularity mismatch (chapters referenced ~60
fine-grained ids per level; the grammar content has 16–20 broader topics that
cover them). All 180 references were re-pointed at the real topics that cover
them (commit `8e96b5b`), and the check now passes with zero issues.

---

## Adding content

Content is still authored in `src/data/**` exactly as before — the database is
built **from** it. After adding a deck or quiz, run `npm run content:build` and it
will appear (and be validated).

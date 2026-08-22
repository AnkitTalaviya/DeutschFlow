# Graphify — the codebase as a queryable graph

Deutschflow is ~540 TypeScript files and ~156 000 lines. Understanding it by
reading it costs a lot of time (and, for an AI agent, a lot of context) and the
understanding evaporates the moment the session ends. Graphify turns the
structure into **one SQLite file you can ask questions of**, rebuilt from source
in about a second.

```
graph/schema.sql            the schema (committed)
graph/features.json         the one hand-maintained input: feature → files (committed)
graph/MAP.md                a rendered snapshot of the whole map (committed, generated)
graph/db/graph.db           the database (generated, git-ignored)
scripts/graphify/build.ts   the builder — parses source with the TypeScript compiler API
scripts/graphify/query.ts   the read-only CLI
```

**Zero new dependencies**, exactly like the content database it is modelled on
(`docs/content-database.md`): Node 24's built-in `node:sqlite`, plus the
`typescript` and `tsx` that were already devDependencies.

> **No user data, ever.** Graphify stores structure only — paths, imports,
> exports, route definitions, column definitions. Progress, streaks, XP, SRS
> schedules and vocabulary stay in Postgres and are never read by it.

---

## Commands

```bash
npm run graph                      # overview: areas, screens, API, features
npm run graph -- file <name>       # one file: purpose, exports, imports, importers
npm run graph -- find <term>       # files, symbols, routes, columns, screens matching
npm run graph -- impact <name>     # blast radius + PRESERVE-LIST warnings
npm run graph -- deps <name>       # what it depends on          (--depth N, default 2)
npm run graph -- rdeps <name>      # what depends on it          (--depth N, default 2)
npm run graph -- routes [filter]   # the backend HTTP surface
npm run graph -- schema [table]    # Postgres tables and columns
npm run graph -- feature [name]    # every file behind a feature
npm run graph -- views             # the AppView stack
npm run graph -- hot               # most depended-on and biggest files
npm run graph -- sql "SELECT ..."  # anything else, read-only
npm run graph:build                # rebuild explicitly
```

`<name>` is fuzzy: a full path, a fragment of one, or an exported symbol —
`useSRSDeck`, `SRSStudy`, `srs/scheduler` and
`src/lib/srs/scheduler.ts` all land in the same place.

**The graph rebuilds itself.** Every query compares the newest `.ts`/`.tsx`
mtime against the build timestamp and rebuilds first if the source has moved on,
so it can never answer from a stale picture. You only need `graph:build`
directly in CI or to refresh `graph/MAP.md`.

---

## What it knows

| Table | What it holds |
|---|---|
| `file` | every `.ts`/`.tsx` under `src/`, `backend/src/`, `scripts/` — area, kind, LOC, its own header comment, fan-in |
| `symbol` | every exported symbol, classified (component / hook / function / const / type), with its JSDoc first line |
| `edge` | resolved import edges, tagged `static` / `lazy` / `type` / `reexport` — relative paths, the `@/` alias and the backend's Node16 `.js` specifiers all resolve |
| `dep` | external package usage per file |
| `route` | the Express surface: method, **fully mounted** path, source line, whether `requireAuth` is on it, and which rate limiter guards it |
| `view` | the `AppView` stack: view → URL → component → file, restorable flag, cold-load fallback |
| `tbl` / `col` | the Drizzle schema: tables, columns, types, NOT NULL, foreign keys, and a `preserve` flag for tables on the CLAUDE.md PRESERVE LIST |
| `feature` / `file_feature` | the curated feature map from `graph/features.json` |

Views: `v_hot` (fan-in), `v_orphan` (nothing imports it), `v_api`.

Everything except `graph/features.json` is derived from the source, so the graph
cannot drift into being a stale hand-written document.

---

## Why `impact` matters here

CLAUDE.md's prime directive is *discover before you change, preserve before you
add.* `impact` answers that mechanically:

```
$ npm run graph -- impact src/lib/srs/scheduler.ts

IMPACT OF CHANGING  src/lib/srs/scheduler.ts

  1 direct importers · 6 files transitively · 1 screens · 0 API routes

  SCREENS AFFECTED
    srs (/review) — src/components/SRSStudy.tsx

  FEATURES TOUCHED
    srs  🔒 PRESERVE (upgrade) — The review loop. SM-2 plus v2 fields,
         upgrading to FSRS. Upgrade only, never rewrite the scheduler.

  🔒 This change reaches PRESERVE-LIST features. CLAUDE.md: additive changes
     only, keep old behaviour intact, and ask before deleting, renaming or
     rewriting.
```

---

## Keeping it honest

`graph/features.json` is the only file a human maintains. When you add a
feature area, add it there with its globs, its `status`, and whether it is on the
PRESERVE LIST — then `npm run graph:build`. Everything else follows from the
code.

If a query answers "nothing matches", the thing you are looking for probably
lives in **content data** (`src/data/**`, 81 000 LOC of decks, grammar and
chapters) or in **i18n** (`src/locales/*.json`) — neither is indexed as
structure. Use the content database (`npm run content:query`) or ripgrep for
those.

## Adding to the graph

The builder is one file. Each extractor is a small, self-contained pass over the
TypeScript AST (`extractRoutes`, `extractViews`, `extractTables`) — adding a new
one means writing a pass, a table in `graph/schema.sql`, and a command in
`scripts/graphify/query.ts`. Candidates that would pay off next: i18n key usage,
Tailwind design-token usage per file (to track the coral migration), and
`useLearningSession` analytics call sites.

---
name: graphify
description: Orient in the Deutschflow codebase, or check what a change will break, by querying the generated code graph instead of reading files. Use at the start of any task that touches unfamiliar code, and before editing anything - "where does X live", "what imports this", "what breaks if I change it", "what are the routes / tables / screens", "which files make up feature Y". Cheaper and more complete than grepping across 540 files.
---

# Graphify — query the codebase, don't read it

This repo ships a generated graph of its own structure at `graph/db/graph.db`
(541 files, ~156k LOC, 1600 import edges, 84 API routes, 25 screens, 28 tables).
It rebuilds itself automatically whenever the source is newer than the graph, so
its answers are never stale.

**Use it before Grep/Glob/Read when the question is structural.** One command
usually replaces five greps and three file reads.

## The commands

```bash
npm run graph                      # overview: areas, screens, API, features (~70 lines)
npm run graph -- file <name>       # purpose, exports, imports, importers, routes served
npm run graph -- find <term>       # files, symbols, routes, columns, screens matching
npm run graph -- impact <name>     # blast radius + PRESERVE-LIST warnings — run before editing
npm run graph -- deps <name>       # what it depends on        (--depth N)
npm run graph -- rdeps <name>      # what depends on it        (--depth N)
npm run graph -- routes [filter]   # HTTP surface: method, path, auth, rate limiter, file:line
npm run graph -- schema [table]    # Postgres tables, columns, FKs, PRESERVE flags
npm run graph -- feature [name]    # every file, route and screen behind a feature
npm run graph -- views             # the AppView stack (custom nav, no router lib)
npm run graph -- hot               # most depended-on and biggest files
npm run graph -- sql "SELECT ..."  # anything else, read-only
```

`<name>` is fuzzy — a path, a path fragment, or an exported symbol name.

## How to use it in a task

1. **Starting cold in an unfamiliar area** → `npm run graph -- feature <name>`
   (feature names: `srs grammar flashcards learn-path platform social ai quizzes
   billing dashboard infra dictionary games sprechen exam-plan analytics auth
   tips pronunciation phrasebook vocab`). This gives you the whole vertical slice
   — app files, server files, routes, screens — in one shot. Read only the two or
   three files you will actually change.

2. **Before editing any file** → `npm run graph -- impact <file>`. It lists direct
   importers, transitive reach, screens and API routes affected, and flags when
   the change reaches a 🔒 PRESERVE-LIST feature. CLAUDE.md requires additive
   changes there, with old behaviour intact — this is how you check.

3. **"Where does X live?"** → `npm run graph -- find X` before reaching for Grep.
   It searches file paths, exported symbols, route paths, DB columns and screens
   at once.

4. **Adding an endpoint** → `npm run graph -- routes` first, to match the existing
   prefix/auth/limiter conventions, then `npm run graph -- file backend/src/routes/<x>.ts`.

5. **Touching data** → `npm run graph -- schema <table>`. Tables marked 🔒 hold
   live user data: additive migrations only, never reset.

## What it does not cover

Learning **content** (`src/data/**` — decks, grammar, chapters) and **i18n**
(`src/locales/*.json`) are indexed as files, not as content. For those use the
content database (`npm run content:query`, see `docs/content-database.md`) or
ripgrep.

## Keeping it correct

`graph/features.json` is the only hand-maintained input — feature → globs, status,
PRESERVE flag. When you add a feature area, add it there and run
`npm run graph:build` (which also refreshes the committed `graph/MAP.md`).
Everything else is derived from the TypeScript source. Full documentation:
`docs/graphify.md`.

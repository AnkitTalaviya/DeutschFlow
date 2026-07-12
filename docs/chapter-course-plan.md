# Chapter Course — Vocabulary & Grammar Plan

A working spec for building a **chapter-by-chapter B1+ course** inside Deutschflow:
for each chapter we ship **flashcards first, then a grammar quiz**. We move one
chapter per request, validate, and commit each slice.

> **Naming rule:** chapters get our own clear, friendly names (below). The source
> reference book is **never named** anywhere — not in code, data, labels,
> descriptions, commit messages, or UI.

---

## 1. What we're building

For every chapter, two deliverables that slot into systems the app already has:

| Deliverable | Where it lives | Built after flashcards? |
|---|---|---|
| **Vocabulary deck** (enriched flashcards) | `src/data/flashcards/topicwise/` (a topic deck) | — first |
| **Grammar quiz** (mixed question styles) | `src/data/quizzes/` (Quizzes section) | — second |

The order per chapter is always **flashcards → grammar**.

---

## 2. Content policy (important)

- The reference is a **monolingual** German course book. We use it **only to decide
  which vocabulary and which grammar topics a chapter covers** (these are facts —
  German words, meanings, grammar rules — not protectable expression).
- **All English translations, example sentences, pronunciations and quiz questions
  are written by us** (original), exactly as we did for the earlier topic decks. We
  do **not** copy the book's reading passages, exercise wording, or layout.
- **Never mention the book, publisher, or its title** anywhere.

---

## 3. Flashcard conventions (match the existing decks)

Each chapter deck is a JSON file shaped like the other topic decks
(`topic_*.json`). Card shape (see `src/data/flashcards/topicwise/index.ts`):

```jsonc
{
  "id": "ch1-001",                     // "<chapter-prefix>-NNN", unique across ALL decks
  "german": "die Kaution",
  "english": "deposit",
  "level": "B1",                        // per-card: A2 | B1 | B2
  "partOfSpeech": "noun",              // noun | verb | adjective | adverb | phrase | other
  "gender": "die", "plural": "Kautionen",
  "forms": { "present": "…", "preterite": "…", "perfect": "…" }, // verbs only
  "phonetics": "kow-TSYOHN",
  "examples": [{ "german": "…", "english": "…" }],
  "tags": ["chapter", "chapter-1", "noun"]
}
```

Rules:
- **Enriched**: nouns get gender + plural; verbs get Präsens/Präteritum/Perfekt;
  every card gets a pronunciation and one translated example.
- **Level**: this is a B1+ course, so most cards are **B1**, with **B2** for the more
  advanced items. (Use A2 only for anything genuinely basic.)
- **Coverage**: DTZ-style — include the chapter's core words **plus** the obvious
  everyday words a learner needs around that theme, so the deck stands alone.
- **Redemittel/phrases**: include the chapter's useful set phrases as
  `partOfSpeech: "phrase"` cards.
- **No duplicate `id`s across any deck** (validated every time).

### Wiring a deck
1. Drop `topic_chapter_<n>_<slug>.json` in `topicwise/`.
2. Import + add to `TOPICWISE_DECKS` in `topicwise/index.ts`.
3. Add a `FLASHCARD_THEMES` entry in `src/data/themes.ts` whose `label` **exactly
   matches** the deck's `theme`, under a new **`chapters`** category (see §6).
4. `npx tsc --noEmit` + duplicate-id check + `npm run build`.

---

## 4. Grammar-quiz conventions (Quizzes section)

Each chapter's grammar becomes one quiz in the Quizzes section
(`src/data/quizzes/`, shown in `QuizzesLibraryPage`). Quiz + question shape lives in
`src/data/quizzes/types.ts`:

```jsonc
{
  "id": "chapter-1-grammar",
  "title": "Chapter 1 · Living & Homes — Grammar",
  "subtitle": "…the chapter's grammar focus…",
  "category": "grammar",
  "icon": "🏠",
  "levels": ["B1"],
  "description": "…",
  "questions": [
    {
      "id": "c1g-001",
      "type": "true_false",          // true_false | multiple_choice | fill_blank | sentence_order
      "difficulty": "easy",           // easy | medium | hard
      "prompt": "…",
      "options": ["Richtig", "Falsch"],
      "correctAnswer": "Richtig",
      "explanation": "…"
    }
  ]
}
```

Rules:
- **Mix all four question types**; spread across **easy / medium / hard**.
- Aim for a **generous bank** (~40–70 questions) so each run samples fresh ones.
- `fill_blank` answers should be a **single unambiguous word/form**; the prompt states
  the target form in brackets, e.g. `(Konjunktiv II, ich)`.
- MCQ/TF `correctAnswer` must be **exactly one of `options`**.
- Every question self-scores correct (validated with the normalize/check mirror script).

### Wiring a quiz
1. Drop `chapter_<n>_grammar.json` in `src/data/quizzes/`.
2. Import + add to `QUIZZES` in `src/data/quizzes/index.ts`.
3. `npx tsc --noEmit` + self-score validation + `npm run build`.

---

## 5. Definition of Done (per chapter)

- [ ] Vocabulary deck authored, enriched, level-tagged, no duplicate ids.
- [ ] Deck wired into `topicwise/index.ts` + `themes.ts` (chapters category).
- [ ] Grammar quiz authored (4 types × 3 difficulties), all self-score.
- [ ] Quiz wired into `quizzes/index.ts`.
- [ ] `tsc` + duplicate-id check + self-score check + production build all clean.
- [ ] One commit per slice (deck, then quiz), pushed to `master`.

---

## 6. New flashcard category

Add a `chapters` category so course decks group together, separate from the
existing letter/topic categories:

- `ThemeCategory` gains `'chapters'` (in `src/data/themes.ts` + the picker's
  `CATEGORY_ICONS`).
- `THEME_CATEGORIES` gains `{ id: 'chapters', label: 'Guided Chapters', icon: 'chapters', order: 6 }`.

---

## 7. The chapters (our names — provisional themes)

Eight chapters. Names are ours and theme-based; each chapter's **exact** vocabulary
scope and grammar focus are confirmed by reading that chapter's pages **at build
time** (this table is the map, not the final word list).

| # | Our chapter name | Theme | Grammar focus (confirmed from source) |
|---|---|---|---|
| 1 | **Time & Everyday Life** | time expressions, daily routine, appointments, past events | **past tenses** (Perfekt / Präteritum, Partizip II); verbs & their complements |
| 2 | **Learning & the Mind** | learning, memory, knowledge, practice, digital know-how | infinitive with / without *zu*; modal verbs & alternatives |
| 3 | **Living & Homes** | flat-hunting, moving in, tenancy, tidying, DIY | two-way prepositions (Wechselpräpositionen) + local prepositions; adjective declension |
| 4 | **The World of Work** | jobs, careers, applications, workplace | genitive & genitive prepositions; causal / concessive / consecutive clauses |
| 5 | **What We Buy** | consumption, sharing, money, adverts, complaints | passive (tenses + with modals); temporal prepositions |
| 6 | **Health & Fitness** | body, food & diet, health, the pharmacy | final clauses (*damit* / *um … zu*); verbs with prepositions, da(r)-/wo(r)- |
| 7 | **Living Together** | community, values, moving abroad, relationships | relative clauses; temporal subordinate clauses (als/wenn/nachdem) |
| 8 | **Nature & Environment** | climate, sustainability, clothing & fashion | relative clauses with *wo/was/wo(r)-*; Konjunktiv II (wishes, unreal, requests) |

Each will get a distinct emoji + `theme` label, e.g.
`{ id: 'chapter-1', label: 'Chapter 1 · Time & Everyday Life', category: 'chapters' }`.

> The physical page order in the source is misleading (a board-game intro for the
> housing chapter is printed near the front); the table above follows the **actual
> chapter sequence** from the contents.

---

## 8. Workflow (one chapter per request)

For each "Chapter N" request:
1. **Read that chapter's pages** to pin down its vocabulary set and grammar topics.
2. **Author the vocabulary deck** (translations + examples + forms), generate JSON,
   wire it, validate, commit + push.
3. **Author the grammar quiz** for the same chapter's grammar, validate, commit + push.
4. Report what shipped + the counts.

Card-id prefixes: `ch1-*`, `ch2-*`, … Quiz-question prefixes: `c1g-*`, `c2g-*`, …

---

## 9. Open decisions / notes

- **Chapter 1 (time) overlaps the "General & Everyday Words" deck** on the basic time
  adverbs. The chapter deck is self-contained (duplicate *words* across decks are fine —
  different ids), but it should earn its place by going **deeper**: B1 time vocabulary
  (Öffnungs-/Arbeits-/Besuchszeiten, Termin vereinbaren/verschieben/absagen,
  Vergangenheit/Gegenwart/Zukunft, sich verspäten…) and the appointment phrases.
- **Chapter 3 (housing) overlaps the existing "Wie wir wohnen" topic deck.** Same rule:
  self-contained, but lean into the chapter's angle (flat-hunting adverts, tenancy
  contract, tidying & decluttering, DIY/Heimwerken).
- Levels lean **B1**, with **B2** for advanced items — this sits above the mostly-A2/B1
  topic decks and gives the app real B1+ depth.
- Grammar quizzes reuse the existing quiz engine; no backend/schema changes.
```

# Letter-wise flashcard decks (A–Z) — build pipeline

Alphabetical German vocabulary decks built from the **DTZ Wortliste**
(`src/data/flashcards/dtz_wortliste.pdf`). Each letter is one deck under
`src/data/flashcards/letterwise/<letter>.json`, wired into the app via
`letterwise/index.ts` and registered as a theme in `src/data/themes.ts`.

Done so far: **A, B, C, D**. Reference decks: `a.json` (rich), `d.json`
(DTZ + common extras).

## 1. Extract the letter from the PDF

```bash
pip install pymupdf
python scripts/dtz/prep_letter.py e /tmp/dtz
```

Writes `/tmp/dtz/e_full.txt` (human-readable listing to author from) and
`/tmp/dtz/e_struct.json` (parsed entries). Sanity-check the printed boundary:
`FIRST 3` should be the letter's first words and `NEXT after block` should be
the next letter's first word.

## 2. Author the deck `src/data/flashcards/letterwise/<letter>.json`

Deck shape (see `a.json`):

```jsonc
{
  "topicId": "german-words-e", "topicTitle": "German Words: E",
  "theme": "German Words: E", "level": "A2", "category": "letters",
  "icon": "🔤", "description": "...", "flashcards": [ /* cards */ ],
  "usageNotes": ["...", "..."]
}
```

Each **card**:

```jsonc
{
  "id": "de-e-001",                 // de-<letter>-NNN, sequential, globally unique
  "german": "essen",                // noun: WITHOUT article; verb: infinitive
  "english": "to eat",              // you author (DTZ has no English)
  "partOfSpeech": "verb",           // noun|verb|adjective|adverb|preposition|number|phrase|conjunction|other
  "gender": "",                     // noun: der|die|das ; else ""
  "plural": "",                     // noun plural, or "" if uncountable
  "forms": { "present": "isst", "preterite": "aß", "perfect": "hat gegessen" }, // verbs only
  "phonetics": "E-sen",             // you author a simple respelling (CAPS = stress)
  "examples": [ { "german": "...", "english": "..." } ],   // 1–3, both languages
  "tags": ["dtz", "letter-e", "verb"]   // + "separable"/"reflexive"; "common" for non-DTZ additions
}
```

**Conventions**
- Verbs: fill `forms` from the DTZ (`infinitive, präsens, präteritum, perfekt`).
  Tag `separable` if the präsens ends in a separable prefix, `reflexive` if the
  infinitive starts with `sich`.
- Nouns: `gender` = the article, strip the article from `german`, add `plural`.
- Examples: reuse the DTZ German (authentic), author the English, keep ≤3.
- Pronunciation + English translations are authored by you.

**Common PDF artifacts to fix** (the two-column layout wraps things):
- A headword/example split across two rows → merge (e.g. `Bedienungs-` +
  `anleitung` → `Bedienungsanleitung`; `sich bewerben` conjugation wrap).
- De-hyphenate wrapped words: `Bade- zimmer` → `Badezimmer`.
- Mis-parsed entries: modal `dürfen` or loanword `chatten` come through as
  `other` → promote to `verb` with authored forms; `S-Bahn` → noun.
- Numbered examples `1. … 2. …` are already split into separate examples.

**Optional:** add common everyday words missing from the DTZ, tagged `common`
(see `d.json`: `deutsch`, `Dienstag`, `drei`, verbs `dienen`/`drohen`, …).

## 3. Wire it in
- `src/data/flashcards/letterwise/index.ts`: `import letterE from './e.json';`
  and add `letterE as unknown as TopicwiseDeck` to `LETTERWISE_DECKS`.
- `src/data/themes.ts`: add
  `{ id: 'german-words-e', label: 'German Words: E', description: '…', category: 'letters', curated: true }`.

## 4. Validate, commit, push
- `npx tsc --noEmit -p tsconfig.json` → clean.
- Check: unique ids; every card has phonetics + ≥1 bilingual example; every verb
  has all three forms; every noun has an article; no leftover `-\s+[a-zäöü]`
  hyphenation; IDs unique across **all** letter decks.
- Commit + push to `master`. The theme's letter auto-lights in the picker's A–Z grid.

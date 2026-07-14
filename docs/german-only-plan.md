# German-Only Conversion — Master Plan

**Goal:** every quiz and every B1+ grammar explanation in the app is written **in German only**.
Work through this file **top to bottom, one sub-section at a time**, ticking each box and committing per sub-section.

---

## 0. Ground rules (agreed — do not re-litigate)

| # | Rule |
|---|---|
| R1 | **Quizzes: German only.** Prompts, options, tokens, explanations, deck titles/subtitles/descriptions. No English anywhere. |
| R2 | **A1 + A2 grammar stays English.** Explicit user exception. Do not touch `src/data/grammar/a1/**`, `a2/**`, `a1Grammar.ts`, `a1GrammarIndex.ts`, `a2Grammar.ts`. |
| R3 | **B1 and above: German explanations, calibrated to the level.** B1 = *easy* German (short sentences, common words). B2 = richer. C1/C2 = sophisticated, near-native register. |
| R4 | **Level calibration is by the item's own level**, not by the learner's. A B1 quiz gets B1 German even if the topic is tagged A1·A2 as well. |
| R5 | **Flashcards keep their English translations.** Do not remove them. Flashcards are out of scope entirely. |
| R6 | **Never name the source book / publisher / title** anywhere — code, data, labels, descriptions, commit messages, UI. |
| R7 | **Additive / non-destructive.** Same ids, same types, same difficulties, same correct answers. Only the *language of the prose* changes. No user data, SRS schedule, streak or progress is touched. |
| R8 | **Every converted file must pass `de_check.py`** before it is committed: re-scores every question, checks the answer is among the options, and scans for distinctly-English words. |

**Definition of done for a sub-section:** file converted → `de_check.py` clean → `npm run build` clean → committed.

---

## 1. Foundation — tooling ✅ DONE

- [x] **1.1** `dump.py` — dumps a quiz to a plain-text file (the Windows console cannot print German/Unicode).
- [x] **1.2** `de_check.py` — the validator described in R8. Careful: `a`, `an`, `be`, `in`, `so`, `man`, `war`, `will`, `form`, `verb` are **valid German** and must never be on the English word list.
- [x] **1.3** Generator pattern `de_chN.py` with `TF / MC / FB / SO` helpers, so ids and answers cannot drift from the English source.

---

## 2. Quizzes section — 540 questions

### 2.1 Quiz UI chrome ✅ DONE — commit `07339bf`
- [x] `QuizRunner.tsx` — type labels, buttons, feedback, exit dialog, results screen.
- [x] `types.ts` — `DIFFICULTY_LABELS` = Leicht / Mittel / Schwer.
- [x] `QuizzesLibraryPage.tsx` — header, level chips, card meta, empty state.
- [x] `LernenTab.tsx` — quiz entry-point subtitle.
- [x] Local `RATING_DE` override in `QuizRunner` so the **shared** `RATING_LABELS` stay English for the A1/A2 grammar quiz (R2).

### 2.2 Modal Verbs quiz — 78 Qs ✅ DONE — commit `213a2d4`
- [x] `modal_verbs.json` → "Modalverben". Tagged A1·A2·B1 → converted in **easy B1 German** per R4.

### 2.3 Chapter grammar quizzes — 462 Qs

| # | File | Qs | Topic | Status |
|---|---|---|---|---|
| 2.3.1 | `chapter_1_grammar.json` | 65 | Zeit | ✅ committed |
| 2.3.2 | `chapter_2_grammar.json` | 54 | Lernen | ✅ committed |
| 2.3.3 | `chapter_3_grammar.json` | 55 | Wohnen | ✅ committed |
| 2.3.4 | `chapter_4_grammar.json` | 54 | Arbeit | ✅ committed |
| 2.3.5 | `chapter_5_grammar.json` | 59 | Einkaufen — Passiv · Zeitpräpositionen | ⬜ |
| 2.3.6 | `chapter_6_grammar.json` | 60 | Gesundheit | ⬜ |
| 2.3.7 | `chapter_7_grammar.json` | 56 | Zusammenleben | ⬜ |
| 2.3.8 | `chapter_8_grammar.json` | 59 | Natur & Umwelt | ⬜ |

All eight are tagged **B1** → **easy B1 German** (R4).

**Per-chapter recipe:** `dump.py` the English source → write `de_chN.py` → generate → copy into `src/data/quizzes/` → `de_check.py` → commit.

---

## 3. Grammar browser — B1 (67 topics / 202 questions)

Files: `src/data/grammar/b1/b1GrammarPart{1,2,3}.ts`, `b1GrammarExtras.ts`, `src/data/grammar/b1Grammar.ts`.

**Register: easy B1 German** — short main clauses, everyday vocabulary, one idea per sentence.

**Fields to convert in every topic:** `title` · `shortDescription` · `whyItMatters` · `tags` · `category` · `lesson.overview` · `lesson.coreRule` · `lesson.detailedExplanation[]` · `lesson.structurePatterns[]` · `lesson.memoryTips[]` · `lesson.commonMistakes[].{mistake, whyWrong, correctForm}` · example translations/notes · `practice[].{question, options, explanation}` · `reviewCards[]`.
**Fields NOT to touch:** `id`, `level`, `difficulty`, `estimatedMinutes`, `prerequisites`, correct answers, question `type`.

- [ ] **3.1** `b1GrammarPart1.ts` — 26 topics
- [ ] **3.2** `b1GrammarPart2.ts` — 22 topics
- [ ] **3.3** `b1GrammarPart3.ts` — 19 topics
- [ ] **3.4** `b1GrammarExtras.ts` — `b1GrammarQuickRevision`, `b1CommonMistakes`, `b1SurvivalGrammar`
- [ ] **3.5** `b1Grammar.ts` — `B1_CATEGORIES` (13 category names shown as section headers)

---

## 4. Grammar browser — B2 / C1 / C2 (53 topics / 232 questions)

Same field list as §3. Register rises with the level (R3).

### 4.1 B2 — 16 topics / 64 Qs — *natural, connected German; longer sentences, some abstraction*
- [ ] **4.1.1** `b2GrammarPart1.ts` — 6 topics
- [ ] **4.1.2** `b2GrammarPart2.ts` — 4 topics
- [ ] **4.1.3** `b2GrammarPart3.ts` — 6 topics
- [ ] **4.1.4** `b2GrammarExtras.ts` — quick revision, common mistakes, survival grammar
- [ ] **4.1.5** `b2/index.ts` — categories

### 4.2 C1 — 17 topics / 68 Qs — *precise, formal register; metalanguage is fine*
- [ ] **4.2.1** `c1GrammarPart1.ts` — 4 topics
- [ ] **4.2.2** `c1GrammarPart2.ts` — 3 topics
- [ ] **4.2.3** `c1GrammarPart3.ts` — 4 topics
- [ ] **4.2.4** `c1GrammarPart4.ts` — 6 topics
- [ ] **4.2.5** `c1GrammarExtras.ts` + `c1/index.ts`

### 4.3 C2 — 20 topics / 100 Qs — *near-native, stylistic nuance*
- [ ] **4.3.1** `c2GrammarPart1.ts` — 4 topics
- [ ] **4.3.2** `c2GrammarPart2.ts` — 4 topics
- [ ] **4.3.3** `c2GrammarPart3.ts` — 4 topics
- [ ] **4.3.4** `c2GrammarPart4.ts` — 4 topics
- [ ] **4.3.5** `c2GrammarPart5.ts` — 4 topics
- [ ] **4.3.6** `c2GrammarExtras.ts` — incl. `c2WritingTemplates`, `c2ReformulationDrills`, `c2FocusAreas` + `c2/index.ts`

---

## 5. Grammar browser UI chrome — level-conditional

The grammar browser wraps **all six levels**, including A1/A2 which must stay English (R2). So chrome cannot simply be translated.

- [ ] **5.1** Add a `useGrammarLang(level)` helper: `level === 'A1' || level === 'A2' ? 'en' : 'de'`.
- [ ] **5.2** Apply it to the grammar browser's static labels (section headers, buttons, practice/quiz chrome, difficulty badges) so B1+ reads German while A1/A2 is untouched.

---

## 6. Verification & close-out

- [ ] **6.1** `de_check.py` clean on all 9 quiz files.
- [ ] **6.2** `npm run build` + `npx vitest run` clean.
- [ ] **6.3** `npm run content:build` — content DB rebuilds with 0 integrity errors.
- [ ] **6.4** Spot-check in the running app: Quizzes tab, Grammar B1, Grammar A1 (must still be English), a flashcard deck (English translation must still be there).
- [ ] **6.5** Final summary to the user.

---

## Out of scope — must NOT change

- A1 grammar (49 topics / 99 Qs) and A2 grammar (61 topics / 183 Qs) — **English** (R2).
- All flashcard decks: the English `translation` field stays (R5).
- SRS scheduler, user progress, streak, XP, credits, auth, billing.
- The `#0E2547` games-surface color exception.

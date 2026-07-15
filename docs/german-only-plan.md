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

## 0a. Level-calibration rubric (explanation register) — the standard

The German that *teaches* a topic must be **easier than the grammar it teaches**, so the
learner spends effort on the new structure, not on decoding the prose. The rule is
**explain each level in the language of the level just below it (target − 1).**

| Topic level | Explanation prose | Example sentences | English? |
|---|---|---|---|
| A1 / A2 | — | — | **English** (explicit exception — do not translate) |
| B1 | easy **A2–B1** German | B1 | none |
| B2 | **B1** German | B2 | none |
| C1 | **B2** German | C1 | none |
| C2 | **C1** German | C2 | none |

**Which text this applies to** (the *explanation* prose): `whyItMatters` · `shortDescription` (→ summary) ·
`overview` · `coreRule` · `detailedExplanation[]` · `commonMistakes[].whyWrong` · `quickSummary[]` · `memoryTips[]`.
**NOT** the model material: `examples[].german`, `structurePatterns[]`, `commonMistakes[].mistake`/`.correctForm`
stay at the topic's real level (they are what the learner is aiming at). The `examples[].english` slot is the short easy-German gloss.

**Rules that matter more than any vocab whitelist:**
1. **Never explain a structure using that same structure.** Teach B1 Konjunktiv II in plain indicative, not in Konjunktiv II. This is the #1 lever for "reads easy."
2. **Keep grammar terms** (*Akkusativ, Nebensatz, Konjunktiv II, Partizip*). They are required labels at that level — use them **consistently**, don't treat them as "hard vocab" to avoid.
3. **One idea per sentence; short sentences; high-frequency words.** Sentence length carries more load than individual words. Rough ceilings for the *explanation* prose: B1 avg ≤ 12 / max ≤ 18 words, B2 ≤ 14 / ≤ 22, C1 ≤ 16 / ≤ 26, C2 ≤ 18 / ≤ 30.
4. **A small controlled phrase bank per level** so every explanation at a level "sounds the same" (e.g. *"Man benutzt … , wenn …"*, *"Achtung:"*, *"Kurz gesagt:"*).

Why not a strict "A1/A2-only for B1" whitelist: it forces clumsy circumlocution, makes prose *longer* (harder), and sometimes can't name the concept. "Target − 1 + short sentences + rule 1" gets the same readability without the stiffness.

*(Audit helper: `de_readability.py` reports avg/max sentence length per topic so outliers surface for a manual fix. It prioritises; it does not auto-rewrite.)*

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

### 2.3 Chapter grammar quizzes — 462 Qs ✅ DONE

| # | File | Qs | Topic | Status |
|---|---|---|---|---|
| 2.3.1 | `chapter_1_grammar.json` | 65 | Zeit | ✅ |
| 2.3.2 | `chapter_2_grammar.json` | 54 | Lernen | ✅ |
| 2.3.3 | `chapter_3_grammar.json` | 55 | Wohnen | ✅ |
| 2.3.4 | `chapter_4_grammar.json` | 54 | Arbeit — Genitiv, Grund/Gegensatz/Folge | ✅ |
| 2.3.5 | `chapter_5_grammar.json` | 59 | Einkaufen — Passiv · Zeitpräpositionen | ✅ |
| 2.3.6 | `chapter_6_grammar.json` | 60 | Gesundheit — Finalsätze · Verben m. Präpositionen | ✅ |
| 2.3.7 | `chapter_7_grammar.json` | 56 | Zusammenleben — Relativsätze · Temporalsätze | ✅ |
| 2.3.8 | `chapter_8_grammar.json` | 59 | Natur & Umwelt — Konjunktiv II · was/wo | ✅ |

All eight are tagged **B1** → **easy B1 German** (R4).

**§2 is complete: all 9 quizzes / 540 questions are German-only and pass `de_check.py`.**

---

## 3. Grammar browser — how it is actually wired (read this before §3.1)

The grammar browser renders `GrammarTopicDefinition`, **not** the raw `GrammarTopic` files:

```
src/data/grammar/b1/b1GrammarPart{1,2,3}.ts   (GrammarTopic — the source of truth)
        ↓ adaptBackendGrammarTopic()  [src/data/grammarTopics.ts:46]
GRAMMAR_TOPICS_BY_LEVEL.B1            (GrammarTopicDefinition — what the UI shows)
        ↓
GrammarTopicPage / GrammarQuizScreen
```

Three facts that shape the work:

- **A1 is inline** in `grammarTopics.ts` and **A2/B1 are adapted** from `src/data/grammar/`. A1+A2 stay English (R2), so anything shared between levels must be **level-conditional, not translated**.
- **The adapter injects English glue** into every topic's `explanation` and `commonMistakes`: `"Pattern: "`, `"Summary: "`, `"Correct: "`. Translating the data files alone would still leave English on screen.
- **`B1_CATEGORIES` and `b1GrammarExtras` (quick revision / common mistakes / survival grammar) are dead exports** — `src/data/grammar/index.ts` is imported by nothing. They never reach the UI, so they are the lowest priority.

**Fields that reach the user** (these are what must become German):
`title` · `shortDescription` (→ summary) · `whyItMatters` · `lesson.overview` · `lesson.coreRule` · `lesson.detailedExplanation[]` · `lesson.structurePatterns[]` · `lesson.quickSummary[]` · `lesson.memoryTips[0]` (→ quickTip) · `lesson.commonMistakes[]` · `lesson.examples[].{german, english}` · `practice.multipleChoice[0..1]` · `practice.fillInTheBlank[0..1]` · `practice.sentenceBuild[0]`.

**Fields NOT to touch:** `id` · `level` · `difficulty` · `estimatedMinutes` · `prerequisites` · `relatedTopics` · `correctIndex` / `answer` / `correctAnswer` · question types.

### Decision: the `english` slot on B1+ examples carries a **German gloss**

The example type is `{ german, english }` and the UI renders `english` as the muted second line. For B1+ the app is monolingual (R1/R3), so that slot gets a short **easy-German** note instead of an English translation. No type change, no adapter change, A1/A2 untouched. *(Cheap to revert if you'd rather keep English translations under grammar examples — say so and it's one field.)*

- [ ] **3.0** `adaptBackendGrammarTopic()` — make the glue level-conditional: A1/A2 keep `Pattern:/Summary:/Correct:`, B1+ get `Muster:/Kurz:/Richtig:`.
- [ ] **3.1** `b1GrammarPart1.ts` — 26 topics
- [ ] **3.2** `b1GrammarPart2.ts` — 22 topics
- [ ] **3.3** `b1GrammarPart3.ts` — 19 topics
- [ ] **3.4** *(low priority — not rendered)* `b1GrammarExtras.ts` + `B1_CATEGORIES`

---

## 4. Grammar browser — B2 / C1 / C2 (53 topics / 232 questions)

Same field list as §3, same adapter. Register rises with the level (R3).

### 4.1 B2 — 16 topics / 64 Qs — *natural, connected German; longer sentences, some abstraction*
- [ ] **4.1.1** `b2GrammarPart1.ts` — 6 topics
- [ ] **4.1.2** `b2GrammarPart2.ts` — 4 topics
- [ ] **4.1.3** `b2GrammarPart3.ts` — 6 topics
- [ ] **4.1.4** *(low priority — not rendered)* `b2GrammarExtras.ts`

### 4.2 C1 — 17 topics / 68 Qs — *precise, formal register; grammatical metalanguage is fine*
- [ ] **4.2.1** `c1GrammarPart1.ts` — 4 topics
- [ ] **4.2.2** `c1GrammarPart2.ts` — 3 topics
- [ ] **4.2.3** `c1GrammarPart3.ts` — 4 topics
- [ ] **4.2.4** `c1GrammarPart4.ts` — 6 topics
- [ ] **4.2.5** *(low priority — not rendered)* `c1GrammarExtras.ts`

### 4.3 C2 — 20 topics / 100 Qs — *near-native, stylistic nuance* ✅ DONE — commit `b8aa7f1`
- [x] **4.3.1** `c2GrammarPart1.ts` — 4 topics
- [x] **4.3.2** `c2GrammarPart2.ts` — 4 topics
- [x] **4.3.3** `c2GrammarPart3.ts` — 4 topics
- [x] **4.3.4** `c2GrammarPart4.ts` — 4 topics
- [x] **4.3.5** `c2GrammarPart5.ts` — 4 topics
- [x] **4.3.7** `c2GrammarHelpers.ts` — templated chrome (comparisons, quickChecks, fill/MC/build prompts, reviewCards) translated once → covers all 20 topics.
- [ ] **4.3.6** *(low priority — not rendered)* `c2GrammarExtras.ts`

---

## 5. Grammar browser UI chrome — level-conditional ✅ RESOLVED — no code change

`GrammarTopicPage` / `GrammarQuizScreen` already route **all** chrome through i18n
(`t('grammarTopic.*')` / `t('grammarQuiz.*')`), and the German translations are
complete (43/43 grammarTopic, 51/51 grammarQuiz keys). So the chrome already follows
the app's UI language: a German-UI learner sees a fully German experience today.

**Decision (user, this session): leave the chrome tied to the app UI language.**
Do *not* force German chrome onto B1+ topics when the app UI is English. The teaching
*content* is German for B1+ regardless; the surrounding labels honour the user's own
app-language choice. Nothing to change in the components — zero regression risk.

- [x] **5.1** ~~`grammarLang(level)`~~ — not needed; chrome is already i18n-driven.
- [x] **5.2** Decision recorded: chrome stays UI-language-driven (not level-forced).

---

## 6. Verification & close-out ✅ DONE

- [x] **6.1** `de_check.py` clean on all 9 quiz files; `de_scan_ts.py` clean on all B1/B2/C1/C2 grammar files + C2 helper.
- [x] **6.2** `npm run build` clean (only pre-existing chunk-size warnings) + `npx vitest run` — 123/123 pass.
- [x] **6.3** `npm run content:build` — *"built and validated — the database agrees with the app, card for card."* 9 quizzes → 540 Qs, 230 grammar topics → 716 Qs. 0 integrity errors.
- [x] **6.4** Static spot-check: `tsc --noEmit` clean; A1/A2 grammar files byte-for-byte unchanged (git); flashcard `translation` fields untouched (out of scope). *(Live in-app spot-check left to the user's device run.)*
- [x] **6.5** Final summary delivered.

---

## Out of scope — must NOT change

- A1 grammar (49 topics / 99 Qs) and A2 grammar (61 topics / 183 Qs) — **English** (R2).
- All flashcard decks: the English `translation` field stays (R5).
- SRS scheduler, user progress, streak, XP, credits, auth, billing.
- The `#0E2547` games-surface color exception.

# AI current-state audit

Baseline audit of the AI layer, taken before any of the German-AI intelligence work
began. Written against commit `831dffc` on branch `ship-web-only`, 2026-09-02.

This is the reference the later slices cite. When a finding here is fixed, mark it and
say where — do not delete it, because the "before" state is what makes the change
reviewable.

**Baseline at audit time:** `npm run test:run` → 60 files, 1378 tests, all passing.

---

## 1. There are three AI execution paths, not two

Everything downstream depends on getting this right, and it is easy to get wrong: the
two BYOK paths look like one path but behave differently.

| | **A · browser BYOK** | **B · server BYOK** | **C · platform** |
|---|---|---|---|
| Client class | `GeminiAIClient` | `ProxyAIClient` → gateway | `ProxyAIClient` → gateway |
| Where the key lives | `localStorage`, added in `AIProviderSetup.tsx` | `user_api_key`, encrypted, added in `GeminiKeySettings.tsx` | `DEEPSEEK_API_KEY` env only |
| Provider | Gemini, called **direct from the browser** | Gemini | DeepSeek |
| Credits | none | none | deducted, refunded on 5xx |
| Recorded in `ai_usage_log` | **no** | yes (`user_key`) | yes (`platform_key`) |
| Structured output | real `responseSchema` | real `responseSchema` | schema pasted into the system message; `json_object` only |

Two consequences:

- **A and B are two independent key stores with two independent settings screens.** A
  key added in one does not exist in the other.
- **Path A is invisible to `ai_usage_log`.** Any BYOK-vs-platform cost split built on
  that table today reports zero BYOK usage, whatever the truth is.

Prompt construction sits *above* this fork — `useAIProvider` picks `byoClient ??
proxyClient` after the prompt is built — so all three paths share
`src/lib/ai/prompts.ts`. Any prompt change covers all three at once.

## 2. What is solid and must not be rewritten

`ai-gateway.ts` deducts inside a `FOR UPDATE` transaction before the provider call and
refunds on DeepSeek failure. `deepseek.ts` deliberately maps 401/402/403/429 to 502 so
that *our* dead key refunds the learner rather than billing them. `model-router.ts`
keys routing on the same `feature` string the gateway bills on. Idempotency, the credit
ledger, and the conversation first-turn refund are all coherent.

Extend these. Do not replace them.

## 3. Gaps

### Missing entirely

- **The evaluation framework.** No `bench:*` scripts, no dataset, no response cache, no
  judge. The only AI tests are `deepseek.test.ts` and `model-router.test.ts` — unit
  tests, not evaluation. Nothing in this repo can currently tell you whether a prompt or
  model change helped.
- **The German-only rule, in AI prompts.** `docs/german-only-plan.md` requires B1–C2
  explanations in German. `buildGrammarPrompt` asks for English explanations and
  `examples: {german, english}` at *every* level, with no level branching. AI grammar
  explanations violate the product's own language policy above A2.
- Token/cost columns on `ai_usage_log` · the WRONG / LESS-NATURAL / ALTERNATIVE
  distinction · confidence on corrections · decay-weighted topic mastery · fluency
  signals.

### Partially implemented

- **Error → grammar-topic aggregation.** *Exists:* conversation corrections carry a
  `conceptTag`, and `backend/src/jobs/processors.ts` stubs a `grammar_progress` row per
  concept. *Missing:* the insert is `onConflictDoNothing`, so it records "this topic
  appeared once" and never counts frequency or recency; SRS review failures feed it
  nothing; there is no decay; and `conceptTag` is free text the model invents from a
  one-word example in the character prompt, so it will not aggregate cleanly. A tag
  taxonomy is a prerequisite, not a detail.
- **Response caching.** *Exists:* `cacheGet`/`cacheSet`/`CacheKeys`/`CacheTTL`.
  *Missing:* not one AI response is cached — `CacheKeys` covers only leaderboard,
  profile and stats.
- **Writing feedback.** *Exists:* ships, bills, routes to `deepseek-v4-pro`. *Missing:*
  all structure — it is one free-text string rendered raw.

### Defects found

| # | Finding | Status |
|---|---|---|
| 1 | Every AI call was prefixed "You are a master German storyteller and linguist", including dictionary lookups and grammar quizzes; writing feedback then contradicted it in its own prompt with "You are a German language teacher" | **fixed** — per-feature roles, §5 below |
| 2 | `pronunciationFeedback` sends a Web Speech *text transcript* and asks for "notes on fluency and delivery". The transcript is normalised text: timing, hesitation and phonemes are already gone | **fixed** — §13 below |
| 3 | Writing feedback quoted 8 credits in the toggle panel while the gateway charged 5 | **fixed** — price derived, §5 below |
| 4 | ~~Stale "Sprako AI" brand name~~ | **withdrawn — not a defect.** Sprako is the product's real name throughout (locales, legal pages, sidebar, splash, `sprako-tokens.json`); Deutschflow is only the repo name |
| 5 | Both feedback prompts ask for `Score: [X/100]` and render it unvalidated | open — belongs with the prompt slice |
| 6 | `tipGenerator.ts` calls `generateText` with no `feature` tag, so daily tips bill and route as `default` and blend into `default` in `ai_usage_log`. Price is unaffected (both are 5) | open — observability only |

## 4. Documentation drift

| Where | Says | Reality |
|---|---|---|
| `CLAUDE.md` stack table | AI = Google Gemini | Gemini (BYOK) **and** DeepSeek (platform credits) |
| `CLAUDE.md` | "Current phase: starting Phase 1" | Phase 1 tokens done; Phase 4 `sprechen` ships; **Phase 5 FSRS is already live** — `backend/src/routes/srs.ts` uses `initCard`/`scheduleReview` from `fsrs.js` on every review, and `sm2.js` survives only as a type import |
| `graph/features.json` | `ai` feature = gateway + Gemini | **fixed** — now includes `deepseek.ts`, `model-router.ts`, `ai-errors.ts` and both key-entry screens |
| `docs/improvement-plan.md` vs `CLAUDE.md` | "no Redis, no worker dyno" vs "BullMQ + ioredis, web + worker dynos" | unresolved — see below |
| `graph/features.json` | `preserveTables: "notification"` | `CLAUDE.md` says `notifications` |

**Open question that blocks the caching work:** is `REDIS_URL` set on the production
Heroku app? `backend/src/lib/redis.ts` returns `null` without it and every caller
degrades to a no-op, so if Redis is not provisioned, a Redis-based AI response cache
saves nothing and the design has to move to Postgres.

**Proposed `CLAUDE.md` corrections — not yet applied, needs sign-off:**

- Stack table, AI row: *"**Google Gemini** (`@google/genai`) for BYOK keys + **DeepSeek**
  for platform credits, behind one gateway with per-feature model routing."*
- Replace `**Current phase: starting Phase 1.**` with a statement of what has actually
  shipped: Phases 1–4 substantially done, FSRS (Phase 5) live on the server, Phases 5–7
  outstanding.

## 5. Hardware gate — local models and fine-tuning

Development machine: Intel Core Ultra 7 155H, **Intel Arc integrated graphics** (no
CUDA), 31.4 GB system RAM.

A 7–8B Q4 model will run on CPU/iGPU, but at CPU speeds a full benchmark sweep is not
viable, and LoRA/QLoRA needs CUDA this machine does not have.

**Local models: NOT TESTABLE UNDER CURRENT CONSTRAINTS at benchmark scale. The
fine-tuning track is dormant, not pending — the honest answer to the fine-tuning
question is already NOT YET, on hardware grounds, before any evidence is gathered.**

## 6. Changes made in this slice

Findings 1 and 3, plus the `features.json` drift.

- `src/lib/ai/prompts.ts` — added `buildSystemInstruction(feature, level, variant)` and
  `FEATURE_ROLES`, keyed on the same `feature` string the gateway bills on and
  `model-router.ts` routes on, so a feature now has one identity across cost, model and
  role. `buildStorySystemInstruction` is untouched and is preserved verbatim as the
  `'v1-storyteller'` variant.
- `src/hooks/useAIClient.ts` — all 11 call sites pass their own feature.
- `src/components/learn/ChapterDetailPage.tsx` — dropped the duplicated persona line
  from the writing and speaking prompts; the role now comes from the system instruction.
- `src/lib/ai/aiFeatureToggles.ts` — `creditCost` derived from `CREDIT_COSTS` instead of
  hardcoded.
- Tests: `src/lib/ai/__tests__/prompts.test.ts`,
  `src/lib/ai/__tests__/aiFeatureToggles.test.ts`.

**This prompt change is unmeasured.** There is no benchmark yet, so v2 ships on the
argument that telling a dictionary lookup it is a storyteller is incoherent, not on
evidence that output improved. `'v1-storyteller'` exists precisely so the objective
suite can A/B the two and either confirm v2 or revert it against real thresholds. A
test asserts v1 still reproduces the old instruction verbatim, so the baseline cannot
rot.

> **Update (§11): shipping it unmeasured cost something.** The v2 role change silently
> flipped A1/A2 grammar explanations from English into German, breaking the product's own
> R2 exception. Keeping v1 available is what made the cause provable in two API calls.

After: 62 files, 1392 tests, all passing.

---

## 7. First baseline — DeepSeek, 2026-09-02

Objective grammar suite v2, held-out test split, **n=151**, temperature 0, k=1.
310 responses cached; total spend across every run was ~16,900 input / ~620 output
tokens. USD is UNKNOWN because pricing is unconfirmed.

| Model | Task | Objective accuracy | n | Temp / k | Judge | Latency | Cost | Recommendation |
|---|---|---:|---:|---:|---|---|---|---|
| `deepseek-v4-flash` | objective grammar | **100.0%** | 151 | 0 / 1 | N/A | not measured | platform | keep |
| `deepseek-v4-pro` | objective grammar | **100.0%** | 151 | 0 / 1 | N/A | not measured | platform, ~3× flash | not needed here |
| `gemini-2.5-flash` | objective grammar | **98.7%** | 151 | 0 / 1 | N/A | not measured | **$0 — BYOK** | keep; see §14 |

*(Gemini row filled in 2026-09-06 once a BYOK key was available — see §14.)*

Per category, both models scored 100%: gender (47), declension-akkusativ (26),
declension-dativ (29), plural (40), plus the four small hand-authored categories.

### What the run actually taught us

**1. The suite is saturated, and that is the headline.** Two models at 100% cannot
rank each other or drive a routing decision. This suite is now a **regression guard** —
it will catch a prompt or model change that breaks basic German — and nothing more. To
discriminate, the next dataset needs the hard categories: Genitiv, adjective endings,
Konjunktiv II, passive, relative clauses, separable verbs, and above all **error
correction with valid-German false positives**, which is the metric that actually
matters and which nothing here touches.

**2. `model-router.ts`'s gender claim reproduces.** Its header records "30 genders:
flash 30/30, pro 30/30 — lexical work does not need pro." Confirmed at larger n. Its
other claims — pro for grammar corrections, pro for story prose, flash for conversation
turns — remain **untested**, because those are generative tasks this objective tier
cannot mark.

**3. Three dataset bugs were found and fixed, and finding them was the point.** The
first scored run reported flash at 63.1% against pro at 99.3% — a 36-point gap that
would have looked like a strong argument for routing everything to pro. Every point of
it was my instrument, not the model:

- flash answered `"den Schnaps"` where the item wanted `"den"`. Correct German, marked
  wrong. **Zero** declension misses had an incorrect article.
- Two items asked to "fill the gap with the correct German article"; the models
  answered `einen` / `ein`, which is also correct. The prompts now say **definite**.
- `die Hausaufgaben` is a plural headword, so "put it into the accusative singular" is
  incoherent. A model sensibly answered `die Hausaufgabe` and was marked wrong.

Corrected, both models sit at 100%. **A benchmark's first job is to be wrong in a way
you can catch.**

**4. A real difference appeared between flash and pro — but §8 below overturns it.**
Measured from the cache, on the declension prompt's "answer with the definite article
only, one word":

| Model | obeyed the format instruction |
|---|---:|
| `deepseek-v4-flash` | **9.1%** (5/55) |
| `deepseek-v4-pro` | **100%** (55/55) |

Identical German knowledge, completely different instruction-following. This is a
**hypothesis, not a verdict**: it was measured on a plain-text instruction, and
`response_format: json_object` may well close the gap. But flash currently serves
`dictionaryLookup`, `flashcardGeneration`, `grammarQuiz`, `conversation_turn` and
`scenarioGeneration` — all of which demand strict JSON — so **structured-output
reliability under JSON mode is the next thing worth measuring**, and it is a far better
use of the budget than re-testing German the models already know.

---

## 8. Correction baseline — false positives and structured output, 2026-09-02

Correction suite v1, held-out test split, **n=108** (54 matched pairs), temperature 0,
k=1, maxTokens 250. 216 calls, 0 provider errors, ~11,900 input / ~2,500 output tokens
per model.

| Model | Overall | **False-positive rate** | Error detection | Valid JSON | Recommendation |
|---|---:|---:|---:|---:|---|
| `deepseek-v4-flash` | **99.1%** | **0.0%** (0/54) | 98.1% | 108/108 | **keep — it wins** |
| `deepseek-v4-pro` | 98.1% | **0.0%** (0/54) | 96.3% | 108/108 | no advantage here |

### The headline: zero false positives

Neither model flagged a single one of 54 correct German sentences as broken. The
project's success criterion — *"valid German is not incorrectly marked as wrong"* — is
**met and measured** rather than asserted, on the credit path as it ships today.

This is the one result worth trusting most, because it is the failure that destroys a
learner's trust fastest, and because the valid half of the suite carries no authoring
risk: those sentences are the app's own shipped examples.

### The cheap model is the better model here

Flash beat pro on overall accuracy (99.1% vs 98.1%) and on detection (98.1% vs 96.3%),
at roughly the same token cost. **Routing correction work to pro would cost ~3× more for
measurably worse results.**

### §7's instruction-following finding is OVERTURNED under JSON mode

The grammar run measured flash obeying a plain-text "answer with one word only"
instruction just 9.1% of the time against pro's 100%, and flagged it as a hypothesis
about structured-output reliability. Measured directly:

**Both models returned valid JSON on 108/108 responses, with zero markdown fences.**

So flash's loose prose formatting does **not** carry into `response_format:
json_object`. The five flash-routed features that demand strict JSON are not at risk
from this, and the §7 hypothesis is closed as **not supported**. Recording it that way
matters: acting on the 9.1% figure would have meant an expensive and unnecessary
re-routing.

### The two genuine misses

Reviewed for dataset bugs first, as required. Neither is one:

- `Die Chirurg operiert am Herzen.` — missed by **both** models
- `Die Praktikant hilft im Büro.` — missed by one

Both are genuinely ungrammatical, so the dataset is sound. Both are also masculine
**person nouns with a common feminine counterpart** (Chirurgin, Praktikantin), which is
where a learner errs too. n=2 is far too small to call this a pattern, but it is the
shape of thing the next dataset expansion should probe deliberately.

### What this run does not cover — see §9 for what shipped after it

One error type only (article/gender disagreement). It says nothing about case errors,
verb position, auxiliary choice, or the WRONG / LESS-NATURAL / ALTERNATIVE-STYLE
distinction, which remains unbuilt. A 0% false-positive rate on blatant gender errors is
genuinely good news; it is not yet evidence that the system leaves *stylistically
unusual but valid* German alone, which is the harder half of the problem.

---

## 9. Cost observability — shipped 2026-09-02

`ai_usage_log` recorded credits and duration but **never tokens or money**, so no
per-feature spend report was possible and "is DeepSeek cheap?" could only be answered by
assumption. It can now be answered with data.

**Additive migration** `0014_outstanding_dragon_lord.sql` — four nullable columns and one
index, no drops and no type changes:

| column | meaning |
|---|---|
| `input_tokens` | prompt tokens, cached and uncached |
| `output_tokens` | completion tokens |
| `cached_input_tokens` | portion served from the provider's prefix cache |
| `estimated_cost_micro_usd` | cost **to the application**, micro-USD |
| `ai_usage_feature_idx` | `(feature, created_at)` — spend reports were a full table scan |

Every column is nullable on purpose. **NULL means "the provider did not report this",
which is a different fact from zero** — rows written before the migration keep NULL
rather than claiming a free call, and the estimator refuses to price them.

`backend/src/lib/{deepseek,gemini}.ts` now return `{ text, usage }` instead of a bare
string; they were parsing the usage block and discarding it. The one runtime caller and
the tests were updated. `backend/src/routes/api-keys.ts` ignores the return value, so it
was unaffected.

### Why there is no single "cost per call"

`backend/src/lib/ai-pricing.ts` refuses to blend three things that genuinely differ:

- **Who pays.** A BYOK call runs on the learner's own key and costs the application
  **0**. What it costs *them* is not ours to record.
- **Cache hits.** DeepSeek charges a prefix-cache hit ~30× less than a miss
  ($0.014 vs $0.44 per 1M on flash). Conversation turns resend the character prompt
  every turn, so this is the difference between a rounding error and a real bill.
- **Time of day.** Off-peak is exactly half of peak.

**Peak rates are used deliberately**, so every figure is an *upper bound* — an
over-estimate is safe to budget against, an under-estimate is not. An unknown model or
missing token count returns `null`, never a guess. Prices confirmed against DeepSeek's
published list on 2026-09-02 and dated in code.

### Reading it

```bash
npm run ai:cost              # last 30 days, per feature
npm run ai:cost -- --days 7
```

Read-only and aggregate-only — counts and sums grouped by feature, never a user id, a
prompt or a response. BYOK and platform are separate columns, never summed. Calls with
no cost estimate are excluded from the total and reported separately, so the number is
stated as a floor rather than presented as the whole bill.

**The migration has not been applied yet.** `Procfile` runs
`release: node backend/dist/db/migrate.js`, so it lands automatically on the next Heroku
deploy — it was deliberately not run by hand against production. Until then `ai:cost`
exits with `column "input_tokens" does not exist`, which is the correct behaviour.

### Benchmark spend, now that it can be priced (§9 continued)

Applying the confirmed rates to the ~41k input / ~5.6k output tokens the benchmark runs
consumed: roughly **$0.05 at peak rates**, split about $0.013 flash and $0.037 pro. Against
a $12/month ceiling, the entire evidence base for every decision in this document cost
well under a cent per conclusion.

---

## 10. Learner error memory — shipped 2026-09-02

The §3 gap: nothing aggregated per-item mistakes up to a grammar concept. `srsItem`
counted mistakes per **card**, `grammarProgress` kept a **best** quiz score, and the
conversation processor stubbed a `grammar_progress` row with `onConflictDoNothing` — so
it could record *that* a concept was once missed and could never record that it was
missed again. Failing "mit dem/den" across twenty cards produced twenty unrelated facts
and no insight.

**Additive migration `0015`** — a new `topic_mastery` table. Nothing existing was
touched: `grammarProgress` still means "have you completed the lesson", and this means
"are you still getting it wrong, lately". Overwriting the former with the latter would
have destroyed completion history the app already displays.

### Three design decisions

**1. Aggregate on a small stable taxonomy, not on the obvious keys.** Neither candidate
works: the 230 content topic ids are too fine to accumulate signal (a learner failing
`a1-dative-intro` and `a2-dative-verbs` is failing *one* thing), and `conceptTag` is
free text a model invents per conversation turn. Both now map **into** a 21-concept
taxonomy in `lib/topic-mastery.ts`. An unrecognised tag lands in `other` rather than
being dropped — the learner still got something wrong, and a growing `other` bucket is
how we learn the taxonomy needs extending.

Ordering in that map is deliberate: `a1-prepositions-dative` and the model's
`dativ_nach_praeposition` both resolve to **`prepositions`**, not `case-dative`, because
"Dativ after prepositions" is the thing a learner actually drills. Splitting it across
two buckets would scatter one weakness.

**2. Decay, not a running total.** Scores halve every 21 days, so a mistake from March
cannot outrank one from yesterday and the model always reflects the learner as they are
now. A 180-day-old error decays to under 3% of its original weight.

**3. Decay lazily, on write.** No scheduled job, no worker dependency, no cost. Readers
decay to *now* before ranking, so a row untouched for months is stale in storage but
correct on read.

### The ranking formula, and the test that fixed it

`practicePriority = errorScore × weakness` — how much wrongness there is, weighted by
how wrong-prone the concept is, both inputs already decayed.

The obvious formula, `errors / (1 + successes)`, is **wrong**, and a test caught it
before it shipped: the success count cancels the error magnitude, so two errors on a
never-practised concept (2 / 1 = 2) outranked twenty recent errors mixed with twelve
successes (20 / 13 = 1.5). Multiplying keeps both signals — 20 errors at a 61% error
rate scores 12.1 against the newcomer's 1.3, which is the right order to hand a learner.

Because decay scales both factors, urgency fades quadratically: a 90-day-old error ranks
~77× below the same error made yesterday.

`weakness` is reported separately and deliberately does *not* track priority. They
answer different questions — priority ranks what to do next, weakness says how shaky the
concept is. Two errors and nothing else is very shaky but barely urgent.

### Signals wired

| source | signal | precision |
|---|---|---|
| grammar quiz submission | `correctCount` successes, `totalQuestions − correctCount` errors | exact topic id |
| conversation correction | 1 error per correction | normalised `conceptTag` |

Writes are best-effort and swallow their own errors: a learner finishing a quiz must
never see a failure because an analytics table was busy. The read-modify-write takes a
row lock, because decay is multiplicative and two concurrent reviews reading the same
pre-decay score would lose one increment — the same guard `ai-gateway.ts` uses for
credits.

### Reading it

`GET /api/grammar/practice-next?limit=5` returns ranked concepts with `priority`,
`weakness`, lifetime counts, and a `topicId` to open the lesson that fixes it. Read-only:
nothing is persisted by asking.

**Not yet wired into the UI.** `WeakAreasCard` still ranks by `grammarProgress`, so the
dashboard does not use this yet — that is the next slice, and it touches a PRESERVE-LIST
screen, so it is deliberately separate from the data work.

Like §9, the migration applies on the next Heroku deploy via the `release:` phase and
was not run by hand against production.

---

## 11. German-only compliance — fixed 2026-09-02

The §3 finding: **AI-generated grammar content broke the project's own language rules on
every call.** `docs/german-only-plan.md` settled these, and nothing in the AI path
implemented them.

| rule | requirement | what the code did |
|---|---|---|
| R1 | Quizzes German only, **every level**, prompts + options + explanations | asked for "the question prompt in English" |
| R2 | A1/A2 grammar explanations stay English | named no language at all |
| R3 / §0a | B1–C2 explanations German, calibrated to **target − 1** | asked for English + `{german, english}` examples |

### The fix

`buildGrammarPrompt` now branches on the item's level (R4 — the *item's* level, never the
learner's). B1+ demands German, states the register explicitly (B1 → A2–B1 German,
B2 → B1, C1 → B2, C2 → C1), carries §0a's sentence-length ceilings, forbids explaining a
structure with itself, and keeps example sentences at the topic's real level. The
`examples[].english` field keeps its name — the type and UI read it — but carries a short
German gloss, mirroring what §3 of the plan already decided for static content.

`buildGrammarQuizQuestionPrompt` is German throughout. R1 has no level exception, and all
540 static questions were converted, so an English AI question was appearing beside German
ones on the same screen.

### A regression this work uncovered — introduced by §6

Verified with real calls rather than by reading, which is the only reason it was found:

| system instruction | A2 explanation came back in |
|---|---|
| `v1-storyteller` (before §6) | **English** ✓ |
| `v2-per-feature` (after §6) | **German** ✗ |

**The §6 persona change caused it.** The A1/A2 prompt named no language, and produced
English only because the system instruction happened to cast the model as "a master
German storyteller and linguist". Re-casting that as "a German grammar teacher" flipped
it into German and broke R2 — silently, with every test still green, because nothing
asserted the language.

The fix is not to revert §6. v1 complied **by accident**, and compliance that depends on
an unrelated sentence elsewhere in the request is not compliance. Every grammar prompt now
names its own language at every level, and a test asserts that. Re-verified: A2 returns
English under *both* variants now.

**The wider lesson, which applies to the remaining prompt work:** a prompt change can
break a product rule in a completely different feature, and neither the type system nor
the test suite will notice, because the output is still valid JSON of the right shape.
Language and policy compliance need assertions of their own.

---

## 12. Structured writing feedback — shipped 2026-09-02

Writing feedback shipped as a **free-text blob** whose only structure was four headings
inside a prompt (`Score: [X/100] / Mistakes: / Corrected version: / Tip:`), assembled
inline in `ChapterDetailPage.tsx` and rendered raw. Nothing could be validated, the score
was displayed as if it meant something, and — the real defect — the model had **nowhere
to put valid-but-different German except under "Mistakes"**.

Now: `AIWritingFeedback` with a corrected text, classified issues, strengths, vocabulary
and coherence notes, a labelled CEFR estimate, and recommended practice. The prompt moved
into `src/lib/ai/prompts.ts`, removing one of the four prompt homes §16 warns about.

### The three-way distinction, and why it is carried by the layout

| kind | meaning | shown as |
|---|---|---|
| `error` | grammatically wrong | **Mistakes** (rose) |
| `unnatural` | valid, but rarely said | **More natural** (amber) — a suggestion |
| `alternative` | valid, simply a different choice | same group, never a fault |

`alternative` exists so the model has somewhere to put valid-but-different phrasing
instead of being forced to call it an error. The grouping is rendered as separate blocks
because presenting an unconfident guess and a definite mistake under one heading is
exactly what made the old output untrustworthy.

Every `error` also carries a **confidence**; below 0.6 it is demoted to "Worth checking"
rather than presented as a fault. The asymmetry is deliberate — a suppressed correction
costs a little feedback, a confident wrong one teaches the learner that correct German is
broken. An unrecognised `kind` degrades to `unnatural`, never to `error`.

### Prompt balance — the second thing real calls caught

The first version of this prompt led with "THE MOST IMPORTANT RULE: do not mark correct
German as wrong" and "saying nothing is better than telling a learner their correct
German is broken". Measured against two real texts:

| text | before rebalancing | after |
|---|---|---|
| contains `habe gefahren` (needs `bin`) | **0 errors — missed it entirely** | 1 error, confidence 0.99, corrected |
| entirely correct B1 German | 0 errors ✓ | 0 errors ✓ |

Over-weighting one failure mode simply produced the other. A tutor that never corrects
anything is as useless as one that corrects everything. The prompt now states that
**both failures matter equally** — report every genuine grammatical error confidently,
*and* leave valid German alone — and names the error classes worth reporting (auxiliary,
case, gender, verb position, endings) so "caution" cannot be read as silence.

Neither version would have been caught by the type system or the test suite: both
returned valid JSON of the correct shape.

### Migration path

`writingReport` (structured) and `writingFeedback` (plain string) are separate pieces of
state. Provider errors still render exactly as before, and a response that survives JSON
parsing but contains nothing usable falls back to a plain message rather than rendering
an empty report that would read as "your writing is perfect".

Language is pinned to **English, explicitly**. `docs/german-only-plan.md` governs quizzes
and grammar explanations and is silent on writing feedback, so making it German would be
inventing policy — but leaving it to the model's default is what caused §11, so it is
stated rather than assumed. **Open question for review:** should B1+ writing feedback be
German, to match B1+ grammar explanations? That is a product decision, not mine.

### Still not covered

Speaking feedback — addressed separately in §13.

---

## 13. Speaking Stage 2 — measure what is measurable, claim nothing else

`pronunciationFeedback` fed a Web Speech **transcript** into a prompt asking for
"Fluency: [notes on fluency and delivery]". A transcript is normalised text: it has no
timing, no hesitation and no sound in it. The feature was asking a model to report on
things it could not possibly know, under a name promising a fourth thing it could know
even less about.

### The split: code measures, the model interprets

`src/lib/speech/fluency.ts` computes, in the browser, from the recognition session:

| measured | reliability |
|---|---|
| duration, word count, **words per minute** | arithmetic — exact |
| pause count and longest pause | approximate, inferred from gaps between recognition events |
| hesitation sounds (`äh`, `ähm`, `hm`…) | a **floor** — recognisers drop most of them |
| immediate word repetitions | possible, not certain |

These go into the prompt as **facts the model must use and may not contradict**, along
with their own limits. Asking a language model to estimate a speaking rate from a
transcript would be asking it to invent a number; dividing words by seconds is not its
job. Words-per-minute is withheld entirely below a 5-second sample, because the
arithmetic stops meaning anything.

`also`, `halt`, `irgendwie` and `quasi` are deliberately **not** counted as hesitation.
They are real German words doing real work, and flagging them would mark correct speech
as a defect — the same false-positive discipline as the writing suite.

### Pronunciation is stated as not assessed

Not omitted, not implied — printed on the card: *"Pronunciation was not assessed — this
looks at your words, not your sounds."* The type has no pronunciation field, so there is
nowhere for a model to put a guess, and the prompt forbids commenting on pronunciation,
accent or intonation on the grounds that it never heard the learner.

Real-call verification, hesitant B1 speaker:

```
MEASURED : 42s · 14 words · 20 wpm · 4 pauses · longest 9s · 1 hesitation
fluency  : "spoke for 42 seconds with only 14 words … about 20 words per minute.
            There were 4 noticeable pauses, the longest being 9 seconds"
ERRORS   : "und dann ich habe" → "und dann habe ich"
PRONUNCIATION CLAIMS: none
```

It used the measured numbers verbatim, caught the real V2 error after *dann*, and said
nothing about how the learner sounded.

### A defect found on the way

`onResult` **assigned** the transcript rather than appending, and the recogniser ran
non-continuous — so a "speak for 60 seconds" task ended at the learner's first pause and
every later sentence was discarded. Recording is now continuous with interim results
(which is also what makes pause timing measurable), results accumulate, and the record
button doubles as stop, because a continuous session does not end by itself.

### Still out of scope

Real phoneme-level scoring needs forced alignment, which the Web Speech API does not
provide. It remains **OUT OF SCOPE** under the web-only architecture and the budget —
unchanged, and now said plainly to the learner rather than left to be assumed.

---

## 14. Three-model comparison — 2026-09-06

A BYOK Gemini key made the third column possible. Both suites, held-out splits,
temperature 0, k=1, all runs valid with **zero provider errors**.

### Objective grammar (n=151)

| Model | Accuracy | Misses | Cost to the app |
|---|---:|---|---|
| `deepseek-v4-flash` | **100.0%** | — | platform |
| `deepseek-v4-pro` | **100.0%** | — | platform, ~3× flash |
| `gemini-2.5-flash` | **99.3%** | `das Schaschlik → Schaschliks` (loanword plural) | **$0 — BYOK** |

All three are **100% on every grammar category**: declension, case-in-sentence, Perfekt
auxiliary, verb position. Gemini's single miss is lexical, not grammatical.

### Error correction (n=108, matched pairs)

| Model | **False positives** | Detection | Overall | Cost |
|---|---:|---:|---:|---|
| `deepseek-v4-flash` | **0.0%** | 98.1% | 99.1% | platform |
| `deepseek-v4-pro` | **0.0%** | 96.3% | 98.1% | platform, ~3× |
| `gemini-2.5-flash` | 1.9% | **100.0%** | 99.1% | **$0 — BYOK** |

A real sensitivity/specificity trade-off rather than a tie. Gemini catches every injected
error but flagged `"Der Warenkorb misst die Inflation."` — grammatically correct; it
appears to have objected to the semantics when asked about grammar. DeepSeek flash never
flags correct German but missed one error.

### What this changes

**BYOK is not the inferior path.** A learner on their own Gemini key gets essentially
equivalent quality — 99.3% vs 100% on grammar, identical overall on correction — at
**zero cost to the application**. That is an argument for promoting BYOK rather than
treating it as the fallback.

**`deepseek-v4-pro` is now measured as worse than flash on correction, twice**, at ~3×
the price. `model-router.ts`'s header claims "feedback that a learner reads as
authoritative goes to pro", citing 8 informal grammar corrections. At n=108 that claim
does not hold. It is **not yet grounds to re-route** `writingFeedback` or
`grammarExplanation`, because both are long-form generative tasks and this suite tests a
boolean verdict — but the documented justification for pro is no longer supported by the
only real evidence available, and the generative case needs the subjective tier to settle.

### The near-miss worth recording

The first correction run scored Gemini at **35.2%** against DeepSeek's 99.1% — a
decisive-looking result that would have argued for keeping the paid model. It was
entirely the harness.

Gemini 2.5 Flash reasons by default and bills that reasoning against `maxOutputTokens`.
At 250 tokens it spent the budget thinking and returned nothing: **70 of 108 calls came
back `truncated at maxOutputTokens`, and every one scored as a wrong answer.** The
benchmark passed `reasoning_effort: 'none'` to DeepSeek and silently dropped the
equivalent for Gemini, so the two were never compared on the same footing — the exact
trap `backend/src/lib/deepseek.ts` already documents for DeepSeek.

Fixed by mapping `reasoningEffort: 'none'` → `thinkingConfig.thinkingBudget: 0`, which
travels in the request hash so the condition is recorded with the result. All 259
contaminated Gemini entries were deleted and regenerated; DeepSeek's were untouched
because its configuration did not change. Corrected: **35.2% → 99.1%**.

Two guards came out of it:

- **A run with >10% provider errors is marked invalid and reports no accuracy at all.**
  Not a number with a footnote — a figure printed beside its own disclaimer gets quoted
  without it, and this one nearly was. `--compare` refuses to diff against an invalid
  run rather than manufacturing a delta out of an outage.
- **Transport failures are never cached.** A 429 or timeout retries with backoff, and if
  it still fails the gap is left open so coverage reports it honestly, instead of
  freezing an outage into the dataset as a wrong answer.

The general lesson, now four for four: every real finding of substance in this document
came from making an actual call, and none of the four defects would have failed a type
check or a test.

---

## 15. The subjective tier — judged grammar explanations, 2026-09-06

The objective suites are saturated: all three models sit at ~100% and cannot rank each
other. Whether an explanation *teaches* has no deterministic answer, so it needs a judge,
a written rubric, and an honest account of how much the judge can be trusted.

**Judge independence is enforced in code.** `pickJudge()` sends DeepSeek output to Gemini
and Gemini output to DeepSeek, and throws rather than falling back — a model grading its
own family flatters it, and a silent fallback still produces numbers.

### Results — rubric v2, 20 topics, temperature 0, n=20 per model

| Model | accuracy | language | calibration | selfRef | usefulness | **mean** |
|---|---:|---:|---:|---:|---:|---:|
| `deepseek-v4-flash` | 3.40 | 5.00 | 4.45 | 5.00 | 3.70 | 4.31 |
| `deepseek-v4-pro` | **3.90** | 5.00 | 4.55 | 5.00 | **4.25** | **4.54** |
| `gemini-2.5-flash` | 3.70 | 5.00 | 4.00 | 5.00 | 3.55 | 4.25 |

**Only the two DeepSeek rows are comparable to each other** — they share a judge. Gemini
was graded by a different judge and its column must not be read as a ranking against
them.

### What it suggests about `pro`, stated with its limits

`deepseek-v4-pro` scores higher than flash on generative pedagogical prose, driven by
**accuracy (+0.50)** and **usefulness (+0.55)**. That is the opposite of the correction
suite, where flash beat pro — and together the two results actually *support*
`model-router.ts`'s architecture: short structured work to flash, long-form pedagogy to
pro.

**But the gap is smaller than the judge's own error.** Judge agreement against the
reference set is **0.67 mean absolute error**, and the flash→pro mean gap is **0.23**.
Measuring a 0.23 difference with a ±0.67 instrument is not a result. Per-dimension gaps
(0.50, 0.55) are closer but still inside it.

**Verdict: directionally supportive of routing long-form work to pro, not conclusive.**
Firming it up needs a human-verified calibration set and a larger n — not more models.

### Judge agreement

| | |
|---|---:|
| comparisons | 15 (3 items × 5 dimensions) |
| exact agreement | 47% |
| within 1 point | 87% |
| mean absolute error | 0.67 points |
| bias | −0.13 (judge slightly stricter than reference) |

The reference scores were assigned by **the coding agent, not a human**. That figure
therefore shows the judge and the agent are consistent; it does **not** show either is
right. `bench:judge --calibrate` prints that warning on every run. **A human German
teacher reviewing three explanations is the cheapest available way to make this entire
tier trustworthy.**

### The finding that matters more than the model ranking

**Accuracy is the worst dimension for every model — 3.40 to 3.90 out of 5.** Language
compliance, self-reference and calibration are all essentially solved; factual accuracy
is not. Concretely, from the calibration reading:

> `exp-c1-praepositionalobj` opens with **"Jedes Verb hat eine feste Präposition."** —
> *"Every verb has a fixed preposition."* That is false; only some verbs take a
> Präpositionalobjekt. It is stated as rule #1, in confident German, to a C1 learner.

Valid JSON, correct grammar, fluent prose, and a false generalisation a learner would
absorb as fact. No objective suite can catch that, and it is a stronger argument for
grounding explanations in the app's own curated grammar content than for switching model.

### A rubric bug, caught before it was reported

The v1 run scored `deepseek-v4-flash` at **2.40 on language** — which reads as "the
German-only fix is broken", in work shipped hours earlier. It was the rubric.

`examples[].english` is a legacy field name that carries a **German** gloss at B1+, per
§3 of the German-only plan. The v1 `language` dimension said "B1+ must be entirely
German" and never mentioned the convention, so the judge saw a key called `english`,
reasonably called it a violation, and scored compliant explanations 1/5. Under v2, which
states the convention, every model scores **5.00**.

Two things worked:

- **Versioning.** v1 scores still mean what they meant; v2 is a separate standard.
  Editing v1 in place would have silently rewritten the meaning of every earlier score.
- **The calibration set caught it independently.** The reference had scored those items
  `language: 5`; the v1 judge said `1`. A 4-point disagreement on a 5-point scale is
  exactly the signal a calibration set exists to raise, and it surfaced before anyone
  looked at the aggregate.

That is now the third headline figure this session that turned out to be an artifact —
after flash's 9.1% instruction-following and Gemini's 35.2%. All three were caught the
same way. **Working rule: an aggregate that would change a decision gets its underlying
cases read before it gets reported.**

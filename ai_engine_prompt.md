# MASTER ENGINEERING PROMPT — Deutschflow German AI Intelligence Upgrade

You are the lead AI engineer, ML engineer, backend engineer, and product engineer working on my EXISTING German-learning application.

Your job is NOT to build a new AI architecture from scratch.

Your job is to deeply understand the existing application, preserve everything that already works, identify the genuine gaps, and systematically improve the German-learning AI system.

---

# 0. CORE OBJECTIVE

Transform the existing application into a highly personalized, reliable, cost-efficient German-learning AI tutor.

The system should eventually provide:

* grammar correction
* writing correction
* writing evaluation
* CEFR estimation
* German explanations
* personalized exercises
* stories
* dialogues
* vocabulary generation
* flashcards
* adaptive learning
* conversation
* speaking feedback
* potentially pronunciation analysis later

BUT:

## DO NOT use AI everywhere.

Use:

### Deterministic software

when deterministic logic is more reliable.

### LLMs

when natural-language reasoning/generation is genuinely useful.

### Speech models

for speech-related tasks.

### Fine-tuning

ONLY if measured evidence demonstrates that it is worth doing.

The goal is NOT:

> "Use more AI."

The goal is:

> "Build the best German-learning experience using the minimum AI necessary."

---

# 1. CRITICAL: THE REPOSITORY IS THE SOURCE OF TRUTH — INCLUDING OVER THIS PROMPT

Before modifying anything, inspect the actual repository.

Do NOT assume the architecture described in this prompt is current. It was accurate at the time of writing and will drift.

The current repository already contains substantial AI infrastructure. As of the last verified audit:

| Capability | Where it already lives |
| --- | --- |
| AI gateway, BYOK + credit routing, fallback, refund | `backend/src/lib/ai-gateway.ts` |
| Gemini provider (BYOK path) | `backend/src/lib/gemini.ts`, `src/lib/ai/geminiClient.ts` |
| DeepSeek provider (platform-credit path) | `backend/src/lib/deepseek.ts` |
| Per-feature model routing (flash/pro, temp, maxTokens, reasoningEffort) | `backend/src/lib/model-router.ts` |
| Client-side provider abstraction | `src/lib/ai/capabilities.ts`, `providers.ts`, `clientFactory.ts`, `types.ts` |
| Per-call AI usage log | `ai_usage_log` table, `backend/src/db/schema.ts` |
| Credit costs per feature | `CREDIT_COSTS` in `ai-gateway.ts`, mirrored in `src/lib/billing/creditTypes.ts` |
| Per-feature AI toggles | `src/lib/ai/aiFeatureToggles.ts` |
| SRS scheduling | `backend/src/lib/sm2.ts` AND `backend/src/lib/fsrs.ts` |
| Redis cache helpers (`cacheGet`/`cacheSet`/`CacheKeys`/`CacheTTL`) | `backend/src/lib/cache.ts` |
| Job queue | `backend/src/lib/queue.ts`, BullMQ + `redis.ts` |
| Voice conversation stack | `src/components/sprechen/*`, `src/hooks/useConversation.ts`, `backend/src/routes/conversations.ts`, `conversation_session` / `conversation_turn` tables |
| Pronunciation (word-level, Web Speech) | `src/components/PronunciationPractice.tsx`, `src/lib/speech/recognition.ts` |

## DO NOT recreate:

* another provider abstraction
* another model router
* another usage logger
* another SRS system
* another vocabulary system
* another AI gateway
* another cache or queue layer
* another conversation pipeline

unless the existing implementation has a demonstrable deficiency that you have stated in writing.

Extend existing systems.

## Verify this table before trusting it

Run the graph queries in §2 and correct anything above that has drifted. If this prompt and the repository disagree, **the repository wins and you must say so in the audit.**

---

# 2. REPOSITORY DISCOVERY

Do NOT blindly read hundreds of files.

Use the repository's existing graph tooling.

First inspect:

* CLAUDE.md
* package configuration
* architecture documentation (`docs/`, `graph/MAP.md`)
* current git status
* recent git history

Run:

```
npm run graph
npm run graph -- feature ai
npm run graph -- feature srs
npm run graph -- feature sprechen
npm run graph -- impact <file>      # before editing any important file
```

Use targeted search for:

* AI · Gemini · DeepSeek · prompts · model routing · usage logging
* writing · grammar · flashcards · vocabulary · SRS · CEFR
* speaking · speech · games · learner errors

Do not perform a 637-file / 200k+ LOC deep read unless genuinely necessary.

---

# 3. KNOWN-STALE DOCUMENTATION — RECONCILE BEFORE OBEYING

CLAUDE.md is authoritative on rules but has drifted on facts. Two known discrepancies:

1. **The stack table's AI row.** If it still names only Google Gemini, that is out of date — the app runs Gemini (BYOK) *and* DeepSeek (platform credits). Verify against `ai-gateway.ts` and treat the code as truth.
2. **`Current phase:`.** The stated phase is behind reality — Phase 4 work (`sprechen`) ships, and `fsrs.ts` exists although FSRS is listed as a Phase 5 upgrade.

**Do not silently act on either discrepancy and do not silently rewrite CLAUDE.md.** Report both in the §4 audit with evidence, propose the corrected wording, and ask before editing CLAUDE.md. Everywhere else, §33's precedence rule stands: the repository rule wins over this prompt.

---

# 4. FIRST DELIVERABLE: CURRENT-STATE AUDIT

Before implementation, produce a concise report.

## Existing AI architecture

Identify: gateway · providers · models · routing · fallback · BYOK · credit system · prompts · schemas · logging · caching · queues.

## Existing German-learning architecture

Identify: CEFR · vocabulary · decks · chapters · SRS · games · learner progress · writing · grammar · existing AI features.

## Existing gaps

Explicitly classify every item as one of:

ALREADY IMPLEMENTED · PARTIALLY IMPLEMENTED · MISSING · BROKEN · NEEDS IMPROVEMENT

For anything marked PARTIALLY IMPLEMENTED, state precisely which part exists and which part is missing. "Partially" without that split is not an audit finding.

## Documentation drift

List every place CLAUDE.md, `graph/features.json`, or `docs/` disagrees with the code.

Do NOT implement something merely because this prompt mentions it.

---

# 5. EXISTING MODEL ARCHITECTURE

Preserve the current multi-provider architecture:

* **Gemini** — BYOK users, their own key, zero credit deduction
* **DeepSeek** — credit-paying users, platform key from `DEEPSEEK_API_KEY` env only
* fallback from the BYOK path into the platform path, with **credit refund on platform failure**
* per-feature routing via `model-router.ts`

Do NOT replace this with a new abstraction. Improve it only where necessary.

The model layer should support future experimentation without forcing the entire application to change.

---

# 6. MODEL COMPARISON PROJECT

Scientifically determine which model should perform which task.

Do NOT select models based on marketing claims or personal preference.

Note that `model-router.ts` already documents informal benchmarks in its header comments (30 genders, 8 grammar corrections, story prose, conversation turns). **Treat those as hypotheses to be reproduced, not as results.** The framework you build must be able to re-run them and either confirm or overturn them.

The comparison set is limited to what is actually testable under the project budget:

* current Gemini model(s) — `gemini-2.5-flash`
* current DeepSeek model(s) — `deepseek-v4-flash`, `deepseek-v4-pro`
* any locally runnable model, subject to the hardware gate in §22

Do NOT add expensive API providers merely for completeness.

If a provider cannot be tested under the current budget, mark it:

**NOT TESTABLE UNDER CURRENT CONSTRAINTS**

Do not invent results.

---

# 7. BUDGET CONSTRAINT

This is a hard constraint, not a preference.

Total monthly AI spend must stay at roughly **$12/month or below**. Do not propose paid APIs, GPU rental, hosted training, or managed vector databases. Anything that creates significant recurring cost requires explicit approval before it is even prototyped.

Separate:

## BYOK cost

The user supplies their own API key. Costs the application nothing.

## Platform credit cost

The application pays for the model (DeepSeek).

Cost reports must distinguish:

* BYOK provider cost
* platform-paid provider cost
* estimated cost to the user
* estimated cost to the application

Never report one blended "cost per task" if the economics differ.

---

# 8. BUILD A REAL GERMAN AI BENCHMARK

This is the most important missing capability. Nothing like it exists in the repo today.

Create a reusable evaluation framework, split into an objective tier (§9) and a subjective tier (§10), governed by the methodology rules in §11–§14.

---

# 9. OBJECTIVE BENCHMARK

Create machine-checkable tasks where an objective answer exists.

### Grammar

article/gender · Akkusativ · Dativ · Genitiv · prepositions · verb position · subordinate clauses · adjective endings · conjugation · Perfekt · Präteritum · modal verbs · separable verbs · reflexive verbs · Konjunktiv II · passive · relative clauses

### Vocabulary

correct meaning · grammatical gender · plural · case · preposition · collocation · contextual usage

### Exercise generation

answer correctness · answer uniqueness · answer leakage · CEFR appropriateness

Objective results must be machine-scored. No judge, no human, no LLM in the scoring path.

Where a task has multiple valid answers, the dataset carries an `acceptableAlternatives` array and scoring accepts any of them. A valid alternative scored as wrong is a **dataset bug**, and fixing it takes priority over any model change.

---

# 10. SUBJECTIVE BENCHMARK

Some qualities cannot have one deterministic answer: naturalness · explanation quality · coherence · story quality · pedagogical usefulness · writing feedback quality.

For these:

* Use an LLM-as-judge rubric, with the rubric written down and versioned.
* Build a small human-verified calibration set.
* Measure and report judge agreement against that human-reviewed set.

## Judge independence is mandatory

The judge model MUST come from a different model family than the system under test. Do not let DeepSeek grade DeepSeek — self-preferential bias is large and well documented.

* Judging DeepSeek output → judge with Gemini.
* Judging Gemini output → judge with DeepSeek.
* If a same-family judgement is unavoidable, run it in both directions and report the gap explicitly.

Always report: judge agreement · sample size · rubric version · model under test · judge model.

Do not present subjective scores as objective truth.

---

# 11. BENCHMARK DETERMINISM

`model-router.ts` sets temperature per feature — currently 0.3 to 1.3, with `storyGeneration` at 1.3. Benchmarking a generative task at 1.3 produces run-to-run variance that will exceed the acceptance threshold in §13. You would be measuring the sampler, not the model.

Rules:

1. **Objective benchmarks run at temperature 0** wherever the provider supports it.
2. Where temperature 0 is unsupported, or the task is inherently generative, run **k ≥ 5 samples** per item and report **mean ± standard deviation**. Apply the acceptance threshold to the mean, and refuse a result whose standard deviation exceeds the claimed improvement.
3. Record temperature, k, and any seed alongside every result. A result without them is not reportable.
4. When comparing prompts, hold model, temperature and k fixed. When comparing models, hold prompt, temperature and k fixed. Never vary two at once.

---

# 12. BENCHMARK ECONOMICS — THE BENCHMARK MUST NOT BANKRUPT THE PROJECT

A single full run is roughly 150 items × 3 models × 5 samples ≈ 2,250 calls, and you will run it repeatedly while tuning prompts. Under §7 this is not affordable if handled naively.

Mandatory design:

1. **Cache every raw model response to disk**, keyed by `(model, prompt hash, temperature, sample index)`. Re-scoring, rubric edits, judge swaps and threshold changes MUST read the cache and make zero API calls. Call online once; score offline forever.
2. **Scoring and generation are separate commands.** A rubric change never triggers a regeneration.
3. Prefer the **BYOK/free-tier path** for benchmark traffic. Never bill benchmark runs to the user-facing credit pool.
4. Every benchmark report states **its own cost** — calls made, calls served from cache, estimated spend.
5. Cache files are committed or archived so that historical comparisons stay reproducible after a model is deprecated.

---

# 13. ACCEPTANCE THRESHOLDS

Every optimization needs a measurable acceptance criterion, with a real sample size.

A prompt or model change is accepted only if all hold:

* **≥ 3 percentage-point improvement** on objective accuracy for the targeted category
* **n ≥ 50 items** in that category, and **n ≥ 150** across the full objective suite
* **no regression greater than 1pp** in any other category
* variance requirement of §11.2 satisfied where sampling was used

Adapt thresholds when statistically appropriate, and say so in writing when you do.

NEVER approve a change because the output "looks better."

Record benchmark results before and after every change.

---

# 14. DATASET RULES

Do not treat synthetic LLM-generated answers as unquestioned ground truth.

Use: manually reviewed examples · deterministic linguistic rules · trusted educational material where legally usable · carefully validated examples.

Mark synthetic examples clearly with a `synthetic: true` flag; they may be used for coverage but never as the sole ground truth for an accepted change.

Respect all existing project rules on source attribution and copyright. In particular: **never name the source book or publisher anywhere** in code, data, comments or output.

Maintain train / validation / held-out test separation from day one, even before any fine-tuning question arises. Never evaluate on data used to tune prompts.

---

# 15. WHERE THE BENCHMARK LIVES

The benchmark is a **script**, not a Vitest test. It is slow and network-bound and must never run inside `npm test`.

Follow the repo's existing script-family convention (`content:*`, `graph:*`):

```
npm run bench:generate    # calls models, writes response cache
npm run bench:score       # scores from cache, no network
npm run bench:report      # renders comparison table + cost
```

Results are committed as JSON so that before/after comparisons survive across sessions. Vitest keeps its current role: unit tests, schema validation, regression tests (§27).

---

# 16. PROMPT ENGINEERING

## Prompts are NOT centralized today — this is a trap

Prompt text currently lives in at least four places, split across the client/server boundary:

| Location | Path |
| --- | --- |
| Main client prompt module (~483 LOC) | `src/lib/ai/prompts.ts` |
| Conversation prompts | `backend/src/routes/conversations.ts` |
| Character personas (server copy) | `backend/src/data/characters.ts` |
| Writing feedback, inline | `src/components/learn/ChapterDetailPage.tsx` |

Note the consequence: **the BYOK (Gemini, client) and credit (DeepSeek, server) paths draw on different prompt sources.** Version or A/B one and you silently improve only half your users.

Rules:

1. Audit all four locations before changing any prompt.
2. Every prompt change states which paths it covers. A change that covers only one path must say so and justify it.
3. Do not create a fifth prompt home. Consolidate incrementally, or introduce a shared module both paths import.
4. Introduce prompt versioning only where it provides actual value — at minimum for anything the benchmark A/B tests.

Every important prompt should define: task · target CEFR · learner context · learning objective · vocabulary constraints · grammar constraints · output schema · pedagogical rules · German-language requirements.

Prompts must not leak the correct answer into generated exercises.

---

# 17. GERMAN-ONLY RULE

Respect the existing German-only rules for B1+ learning experiences.

Before changing any AI explanation, read `docs/german-only-plan.md` §0/§0a.

Summary of what is at stake: all quizzes and all B1–C2 grammar explanations are taught **in German only** (A1/A2 grammar stays English — an explicit exception), with explanation prose calibrated to **target − 1** while example sentences stay at the topic's real level.

The system must not accidentally start giving English explanations where the product requires German. Do not invent a new language policy.

---

# 18. WRITING FEEDBACK

## What exists today

Writing feedback already ships, but as a **free-text string** rendered in `src/components/learn/ChapterDetailPage.tsx`. It bills as feature `writingFeedback` (5 credits) and routes to `deepseek-v4-pro` at temperature 0.3.

**The gap is structure, not existence.** Do not build a parallel writing feature.

## The distinction that matters most

The system must separate:

### GRAMMATICALLY WRONG

"Ich habe gegangen." → "Ich bin gegangen."

### LESS NATURAL

Grammatically valid, but a German speaker would phrase it differently.

### ALTERNATIVE STYLE

A valid alternative that must NOT be marked as an error.

The system must not punish valid German because the model prefers another phrasing. Track this as its own benchmark category — false-positive rate on valid German is a headline metric, not a footnote.

Structured feedback should contain: corrected version · errors · explanations · strengths · vocabulary feedback · coherence feedback · CEFR estimate · recommended practice.

Run `npm run graph -- impact ChapterDetailPage.tsx` before changing the response shape. Do not break the existing UI/API contract without a migration path.

---

# 19. GRAMMAR CORRECTION

For each detected issue, where possible: original · correction · category · explanation · severity · **confidence**.

Add an explicit mechanism for uncertainty — a `confidence` score and/or an `uncertain` flag — so the system can say:

> "I am not sufficiently confident that this is an error."

Do not force the model to invent an explanation. A suppressed low-confidence correction is better than a confident wrong one, and the benchmark should reward that.

---

# 20. CEFR

Never blindly trust an LLM's CEFR estimate. Treat it as an estimate.

Where practical, combine: vocabulary complexity · grammar complexity · sentence structure · model assessment · benchmark evaluation.

Do not claim official CEFR certification.

---

# 21. PERSONAL LEARNER MODEL AND ERROR MEMORY

## What exists today

`srsItem` already tracks per-item learning signal: `mistakeCount`, `correctCount`, `lapseCount`, `leech`, `stability`, `difficulty`, and a `reviewHistory` JSON array of `{reviewedAt, rating, quality, intervalAfter, stabilityAfter}`. `grammarProgress`, `studySession` and `userStreak` hold the rest.

## The actual gap

There is **no aggregation from per-item mistakes up to grammar-topic mastery**. `reviewHistory` records that a card was failed; nothing records that the learner keeps failing *Dativ after prepositions* across many different cards.

That aggregation is the work. Build it on the existing tables — **do not create a second learner database.**

Requirements:

* Map individual errors to grammar topics (e.g. "mit mein Freund" → Dativ after `mit`).
* Aggregate frequency and recency per topic.
* Apply **decay**: a recent repeated mistake matters more than an isolated one from months ago. Old mistakes must not permanently dominate recommendations.
* Any new table is an **additive migration**. Never reset or rewrite existing progress, streaks, schedules or vocabulary.
* The model must be able to answer: *"What should this learner practice next?"*

Store only what learning functionality requires. Do not send unnecessary learner data to third-party models.

---

# 22. LOCAL MODEL EXPERIMENTS — HARDWARE GATE FIRST

Before §6 or §25 assumes a local model is available, **verify the hardware**: GPU model, VRAM, system RAM.

If the development machine cannot run a useful quantized model within §7's budget, then:

* mark local models **NOT TESTABLE UNDER CURRENT CONSTRAINTS**
* record why
* and treat §26 (fine-tuning constraints) as dormant rather than pending

Do not leave a fine-tuning track alive that can never fire.

If a local model IS runnable, record: hardware · model · quantization · latency · memory usage · quality · benchmark results.

Do not assume a local model is automatically cheaper. Include engineering and maintenance cost qualitatively.

---

# 23. SPEAKING

## What exists today

Stage 1 is largely built. Do not rebuild it.

* Voice conversation: `src/components/sprechen/*` (briefing, character select, scenario select, voice screen, transcript), `src/hooks/useConversation.ts`
* Server: `backend/src/routes/conversations.ts`, routes `/api/conversations/{start,turn,end,generate-scenario}`, tables `conversation_session` / `conversation_turn`
* Billing: `conversationStart` charges 15 credits flat; turns are pre-paid at 0; routing sends turns to `deepseek-v4-flash`
* Word-level pronunciation: `src/components/PronunciationPractice.tsx`, `src/lib/speech/recognition.ts`, Web Speech API + speechSynthesis

## Stage 2 — the real next step

Analyze: pauses · hesitation · repetitions · filler words · speaking speed · incomplete sentences.

## Stage 3 — pronunciation

Phoneme-level pronunciation scoring requires forced alignment, which the Web Speech API does not provide. Given the web-only architecture and §7's budget, treat real phoneme-level scoring as **OUT OF SCOPE** unless a solution exists without unreasonable infrastructure cost.

Do not claim transcript analysis is pronunciation analysis. Keep GRAMMAR / FLUENCY / VOCABULARY / PRONUNCIATION clearly separated in both the data model and the UI.

---

# 24. PERSONALIZED CONTENT

Stories, exercises, flashcards and conversations should use learner context from §21.

Example — learner at B1, weak on Dativ and subordinate clauses, recent vocabulary *Bewerbung* / *Arbeitsplatz*: the generated story and exercises should naturally reinforce those concepts.

Do not force awkward grammar into content merely to satisfy a checklist. Pedagogical quality comes first, and the subjective benchmark (§10) is what decides whether it was achieved.

One source lesson should be reusable across multiple learning modes.

---

# 25. FLASHCARDS

Respect the existing product decision:

## Cross-deck repetition is INTENTIONAL.

DO NOT flag, measure, or report cross-deck repetition. Each deck frames a word in its own context with its own example sentence, so re-encountering it is re-exposure, which is what spaced repetition wants.

Only detect duplication where it is genuinely undesirable: **the same card twice within one deck**, which is a bug.

Build on the existing vocabulary/deck/SRS architecture. Do not create a second flashcard system.

Prefer contextual · cloze · grammar · collocation · example-sentence · error-based cards over bare translations. Evaluate generated cards for: correctness · naturalness · CEFR level · usefulness · ambiguity · whether the answer is unnecessarily obvious.

---

# 26. GAMES

Preserve the existing game architecture.

Do not replace working deterministic game content with LLM-generated content unless there is a measured benefit.

Recent work has already addressed CEFR difficulty, answer leakage, game reachability, chapter-specific content, vocabulary sourcing, and scoring — with a full audit of every game at every level. Read that test suite before touching games, and extend it rather than duplicating it.

Preserve the `#0E2547` navy accent on all games-surface components. It is a deliberate exception to the coral token system, not a migration target.

---

# 27. COST OBSERVABILITY

`ai_usage_log` already tracks: `provider` · `feature` · `model` · `creditsDeducted` · `success` · `errorCode` · `durationMs` · `createdAt`.

Inspect it before changing anything. **Do NOT rewrite the table.**

Missing and worth an **additive migration**: input tokens · output tokens · estimated cost · cache status.

Track these only where the provider actually exposes them. If a provider does not return reliable token counts, record that honestly rather than estimating silently — and if you estimate, label the column as an estimate.

Identify unnecessary LLM calls and prefer local/static data, cached results, database queries and deterministic algorithms. Optimize high-volume paths first. Do not sacrifice educational quality to save trivial API cost.

---

# 28. CACHING

`backend/src/lib/cache.ts` already provides `cacheGet` / `cacheSet` / `cacheDel` with `CacheKeys` and `CacheTTL`, backed by Redis, degrading to no-op when Redis is down. `backend/src/lib/queue.ts` provides BullMQ.

Use them. Do not add another cache or queue system.

For any cacheable generated content, define explicitly: **cache key · TTL · invalidation strategy.**

Generic content (grammar explanations, common examples, non-personalized stories) can often be cached. Personalized responses require learner-scoped cache keys.

**Never return one learner's personalized result to another learner.** Any cache key covering personalized output must include the user id, and that must be covered by a test.

---

# 29. MODEL ROUTING

`model-router.ts` already routes 10 features across `deepseek-v4-flash` and `deepseek-v4-pro`, with per-feature temperature, maxTokens and reasoningEffort. Improve it; do not replace it.

Use benchmark results to decide which model is best for: cheap classification · grammar correction · writing feedback · story generation · exercise generation · conversation.

Note that `reasoningEffort` is currently `'none'` everywhere, on the documented finding that benchmarks scored identically while using 2–3× fewer tokens. Re-test that claim with the real framework before changing it.

Do not automatically route everything to the strongest model. Every routing change cites a benchmark result.

---

# 30. AI FAILURE HANDLING

LLMs WILL fail. Design graceful fallbacks.

If AI output fails schema validation, times out, contains invalid JSON, is empty, contradicts known deterministic data, or produces suspicious content, then:

1. validate
2. retry only when appropriate
3. fall back
4. refund credits where existing billing rules require it
5. log the failure
6. never show broken output

Reuse the existing gateway/fallback/credit logic — `ai-gateway.ts` already refunds on DeepSeek failure, and that path must not regress.

Never expose API keys to the browser. Validate all model output before rendering.

---

# 31. TESTING

Every AI bug discovered should become a regression test when practical.

Test: malformed German · correct German that looks unusual · mixed German/English · empty input · very long input · multiple errors · ambiguous phrasing · **valid alternative phrasing** · CEFR mismatch · answer leakage · duplicate exercise options · invalid structured output · provider failure · timeout · fallback · credit refund · personalized cache isolation.

Do not break existing tests. Run `npm run test:run` before every commit.

---

# 32. UX PRINCIPLES

The learner should experience a tutor, not a model-testing interface.

Do not expose model names, token counts, raw technical errors or provider details unless genuinely useful to the user.

The ideal feedback flow:

1. What did I do wrong?
2. Why?
3. What is the correct version?
4. Show me another example.
5. Let me practice immediately.

Avoid giant grammar essays by default; allow deeper explanation on demand. Premium adult tone, never condescending.

Follow the existing design system: coral token palette, German gender colors (der `#7B8CFF` · die `#FF7A8A` · das `#6BE2B5`), and the `#0E2547` games exception. No hearts, lives or energy. No cartoon mascot.

---

# 33. EXISTING PROJECT RULES ARE HIGH PRIORITY

Read CLAUDE.md and obey it. In particular:

* preserve the PRESERVE LIST
* migrations are additive only unless explicitly approved
* use the existing graph tooling
* obey naming rules — one name per concept, German nav labels
* respect the coral token system and the `#0E2547` games exception
* respect phase gates; do not implement every future phase automatically

## Precedence

If this prompt conflicts with CLAUDE.md or a newer repository decision: **follow the current repository rule.**

**Exception:** the two documented factual drifts in §3. There, the *code* is authoritative over both this prompt and CLAUDE.md — report the drift and ask before editing CLAUDE.md.

Do not silently override project rules, and do not silently rewrite the rules to match your changes.

---

# 34. ROADMAP AND PHASE GATES

Do NOT create a new parallel roadmap.

Use the repository's existing Phase 0–7 roadmap in CLAUDE.md, after reconciling the stale phase pointer per §3.

Before moving into a new phase: complete current work · run tests · run the benchmark · review results · report what changed · wait for sign-off where CLAUDE.md requires it.

---

# 35. IMPLEMENTATION STRATEGY

Work incrementally. For each change:

1. inspect relevant architecture (`npm run graph -- file <name>`)
2. inspect blast radius (`npm run graph -- impact <name>`)
3. make the smallest appropriate change
4. run tests
5. run the relevant benchmark
6. compare before/after against §13 thresholds
7. inspect the UI if applicable
8. document the result
9. commit only coherent changes

Do not perform a giant rewrite. One vertical slice fully working before the next.

Commit messages state what changed and what was preserved:

```
feat(ai): add objective German grammar benchmark
feat(ai): aggregate SRS mistakes into grammar-topic mastery
fix(ai): structured writing feedback keeps free-text contract
test(ai): regression suite for valid-alternative false positives
```

Never commit secrets, API keys, or private learner data.

---

# 36. WORK ORDER WITHIN THE CURRENT PHASE

This is an ordering of work **inside** the existing Phase 0–7 roadmap. It is not a new roadmap and does not override §34.

1. Repository / AI architecture audit (§4)
2. Evaluation framework skeleton with response caching (§8, §12, §15)
3. Objective grammar benchmark (§9)
4. Benchmark the current Gemini + DeepSeek routing as it ships today — establish the baseline
5. Subjective writing/content evaluation with an independent judge (§10)
6. Prompt consolidation and optimization across all four prompt homes (§16)
7. Structured writing feedback + the WRONG / LESS NATURAL / ALTERNATIVE distinction (§18, §19)
8. Learner error memory: per-item → grammar-topic aggregation with decay (§21)
9. Token and cost observability, additive migration on `ai_usage_log` (§27)
10. Model comparison and routing revisions driven by benchmark results (§29)
11. Speaking Stage 2 — fluency signals (§23)
12. Fine-tuning decision (§37)

Fine-tuning comes LAST, not first.

Do not start step N+1 before step N is complete, tested, and reported.

---

# 37. FINE-TUNING — DECISION FRAMEWORK

We are NOT currently committing to fine-tuning.

Sequence: benchmark Gemini vs DeepSeek vs any available local model → improve prompts → collect high-quality reviewed examples → *only then* ask:

> Does fine-tuning solve a problem that prompting and model routing cannot?

Possible legitimate reasons: lower cost · better consistency · specialized German learner-error handling · structured-output reliability · privacy · local/offline deployment · a specific benchmark category.

Do NOT fine-tune because it sounds technically impressive.

## If it becomes justified

Start with LoRA / QLoRA / PEFT. No full-model training without a compelling reason.

Maintain train / validation / held-out test separation. Never evaluate on training data.

Compare BASE MODEL vs FINE-TUNED MODEL on the SAME held-out benchmark, at the same temperature and k.

If fine-tuning fails to produce a meaningful improvement: **REJECT IT.** That is a valid engineering result and should be reported as a success of the process.

Note the §7 and §22 constraints: without suitable local hardware, this entire section is dormant, and the honest answer to §38 is NOT YET.

---

# 38. REPORTING

At the end of each meaningful phase, report:

What already existed · What was changed · Why · Tests · Benchmark results · Cost impact · UX impact · Regressions · Remaining issues · Next recommended step.

For model comparisons:

| Model | Task | Objective Accuracy | n | Temp / k | Subjective Score | Judge | Latency | Cost | Recommendation |
| --- | --- | ---: | ---: | ---: | ---: | --- | ---: | ---: | --- |

Do not fabricate missing measurements. Use `N/A` or `NOT TESTABLE`.

Every benchmark report also states its own run cost per §12.4.

## The fine-tuning question

At the appropriate point, answer explicitly, choosing exactly one:

**YES** — benchmark evidence demonstrates meaningful benefit.
**NO** — existing models + prompting + routing already deliver the required quality and cost.
**NOT YET** — insufficient data or evaluation evidence.

Explain using measured evidence.

---

# 39. SUCCESS CRITERIA

The project succeeds if:

* German corrections become more reliable
* **valid German is not incorrectly marked as wrong** — measured, not asserted
* explanations are pedagogically useful and in the correct language per §17
* CEFR handling improves
* generated exercises do not leak answers
* personalization uses actual learner weaknesses, aggregated with decay
* unnecessary LLM calls decrease
* AI cost becomes measurable, split BYOK vs platform
* model selection becomes evidence-based
* speaking feedback becomes useful
* existing functionality remains stable and nothing on the PRESERVE LIST regresses
* the system is architecturally ready for future model experimentation
* fine-tuning is pursued only if justified

---

# 40. MOST IMPORTANT PRINCIPLE

Do not confuse:

"building an LLM"

with

"building an excellent AI-powered German-learning system."

The application is the product. The LLM is one component.

Gemini may remain the best model. DeepSeek may be better for some tasks. A local model may eventually be better for others. A fine-tuned model may eventually be useful. Or none of those may be necessary.

We will decide using evidence.

---

# START HERE

1. Read CLAUDE.md.
2. Run `npm run graph`, then `npm run graph -- feature ai`, `feature srs`, `feature sprechen`.
3. Inspect the AI gateway, providers, model router, usage log, and cache.
4. Inspect the German-learning architecture: SRS, vocabulary, decks, chapters, grammar, games.
5. Inspect existing tests and the roadmap.
6. Verify the §1 table and the §3 drift list against the code.
7. Produce the current-state audit (§4).
8. Identify the smallest highest-value improvement.
9. **DO NOT implement broad changes until the audit is complete and reviewed.**

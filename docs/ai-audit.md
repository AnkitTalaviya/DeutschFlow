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
| 2 | `pronunciationFeedback` sends a Web Speech *text transcript* and asks for "notes on fluency and delivery". The transcript is normalised text: timing, hesitation and phonemes are already gone | **open — needs a product decision** |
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

After: 62 files, 1392 tests, all passing.

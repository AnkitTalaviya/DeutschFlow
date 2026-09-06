# The German AI benchmark

Nothing in this repo could previously tell you whether a prompt or model change helped.
This is the instrument that can. It is a **script family**, not a test suite — slow,
network-bound, and never run by `npm test`.

```bash
npm run bench:build      # regenerates the dataset from the app's curated vocabulary
npm run bench:generate   # calls models, writes the response cache — the only command that spends
npm run bench:score      # scores from the cache. No network, ever.
npm run bench:report     # renders the table, the cost, and the acceptance verdict
```

## The one rule that keeps it affordable

**Call online once; score offline forever.** A sweep is (items × models × k) calls and
gets re-run every time a prompt is tuned, which a ~$12/month ceiling cannot survive if
each run pays again.

So every raw response is written to `bench/cache/<model>/<requestHash>.k<n>.json`, keyed
by a hash of the *whole* request — model, system message, prompt, temperature, max
tokens, reasoning effort — plus the sample index. Consequences worth knowing:

- Fixing a scorer, correcting a dataset bug, adding a category or changing a threshold
  costs **zero** calls. Re-run `bench:score`.
- Re-running `bench:generate` after adding ten items pays for ten items.
- A prompt A/B cannot collide in the cache, so v1 and v2 are genuinely compared.
- Cache files are **committed**. When a provider retires a model, the cached responses
  are the only thing that keeps the historical comparison reproducible.

## Spending is opt-in

`bench:generate` is a **dry run by default**. It reads the cache, tells you exactly how
many calls a real run would make, warns you which models bill the platform key, and
exits without touching the network. Add `--online` to actually spend.

Prefer the BYOK path for benchmark traffic — set `GEMINI_API_KEY` and run
`gemini-2.5-flash` before spending on `DEEPSEEK_API_KEY`. Benchmark runs must never be
billed to the credit pool learners buy from.

## Running it

```bash
# See what a run would cost, without running it
npm run bench:generate -- --dataset grammar --split test --models deepseek-v4-flash,gemini-2.5-flash

# Actually run it
npm run bench:generate -- --dataset grammar --split test --models gemini-2.5-flash --online

# Score and report
npm run bench:score  -- --dataset grammar --split test --models gemini-2.5-flash --label baseline
npm run bench:report -- --run grammar-test-baseline
npm run bench:report -- --misses      # wrong answers, for dataset-bug hunting
```

### Two traps this harness now handles for you

**Reasoning eats the output budget.** Both DeepSeek and Gemini 2.5 Flash reason by
default and bill it against the output limit. Left alone, a small `--maxTokens` is spent
thinking and the model returns nothing — 70 of 108 Gemini calls once came back
`truncated at maxOutputTokens` and scored as 70 wrong answers, reporting 35.2% for a
model that actually scores 99.1%. `reasoningEffort: 'none'` now maps to DeepSeek's
`reasoning_effort` **and** Gemini's `thinkingConfig.thinkingBudget: 0`, and it travels in
the request hash so the condition is recorded with the result.

**Rate limits are not wrong answers.** A 429 or a timeout retries with backoff, and if it
still fails it is deliberately **not cached** — freezing an outage into the dataset would
score it as a wrong answer forever. A 400 is not retried: that means the harness sent
something wrong, and hiding it would mask a bug. Use `--delay <ms>` to pace a free tier.

**A run with more than 10% provider errors is marked invalid and reports no accuracy at
all** — not a number with a footnote, because a figure printed next to its disclaimer
gets quoted without it. `--compare` refuses to diff against an invalid run.

**Objective work runs at `--temperature 0`.** Where a task is inherently generative,
raise `--k` to 5 or more so the report shows mean ± sd instead of pretending one sample
is a measurement. Every result records its temperature, k and seed; a number without
them is not reportable.

## Deciding whether a change is accepted

```bash
npm run bench:report -- --compare grammar-test-baseline grammar-test-after
```

It prints ACCEPT only when every criterion holds, and names the ones that did not:

- at least **+3pp** on the targeted category
- **n ≥ 50** in that category and **n ≥ 150** across the suite
- **no other category down more than 1pp**
- where sampling was used, **sd must not exceed the improvement claimed** — a gain
  inside the noise is the sampler, not the model

It refuses outright to compare two runs whose temperature or k differ. Vary one thing at
a time, or the delta means nothing.

Nothing is ever accepted because the output looked better.

## The dataset is the instrument

`bench/datasets/grammar.v2.json` — **232 items**, of which 149 are in the held-out test
split.

| category | n | acceptance-capable |
|---|---:|---|
| `gender` | 66 | yes |
| `declension-akkusativ` | 50 | yes |
| `declension-dativ` | 50 | yes |
| `plural` | 50 | yes |
| `akkusativ`, `dativ`, `perfekt-auxiliary`, `verb-form` | 4 each | **no — n < 50** |

The four small categories are hand-authored seeds for sentence-level case, auxiliary
choice and verb position. They describe behaviour but cannot accept or reject a change
until they are grown.

### Where the ground truth comes from

Hand-typing 200 German nouns would put a typo in the instrument that every later
measurement inherits. So the bulk is **derived from the 4,281 curated nouns the app
already ships to learners** (`content/db/deutschflow.db`) — human-authored teaching
content, not model output, so nothing is `synthetic`. Every item carries `source`:
`content-db` or `authored`.

`npm run bench:build` regenerates it deterministically: sampling is ordered by a hash of
the word, never by chance, so a rebuild is byte-identical and cached responses stay
valid.

Two invariants the generator will not break:

- **Splits are never reassigned.** An item in `test` stays in `test`. Reshuffling leaks
  held-out data into whatever was tuned against it. Hand-authored splits carry over
  verbatim; generated ones take a split from a hash of their own id.
- **Gender is balanced** (22 / 22 / 22). The source vocabulary is 46% feminine — sampled
  straight, a model that always answered "die" would score 46% and read as partial
  competence.

Nineteen genuinely dual-gender nouns are excluded **by name**, each confirmed present in
the database first: der Leiter (leader) / die Leiter (ladder), das Gehalt (salary) / der
Gehalt (content), der See (lake) / die See (sea), and so on. Asking for "the" article of
any of them would mark correct German wrong.

## The correction suite — the metric that actually decides things

`bench/datasets/correction.v1.json` — **180 items, 90 matched pairs**, 108 in the
held-out split.

The project's success criteria say *"valid German is not incorrectly marked as wrong —
measured, not asserted."* This measures it.

**Every sentence appears twice**: once exactly as the app ships it to learners, and once
with a single provably-wrong article injected. Both halves share a split, so the two
rates are read off the same sentences.

| category | what it measures |
|---|---|
| `correction-valid` | **1 − accuracy is the FALSE-POSITIVE RATE.** A tutor that "corrects" correct German teaches an error and destroys trust. This is the headline. |
| `correction-error-gender` | Detection rate on a blatant error. The control: a model that flags everything scores 100% here and 0% above. |

`bench:report` prints both as a headline block, plus a warning if a model flags
everything — perfect detection with zero specificity is not a working corrector.

The valid half carries no authoring risk: those sentences are already shipped as correct
examples. The corrupted half only uses substitutions with **no valid reading**:

```
"Der <masculine>" → "Die <masculine>"     die never agrees with a masculine singular
"Das <neuter>"    → "Der <neuter>"        der never agrees with a neuter singular
```

Both are gated on the noun having a plural form *different* from its singular — without
that, "Die Lehrer" is a fine plural and "Der Messer" a fine genitive plural, and the
"error" item would be correct German.

Nouns with two genders are excluded by the **compound-aware** check in
`lib/german.ts`, not just the bare-headword set: the generator's first output offered
`"Das Gehalt" → "Der Gehalt"` as an error, and *der Gehalt* (content) is a real word.

Answers are requested as JSON in the shape `conversations.ts` already parses, so this
doubles as a **structured-output reliability** test — a response that is not valid JSON
scores wrong and is reported as `invalid JSON`.

### Three rules

- **`acceptableAlternatives` is not optional politeness.** A valid German answer marked
  wrong is a **dataset bug**, and fixing it outranks any model change. That is what
  `--misses` is for: read it before concluding a model is bad.
- **Model-generated items carry `synthetic: true`** and may pad coverage but may never
  be the sole ground truth behind an accepted change. This set has none.
- **train / validation / test stay separate.** Never tune against `test`.

### It validates itself in `npm test`

`scripts/bench/__tests__/scoring.test.ts` asserts that the dataset scores its own
answers as correct, keeps its splits separate and disjoint, covers every category in the
held-out split, explains every alternative it accepts, traces every item to a source,
keeps the genders balanced, excludes the ambiguous nouns — and **re-derives every
declension answer from the case tables independently of the generator**, so a bug in the
generator's tables cannot quietly become ground truth.

## What is not here yet

- The **subjective tier** — LLM-as-judge with a written, versioned rubric, a
  human-verified calibration set, and reported judge agreement. When it lands, the judge
  must come from a different model family than the system under test: Gemini judges
  DeepSeek, DeepSeek judges Gemini, and any unavoidable same-family judgement gets run
  both ways with the gap reported.
- **Confirmed pricing.** `PRICING_CONFIRMED_ON` in `scripts/bench/lib/models.ts` is null,
  so USD reports as UNKNOWN. Call and token counts are measured and always shown. Fill
  the prices in from each provider's page, note the date, and the USD columns start
  working. An invented price is worse than an absent one.
- **Local models.** NOT TESTABLE UNDER CURRENT CONSTRAINTS — integrated graphics, no
  CUDA. See `docs/ai-audit.md` §5.

## Layout

```
bench/datasets/     ground truth, versioned, committed
bench/cache/        raw responses, committed — this is what makes re-scoring free
bench/results/      scored runs, committed, so before/after survives across sessions
scripts/bench/      build-dataset.ts · generate.ts · score.ts · report.ts · lib/
```

A full three-model baseline over the held-out split is **447 calls** (149 items × 3).
Check it yourself before spending — the dry run prints exactly that number.

`score.ts` does not import `lib/providers.ts`. Its offline guarantee is structural
rather than a promise: there is no code path from scoring to a provider.

# The German AI benchmark

Nothing in this repo could previously tell you whether a prompt or model change helped.
This is the instrument that can. It is a **script family**, not a test suite — slow,
network-bound, and never run by `npm test`.

```bash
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

`bench/datasets/grammar.v1.json` is hand-authored and person-checked. It is validated on
load — duplicate ids, unknown scorers, empty prompts and an expected answer repeated in
its own alternatives all throw — and `scripts/bench/__tests__/scoring.test.ts` asserts in
`npm test` that it scores its own answers as correct, keeps its splits separate, covers
every category in the held-out split, and explains every alternative it accepts.

Three rules:

- **`acceptableAlternatives` is not optional politeness.** A valid German answer marked
  wrong is a **dataset bug**, and fixing it outranks any model change. That is what
  `--misses` is for: read it before concluding a model is bad.
- **Model-generated items carry `synthetic: true`** and may pad coverage but may never
  be the sole ground truth behind an accepted change. The seed set has none.
- **train / validation / test stay separate** from day one. Never tune against `test`.

### Current size — read this before quoting a number

The seed set is **22 items**, far below the 50-per-category and 150-suite minimums. It
exists to prove the harness end to end. It can describe behaviour; it **cannot accept or
reject anything yet**, and `bench:report` says so on every run. Growing it is the next
slice.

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
scripts/bench/      generate.ts · score.ts · report.ts · lib/
```

`score.ts` does not import `lib/providers.ts`. Its offline guarantee is structural
rather than a promise: there is no code path from scoring to a provider.

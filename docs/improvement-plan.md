# Improvement Plan — outstanding work & UX upgrades

Living backlog. Ordered by **user impact ÷ effort**, not by area. Work top to bottom,
one item per commit, tick the box, keep the notes.

**Ground rules** (same as `CLAUDE.md`): additive over destructive · preserve working
features and user data · one slice per commit · verify (`tsc` + tests + build) before
committing · stop and ask before anything that costs money or deletes data.

> ### 💰 Budget constraint — hard rule
> Ankit is on a **student allowance of 13 credits**. Production spend today is
> **$12/month** (Heroku Postgres essential-0 $5 + web Basic dyno $7) and **must not
> grow**. **Do not propose or provision any paid resource** — no Redis, no worker dyno,
> no addon, no dyno upsize. Every remaining item in this plan is code-only and costs
> **$0**. Deploys, config vars, and the release dyno are free.

Status key: `[ ]` todo · `[x]` done · `[~]` needs a decision from Ankit · `[$]` costs money

---

## 1. Quick wins (cheap, visible)

- [x] **1.1 Stale UI copy in the grammar library.** `tapToLoad` ("Tap to load") and
  `loadOneLessonAtATime` ("Load one lesson at a time") describe the old lazy-loading
  model. Since the loader fix (`2c2e954`) every level loads reliably, so the copy is
  now wrong/confusing. Retire or reword (en + de).

- [x] **1.2 `Refresh` / `Cached · no credits used` hardcoded in English.**
  `GrammarTopicPage.tsx` — plus the `Back` / `Reading settings` aria-labels, which
  left screen-reader users on English regardless of app language. All now `t()`.

- [x] **1.3 Landing screen.** Investigated the memory note "needs df- migration
  (obsidian contrast bug)" — **that note was stale**: Landing already uses `df-`
  variables, and obsidian gets the `.dark` class (`isDark = dark || obsidian` in
  `preferences.ts`), so the logo inversion and button contrast are fine. The *real*
  problems were different:
  - **Landing was English-only** — `landing.tagline/getStarted/entering/signInHint`
    existed in en+de but were never used (App.tsx didn't even import i18n). A German
    user's first screen was English.
  - **`text-[#C9A24E]`** — the retired **gold** from the old Navy/Gold palette, which
    `CLAUDE.md` says migrates to coral. Now `text-df-coral`.
  - `text-[#FF7A8A]` hardcoded → `text-df-rose` (same value, now a token).

---

## 2. Design-system migration — the big UX win

**22 components use the tokens; 83 are still legacy slate/indigo.** This is *why the app
feels inconsistent* ("the grammar section is too boring" was exactly this). The fix is
not a rewrite — it's the same treatment `LearningPath.tsx` got in `292d703`: swap raw
Tailwind colours for `colors/fonts/radius` tokens, Fraunces headings, coral accents,
hover states. Behaviour untouched.

Ordered by how often a learner sees the screen:

- [x] **2.1 `OnboardingFlow.tsx`** (626 ln) — every new user's first real interaction.
  Done. All 5 steps migrated: indigo accents → **coral**, success/error → **mint/rose**
  tokens, step headings → **Fraunces** (`font-display`), hardcoded `#FF7A8A` tints →
  `bg-df-rose/10`. Zero legacy colour classes and zero hardcoded hex remain in the file.
  The shell already used `df-` background/text variables — it was the *accents* that were
  off-system. Purely visual: no logic, copy, or step flow touched.
- [x] **2.2 `SRSStudy.tsx`** (1075 ln) — the daily core loop (flashcards). Done.
  81 legacy classes → tokens: slate surfaces/text/borders → `df-s*`/`df-tx*`/`df-line`,
  and the *semantic* colours kept their meaning (due/danger → `df-rose`, starred →
  `df-amber`, success → `df-mint`, primary → `df-coral`). Light/dark pairs collapse to
  one theme-aware token. Diff is cosmetic only.
  > **Gotcha for the remaining files:** a naive "collapse repeated classes" regex ate the
  > standalone `border` in `border border-rose-200` — Tailwind's `border` sets the *width*,
  > so the border silently disappears while `border-df-line` only sets colour. Always
  > assert the count of bare `border` is unchanged before/after.
- [ ] **2.3 `GrammarQuizScreen.tsx`** (542 ln) + `QuizRunner.tsx` — quiz chrome.
- [x] **2.4–2.8 Everything else — done.** All 75 remaining components migrated
  (Profile, DictionarySearch, AIStoryGenerator, PronunciationPractice, flashcard
  modals, settings, social, tips, billing, dashboard, learn, legal, update).
  **The whole app is now on the design tokens** — the only legacy class left in
  `src/` is a single `shadow-slate-900/10` in `NotificationBell`, a neutral drop
  shadow rather than a palette colour, deliberately kept.

  Done with an assertion-guarded script (`scratchpad/migrate_tokens.py`) that
  refuses to write a file unless three invariants hold — each a way this breaks
  with **no type or test failure**:
  1. the count of bare `border` (the WIDTH utility) is unchanged;
  2. no duplicated `df-` utilities — while correctly *not* flagging
     `bg-df-coral bg-df-coral/10`, which is a solid colour plus a 10% tint;
  3. no competing declarations (`bg-white … bg-df-s1`), whose winner depends on
     CSS output order rather than class order.

  Semantics preserved throughout: emerald→`df-mint` (success), rose→`df-rose`
  (error/due), amber→`df-amber` (attention), indigo→`df-coral` (primary),
  slate→surface/text/line tokens.

> Do **not** touch the games surfaces (`GamesHub`, `WordDuel`, `WordScramble`,
> `SpellingBee`, challenge modals, game icons in `NotificationsPanel`) — `#0E2547` is a
> deliberate, documented exception in `CLAUDE.md`.

---

## 3. Performance — first load

- [x] **3.1 `staticDecks` chunk 3.5 MB → 2.5 MB (771 → 529 kB gzip, −31%).** Split the
  A–Z letter decks (1.6 MB of source, 2,744 cards) into their own on-demand chunk. They
  only serve the alphabetical-browsing feature, yet every learner opening *any* flashcard
  paid for them. Their shape is uniform and verified (26 decks, themes
  `German Words: A..Z`, all A2, no per-card level overrides), so the theme **names** are
  known statically — the dropdown still lists them instantly without fetching a single
  card. The deck is fetched only when a letter theme is actually studied (or an A2
  level-wide sweep needs it).
  The public API became async; `flashcardRepository` is the only consumer and was already
  async, so nothing else changed. Content DB still validates card-for-card.
- [x] **3.1b Topic-wise decks split per deck — 2.5 MB → 1.19 MB (529 → 255 kB gzip).**
  40 decks / 4,120 cards, each now its own chunk, fetched only when that theme is
  studied. Combined with 3.1 the flashcard payload is **3.5 MB → 1.19 MB (771 → 255 kB
  gzip, −67%)**.
  Unlike the letters, these needed a **generated manifest**
  (`scripts/content/build-deck-manifest.ts` → `topicwise/manifest.generated.ts`): the
  theme→level index can't come from a deck's declared `level`, because 20 of the 40 decks
  carry per-card overrides and the 8 chapter decks span all six levels. The manifest holds
  theme + levels + count + a literal dynamic import per deck, so theme/level queries are
  answered from metadata with no card data downloaded.
  A stale manifest would fail *silently* (themes vanish from the dropdown, or a deck never
  loads), so `topicwiseManifest.test.ts` re-derives it from the JSON on disk and fails if
  it drifts. Content DB still validates all 8,181 cards card-for-card.
- [x] **3.2 Entry chunk 1,106 kB → 827 kB (−279 kB, −25%).** The Gemini SDK
  (`@google/genai`) was statically reachable from the entry: `App.tsx` →
  `AIProviderProvider` (wraps the whole app) → `clientFactory` → `geminiClient`. So
  **every** learner downloaded it before the first screen — despite it being used only by
  BYOK users, since everyone else goes through the server-side proxy client, which never
  touches it.
  Both call sites (`generateContent`, `validateGeminiApiKey`) were already inside `async`
  functions, so deferring to `await import('@google/genai')` needed **no API change** —
  the type-only import keeps typing free. It is now a separate 285 kB chunk, fetched on
  first AI use.
  Measured empirically both ways (stub-and-rebuild predicted −279 kB; the real change
  delivered exactly that), and the built entry contains only the two `loadGenAI()` call
  sites — zero SDK internals.
  - **Remaining:** entry is still 827 kB; `grammarTopics` 593 kB is next-largest but is
    already its own lazily-loaded chunk.

---

## 4. Infrastructure / correctness

- [x] **4.1 Redis stays unprovisioned — DECIDED 2026-07-16: won't do (budget).**
  No Redis addon, no worker dyno (`heroku addons` shows only Postgres). Adding them
  would cost **+$3/mo (Redis mini) +$7/mo (worker dyno) = $22/mo total**, against a
  **13-credit student allowance**. Current spend is **$12/mo** (Postgres essential-0
  $5 + web Basic dyno $7), which fits. **Do not re-propose this** unless the budget
  changes.
  **Actual impact: essentially none.** Traced every consumer (2026-07-16) — each has a
  deliberate, working fallback, so the app runs on the *designed* no-Redis path rather
  than in a degraded one:

  | Job | Without Redis / worker | Status |
  |---|---|---|
  | Notifications (follow, challenges) | direct DB insert — `social.ts:246` | ✅ works |
  | Conversation review (mistakes → SRS) | same processor run inline — `conversations.ts:477` | ✅ works |
  | Streak cleanup (daily 00:05 UTC) | doesn't run, but `effectiveStreak()` recomputes on read **and** auto-corrects the DB (`user.ts:46`) | ✅ self-heals |
  | Daily Tips | **does not use the queue at all** — `routes/tips.ts` only *saves* a client-generated tip | ✅ unaffected |

  What the $10/mo would actually buy: conversation review moves off the request (the one
  genuine cost — that request is slower today); shared rate-limit counters across dynos
  (meaningless at 1 dyno); some caching (marginal at this scale).

  > **Correction:** an earlier version of this file claimed "Daily Tips (BullMQ) jobs
  > cannot run — the feature is dormant." That was **false** — Daily Tips never touched
  > BullMQ. Verify before repeating impact claims.
- [ ] **4.2 `android/` has no `google-services.json`.** Native Google sign-in needs it.
  Web login is unaffected. Blocks the Android build.
- [~] **4.3 Social list privacy — NOT a leak; it's an unbuilt feature.** Investigated
  2026-07-16: **there are no privacy settings at all.** Nothing in the schema, and the
  frontend "enforcement" (`src/lib/social/privacy.ts`) is a permissive stub —
  `canViewFollowersList()` / `canViewFollowingList()` just `return Boolean(profile)`,
  i.e. always true. So the backend isn't bypassing anything; follower lists are simply
  public-to-authenticated-users by current design, like most social products.
  `CLAUDE.md` is accurate: add server-side enforcement **when** privacy settings are
  built. **This is a product decision (do we want private follow lists?), not a bug.**
  > Correction: this file previously called it a leak "only the frontend enforces".
  > False — the frontend enforces nothing.

---

## 5. Product decisions already settled but not yet built

- [x] **5.1 Leaderboard → friends-only.** Done. `GET /api/user/leaderboard` ranked the
  **global top 50 by XP**, so every learner was publicly ranked against strangers —
  contradicting the settled decision and the ❌ no-public-leaderboard principle. The UI
  already called it "Friends League", so the frontend was promising something the
  backend didn't honour. Now scoped to people the viewer follows (+ themselves; friends
  must still have `showOnLeaderboard`). Also fixed a leak this *would* have introduced:
  the cache key was global (`leaderboard:top50`), which would have served one user's
  friend list to another — now per-viewer. Added a solo hint for users following nobody.

- [ ] **5.2 Make the leaderboard opt-*in* (currently opt-out).** `showOnLeaderboard`
  defaults to `true`, so users are ranked (now only to friends) without ever choosing to
  be. Flipping the default is a schema migration; existing rows must keep their current
  value to stay backward-compatible, so new users default off. Lower urgency now that
  the ranking is friends-only rather than public.

---

## 6. Content depth

- [~] **6.1 C1/C2 vocabulary is recycled B2.** `d06c3aa` pointed all 32 C1/C2 chapters at
  the rich B2 topical decks (your call, and it beats empty). It's real curated vocab and
  pedagogically normal recycling — but it is **B2 vocabulary**, not new C1/C2 words.
  Authoring genuine C1/C2 decks (~960 cards) is the eventual upgrade.
- [ ] **6.2 Listening / Writing / Speaking.** Every chapter has real prompts, but
  *listening* just re-displays the chapter reading — there is no audio. This is the
  biggest honest content gap in the Learn Path.

---

## Done this session (for context)

| Commit | What |
|---|---|
| `2c2e954` | grammar browser loads bundled B2/C1/C2 offline (was backend-only) |
| `4388c28` | chapter readings resolve offline; Learn stories generate long |
| `4b3003d` | B2 chapters resolve flashcards (2/16 → 16/16) |
| `d06c3aa` | C1/C2 chapters resolve flashcards (0/32 → 32/32) |
| `0eaf4d4` | open navigation — no chapter locks, progress preserved |
| `292d703` | grammar browser redesigned on the token system |
| `55ef89e` | quiz/flashcards no longer truncate content |
| `98382f3` | back button always works (parent fallback) |
| `41d8988` + v162/v163 | new-user login: stale Google secret + consent dead-end |

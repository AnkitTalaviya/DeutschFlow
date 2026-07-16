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

- [ ] **2.1 `OnboardingFlow.tsx`** (626 ln) — every new user's first real interaction.
- [ ] **2.2 `SRSStudy.tsx`** (1075 ln) — the daily core loop (flashcards).
- [ ] **2.3 `GrammarQuizScreen.tsx`** (542 ln) + `QuizRunner.tsx` — quiz chrome.
- [ ] **2.4 `Profile.tsx`** (812 ln) — the "Du" tab.
- [ ] **2.5 `DictionarySearch.tsx`** (1303 ln) — persistent search surface.
- [ ] **2.6 `AIStoryGenerator.tsx`** (797 ln).
- [ ] **2.7 `PronunciationPractice.tsx`** (472 ln).
- [ ] **2.8 The long tail** (~75 files: flashcard modals, settings, social, legal).

> Do **not** touch the games surfaces (`GamesHub`, `WordDuel`, `WordScramble`,
> `SpellingBee`, challenge modals, game icons in `NotificationsPanel`) — `#0E2547` is a
> deliberate, documented exception in `CLAUDE.md`.

---

## 3. Performance — first load

- [ ] **3.1 `staticDecks` chunk is 3.5 MB (771 kB gzip).** Already lazy, but it loads as
  one blob the first time flashcards are opened. Split per level/deck so a learner
  downloads A1 vocabulary, not all 8k cards across every level.
- [ ] **3.2 Entry chunk 1.13 MB (324 kB gzip)** and `grammarTopics` 607 kB. Worth a pass
  once 3.1 lands; check what's dragged into the entry graph.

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
- [ ] **4.3 Social list privacy is not enforced server-side.** `GET /api/social/:userId/followers`
  and `/following` are auth-gated but ignore `canViewFollowersList` /
  `canViewFollowingList`; only the frontend enforces it, so the API leaks the lists to
  anyone authenticated. Tracked in `CLAUDE.md`. **Security-relevant — do this before
  any social growth.**

---

## 5. Product decisions already settled but not yet built

- [ ] **5.1 Leaderboard → friends-only + opt-in.** `GET /api/user/leaderboard` still
  returns "top users by XP" globally, which contradicts the settled decision (and the
  ❌ no-public-leaderboard product principle). The `showOnLeaderboard` opt-in flag
  already exists in the schema — wire it up and scope the query to people you follow.
  Keep the feature; remove only the global ranking.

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

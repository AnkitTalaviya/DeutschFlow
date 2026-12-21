# CLAUDE.md — Deutschflow

Project rules for any AI agent working in this repo. **Read this fully before touching code every session.** It encodes hard-won context, the preserve list, and decisions already made. Do not re-litigate settled decisions.

---

## Prime directive

This is an **existing, shipping German-learning app with real users and real data.** Evolve it toward the design system and feature set below **without breaking or deleting anything that already works.**

**Discover before you change. Preserve before you add.** If a change would delete, rename, or rewrite a working feature or user data, **stop and ask first.**

---

## Operating rules (every session)

1. **Match the existing stack.** Do not introduce a new framework, navigation lib, state library, or styling approach. The design mockups are *visual targets*, not architecture mandates.
2. **No destructive changes without explicit approval.** Prefer additive changes. Keep old behavior intact until a screen is fully migrated.
3. **Work in vertical slices** — one screen/feature fully working before the next. Never 40 half-built screens.
4. **One commit/PR per slice**, message stating what changed and what was preserved.
5. **Phase gates need sign-off.** Summarize at each phase boundary and **wait for approval** before the next phase. Never "do all phases."
6. **Backward-compatible data only.** Migrations are additive. Never reset a user's progress, streak, schedule, or vocabulary.
7. **Ask when unsure.** A clarifying question is cheaper than a wrong rewrite.

---

## Discover with Graphify, not by reading 540 files

The repo keeps a **generated graph of its own structure** — files, exports, import
edges, API routes, screens, DB tables, and a feature map. It rebuilds itself from
source whenever it is stale, so it never lies. Query it before you Grep or Read.

```bash
npm run graph                     # overview: areas, screens, API, features
npm run graph -- feature srs      # every file, route and screen behind a feature
npm run graph -- file <name>      # purpose, exports, imports, importers
npm run graph -- find <term>      # files, symbols, routes, columns, screens
npm run graph -- impact <name>    # blast radius + PRESERVE-LIST warnings
npm run graph -- routes|schema|views|hot|sql "SELECT ..."
```

**`impact` is how you honour the prime directive.** Run it before editing anything:
it tells you which screens, routes and 🔒 PRESERVE-LIST features a change reaches.

Written snapshot: `graph/MAP.md` · docs: `docs/graphify.md` · the one hand-maintained
input is `graph/features.json` (feature → globs, status, preserve flag) — keep it in
sync with the PRESERVE LIST below when you add a feature area.

Static learning content (`src/data/**`) and i18n are **not** structural — for those
use the content database (`npm run content:query`, `docs/content-database.md`).

---

## Stack (do not change without approval)

| Layer | Tech |
|---|---|
| Framework | **React 19** + Vite 6 (NOT React Native) |
| Target | **Responsive website only.** No Capacitor, no Android/iOS, no native shell. Browser APIs only — Web Speech, speechSynthesis, getUserMedia, localStorage. Installable as a PWA, which is still a website. |
| Language | TypeScript 5.8, strict |
| Styling | **Tailwind CSS 4** + `cn()` helper, `dark:` variants |
| Animation | framer-motion / motion |
| Icons | lucide-react |
| i18n | i18next (en.json + de.json) |
| State | **React Context + custom hooks** (no Redux/Zustand): AuthProvider, CreditsProvider, AIProviderProvider, VersionProvider |
| Navigation | **Custom stack in App.tsx** — `setView()` / `goBack()` / history (no React Router). Chrome is a left sidebar ≥1024px and a bottom tab bar below; exactly one is on screen at any width. **`src/lib/navigation/viewRegistry.ts` is the single source** for every view's section, path, parent, label and rail position — `routes.ts`, `Navigation.tsx` and `Sidebar.tsx` all derive from it, and adding an `AppView` is a compile error until it is declared there. |
| Backend | Express 4 + TS on Heroku (web + worker dynos) |
| DB | PostgreSQL + **Drizzle ORM** |
| Auth | **better-auth** — Google OAuth2, HTTP-only session cookies |
| Jobs | BullMQ + ioredis |
| Payments | **Stripe** (+ Razorpay modal) — do NOT change provider |
| AI | Two providers behind `backend/src/lib/ai-gateway.ts`: **DeepSeek** for credit-paid calls, **Google Gemini** (@google/genai) for a learner's own key. `model-router.ts` picks the model per feature. **LangChain** runs the Tutor agent and nothing else (`docs/tutor.md`). |
| Dictionary | PONS API (proxied) + OpenThesaurus + Kaikki |
| Tests | Vitest (mostly SRS algorithm coverage) |

---

## PRESERVE LIST — these must survive intact

**Data/schema (additive migrations only):** `user`, `profile` (XP/streak/dailyGoal/level/theme/uiLang/badges), `srsItem` (word/translation/article/gender/SM2+v2 fields/reviewHistory/tags/source/status), `studySession`, `credits`, `userStreak` (authoritative streak source), `grammarProgress`, `session` (better-auth), `userFollowing`, `notifications`.

**Features that must keep working:** Google OAuth2 auth flow · SRS review loop (`src/lib/srs/scheduler.ts` — upgrade only, never rewrite) · Dashboard stats (streak/XP/weekly chart/weak areas/daily plan) · Grammar browser + quiz (111KB static A1–C2 content — reuse entirely) · Learn Path (chapter unlock logic + content) · AI Story Generator (Gemini, credit-metered) · Dictionary (51KB component, PONS integration) · Phrasebook · Pronunciation Practice (Web Speech API + speechSynthesis) · Games (SpellingBee, WordDuel, WordScramble, multiplayer) · Social (follow, notifications, QR invite) · Billing (Stripe packs, credit ledger, usage meter) · Daily Tips (BullMQ async) · Starred Vocab · Credits/key-management/quota · Version gate · **All security middleware** (Helmet, rate limiters, XP anomaly detection, idempotency cache) · Analytics hooks (`useLearningSession`, backend session logging) · existing i18n keys.

---

## Settled decisions (do not re-ask)

**Navigation — 4 German tabs:** Heute · Lernen · Sprechen · Du.
- **Study/SRS** folds into **Lernen**.
- **Dictionary** = its own destination (**Wörterbuch**) plus the persistent search bar at the top of Lernen. The search bar finds *things in the app* (grammar, decks, quizzes); the Dictionary is the *word tool*.
- **Games** = **card on the Heute dashboard** (keep one tap from home — do NOT bury in overflow).
- **Sprechen** = new voice-conversation tab (Phase 4).
- **Profile → Du**.

**LangChain is for the Tutor only.** It was approved for that feature because the tutor needs an agent loop with tools. Every other AI feature makes a single model call and stays on `ai-gateway.ts`; do not move them over. Keep it lazily imported, because it adds roughly 90 MB to the server once loaded.

**Leaderboard:** Keep it, but **friends-only and opt-in.** Remove only the global/public ranking. Do not delete.

**SpellingBee hearts/lives:** Remove (no lives system per design).

**Naming — one name per concept.** A screen's `<h1>` is the *same German word* as its
sidebar/tab label; an explanation in the reader's UI language sits underneath as a
subtitle. Nav chrome is always German (it is part of the lesson). Never introduce a
second name for a destination — check `nav.view.*` in the locale files first.

**FSRS upgrade (Phase 5):** SM2 → FSRS v4.5 math must be **backward-compatible** — migrate existing stability/difficulty/reviewHistory, never reset schedules.

**German-only quizzes & grammar (B1+):** all quizzes and all B1–C2 grammar explanations are taught **in German only** (A1/A2 grammar stays English — explicit exception). The *explanation* prose is calibrated to **target − 1** (B1 explained in A2–B1, B2 in B1, C1 in B2, C2 in C1); example sentences stay at the topic's real level. Never name the source book/publisher anywhere. Full rubric + rules: `docs/german-only-plan.md` §0/§0a.

---

## Design system (source of truth: `deutschflow-tokens.json`)

**Fonts:** Display = **Fraunces** (serif, italics for emphasis) · Body/UI = **General Sans** · Data/badges = **JetBrains Mono** (already present).
Migration: Inter → General Sans; Cormorant Garamond → Fraunces.

**Color (dark-first):** bg `#0B0B0F` · surfaces s1 `#15151B` / s2 `#1C1C24` / s3 `#26262F` / s4 `#33333E` · text `#F4F4F7`/`#C8C8D0`/`#9999A3`/`#5C5C68` · **primary coral `#FF6B47`** (dim `#C95237`, glow `rgba(255,107,71,0.15)`) · mint `#6BE2B5` (success) · amber `#FFB23E` (attention) · indigo `#7B8CFF` (AI) · rose `#FF7A8A` (error).
Migration: Navy `#0E2547` / Gold `#C9A24E` → coral token system. **Exception: `#0E2547` is deliberately preserved on all games-surface components** (GamesHub, WordDuel, WordScramble, SpellingBee, ChallengeResultModal, PendingChallengeModal, GameToast, ChallengeFriendPicker) **and on game-notification icons in `NotificationsPanel`** — intentional game accent, not a migration target. Do not touch these.

**German gender colors (apply in UI — data already exists, UI doesn't use them yet):** der `#7B8CFF` · die `#FF7A8A` · das `#6BE2B5`.

**Shape/motion:** radius 14px cards/buttons, 18–20px hero, 28px sheet tops · micro 150–250ms / transitions 350–500ms / hero 800–1200ms · ease-out `cubic-bezier(0.16,1,0.3,1)` · dark uses borders, light uses soft shadows.

**Hard product principles:** ❌ no hearts/lives/energy · ❌ no cartoon mascot (AI face = abstract gradient orb) · ❌ no *public* leaderboard · ✅ one-tap cancel + pause-before-cancel · ✅ premium adult tone, never condescending.

---

## Feature roadmap & status (from Phase 0 gap analysis)

| Feature | Status | Note |
|---|---|---|
| Voice conversations (Lena/Max/Sophie) | ❌ build | Phase 4; reuse `src/lib/speech/recognition.ts` + speechSynthesis |
| AI memory engine (cross-session mistakes) | 🟡 extend | reviewHistory/mistakeCount exist; add pattern analysis + resurfacing |
| Capability framing ("you can now…") | ❌ build | replaces raw XP-only progress |
| German-first grammar (gender colors, case tables, separable verbs, Sie/du) | 🟡 extend | data exists; render gender colors + word-detail declension tables |
| Phoneme-level pronunciation (ch/ö/ü/r) | 🟡 extend | currently word-level pass/fail |
| AI tutor chat (**Tutor**, under Lernen) | ✅ built | LangChain agent over lessons, weak topics and saved words; server-graded exercises, tap-to-save flashcards. Read `docs/tutor.md` before changing it |
| Custom AI lessons (situation → lesson + role-play) | 🟡 extend | build on AI Story Generator |
| FSRS spaced repetition | 🟡 upgrade | SM2 + v2 fields → FSRS math, backward-compatible |
| Weekly mistake reports | ❌ build | backend aggregation job over reviewHistory |
| Regional variants DE/AT/CH | ❌ build | variant picker + content branching |
| Humane retention (pause-before-cancel) | 🟡 extend | add Stripe pause endpoint |
| Real-content discovery (German media, tap-to-save) | ❌ build | curated media + tap-any-word transcript |

---

## Phases (stop for sign-off at each boundary)

0. Discovery & mapping ✅ **DONE & APPROVED**
1. Design foundation — token module + primitives **alongside** existing styles, zero screen migration
2. Navigation + Home — 4-tab restructure (see settled decisions) + Heute screen
3. Lesson & exercise flow — re-skin + add missing exercise variants + gender colors/CEFR badges
4. Conversation system — briefing → voice (orb) → transcript w/ corrections; 3 characters
5. Memory, review & progress — FSRS upgrade, vocab library, capability map, mistake report, word-detail tables
6. Commerce — re-skin paywall, plan compare, checkout, trial-ending, pause-before-cancel (Stripe stays)
7. Polish & edges — empty/loading/error/offline states, notif center, settings, privacy, onboarding gaps, leaderboard→friends-only-opt-in, remove SpellingBee hearts

**Current phase: starting Phase 1.** Do not begin a phase until the previous is approved.

---

## Reference files (in repo, e.g. `df_design/`)

- `deutschflow-tokens.json` — canonical design tokens (load to generate theme)
- `deutschflow-design.jsx` / `-v2.jsx` / `-v3.jsx` — 78-screen visual gallery (visual target only; NOT architecture — this repo is a React+Tailwind website, not React Native)

---

## Known follow-ups (non-blocking — tracked here so they are not lost)

- **Social list privacy enforcement (backend):** `GET /api/social/:userId/followers` and `GET /api/social/:userId/following` are auth-gated but do not enforce `canViewFollowersList` / `canViewFollowingList` server-side. The frontend enforces this before rendering. Add server-side enforcement when implementing privacy settings (Phase 7 follow-up).
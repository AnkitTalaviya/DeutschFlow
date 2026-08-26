# Sprako AI

AI-powered German learning app. Spaced repetition, grammar (A1–C2), voice conversations, stories, dictionary, social learning, and Gemini AI — all in one mobile-first app.

**Live:** [sprako.app](https://sprako.app) · **Android:** Capacitor · **iOS:** Capacitor

---

## Features

| Feature | Description |
|---|---|
| **SRS Flashcards** | Spaced repetition (FSRS v4.5) with AI autofill, article/gender detection, review history |
| **Grammar Path** | A1–C2 lessons, quizzes, and optional Gemini deep-dives |
| **Voice Conversations** | AI characters (Lena, Max, Sophie) with real-time speech recognition and correction |
| **AI Story Generator** | Gemini-generated German stories — save words directly to flashcards |
| **Dictionary** | Definitions, synonyms, antonyms, conjugations via PONS + OpenThesaurus |
| **Phrasebook** | Scenario-based phrases with audio playback |
| **Pronunciation Practice** | Word-level pass/fail using device speech recognition |
| **Games** | SpellingBee, WordDuel, WordScramble — single and multiplayer |
| **Social** | Follow learners, see their grammar and daily progress, compete on leaderboard |
| **AI Credits** | Credit packs (Stripe) with automated refund system and abuse prevention |
| **Bring Your Own Key** | Add a Gemini API key — stored encrypted on-device, never sent to servers |

---

## Tech Stack

### Frontend
| Layer | Technology |
|---|---|
| Framework | React 19 + Vite 6 |
| Mobile | Capacitor 8 (Android / iOS) |
| Language | TypeScript 5.8 strict |
| Styling | Tailwind CSS 4 + `cn()` |
| Animation | Framer Motion / motion |
| Icons | lucide-react |
| i18n | i18next (English + German) |
| State | React Context — `AuthProvider`, `CreditsProvider`, `AIProviderProvider` |
| Navigation | Custom stack in `App.tsx` — `setView()` / `goBack()` |

### Backend
| Layer | Technology |
|---|---|
| Runtime | Node.js 24 + Express 4 (TypeScript) |
| Hosting | Heroku (web + worker dynos) |
| Database | PostgreSQL + Drizzle ORM |
| Auth | better-auth (Google OAuth 2.0) |
| Jobs | BullMQ + Redis (daily tips, async tasks) |
| Payments | Stripe (one-time credit packs) |
| AI | Google Gemini (`@google/genai`) — BYOK + server proxy |
| Dictionary | PONS API + OpenThesaurus + Kaikki |
| Security | Helmet, rate limiting, AES-256-GCM key encryption, XP anomaly detection |

---

## Local Development

### Prerequisites

- Node.js 20+
- PostgreSQL (local instance or remote)
- Redis (local instance or skip — rate limiting degrades gracefully)

### Setup

```bash
git clone https://github.com/AnkitTalaviya/DeutschFlow.git
cd deutschflow-ai

# Frontend
cp .env.example .env        # fill in VITE_BACKEND_URL=http://localhost:4000
npm install
npm run dev                  # → http://localhost:3000

# Backend (separate terminal)
cd backend
cp .env.example .env        # fill in DATABASE_URL, BETTER_AUTH_SECRET, GOOGLE_CLIENT_ID, etc.
npm install
npm run dev                  # → http://localhost:4000
```

### Environment Variables

**Frontend `.env`** — see `.env.example`

| Variable | Purpose |
|---|---|
| `VITE_BACKEND_URL` | Backend URL for local dev (`http://localhost:4000`) — empty in production |
| `VITE_PONS_API_KEY` | PONS dictionary API key |
| `VITE_OPENTHESAURUS_BASE_URL` | OpenThesaurus base URL |
| `VITE_TATOEBA_BASE_URL` | Tatoeba base URL |

**Backend `backend/.env`** — see `backend/.env.example`

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Session signing secret (32+ chars) |
| `BASE_URL` | Backend URL (`http://localhost:4000` locally, `https://sprako.app` in prod) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `DEEPSEEK_API_KEY` | Platform key for credit-metered AI. Gemini is BYOK-only, so the server holds no Gemini key |
| `ENCRYPTION_SECRET` | AES-256-GCM key for encrypting user API keys |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `REDIS_URL` | Redis connection string |
| `CORS_ORIGINS` | Comma-separated allowed origins |
| `ADMIN_EMAILS` | Comma-separated admin email addresses |

### Database

```bash
cd backend
npm run db:generate    # generate a new Drizzle migration from schema changes
npm run db:migrate     # apply pending migrations
npm run db:studio      # open Drizzle Studio (browser DB browser)
```

---

## Android Build

```bash
npm run android:sync      # build frontend + sync to Android (production)
npm run android:open      # sync + open in Android Studio
npm run android:apk       # build debug APK
npm run android:run       # build, install, and launch on connected device
```

Debug APK output: `android/app/build/outputs/apk/debug/app-debug.apk`

For a signed release AAB (Google Play):

```bash
npm run android:aab:prod
```

## iOS Build (macOS only)

```bash
npm run ios:sync      # build frontend + sync to iOS
npm run ios:open      # sync + open in Xcode
npm run ios:run       # build and launch on connected iPhone/iPad
npm run ios:list      # list available run targets
```

First time: open in Xcode, select your Apple Team under Signing & Capabilities, then run.

---

## Project Structure

```
sprako-ai/
├── src/                        # Frontend (React + Vite)
│   ├── components/
│   │   ├── legal/              # PrivacyPolicyPage, TermsOfServicePage
│   │   ├── billing/            # CreditsPage, CreditPackCard, RefundSection
│   │   ├── sprechen/           # Voice conversation UI
│   │   ├── games/              # SpellingBee, WordDuel, WordScramble
│   │   ├── social/             # Follow, QR scanner, notifications
│   │   ├── grammar/            # Grammar browser + quiz
│   │   ├── onboarding/         # OnboardingFlow
│   │   ├── ConsentGate.tsx     # ToS / Privacy Policy acceptance gate
│   │   ├── Dashboard.tsx
│   │   ├── Profile.tsx
│   │   └── SRSStudy.tsx
│   ├── hooks/
│   │   ├── useAuth.tsx         # AuthProvider, AppUser, acceptTos
│   │   ├── useCredits.ts
│   │   └── useAIProvider.tsx
│   ├── lib/
│   │   ├── ai/                 # Gemini client, key manager, validation
│   │   ├── billing/            # Credit types, pack definitions
│   │   ├── srs/                # FSRS scheduler
│   │   ├── social/             # Follow service, invite service
│   │   └── tos.ts              # CURRENT_TOS_VERSION
│   ├── locales/                # en.json, de.json
│   ├── App.tsx                 # Navigation stack, auth/consent/onboarding gates
│   └── types.ts
│
├── backend/                    # Express API (Node.js + TypeScript)
│   ├── src/
│   │   ├── routes/
│   │   │   ├── user.ts         # Profile, ToS acceptance, social lookup
│   │   │   ├── srs.ts          # Flashcard CRUD + review
│   │   │   ├── billing.ts      # Stripe checkout, webhook, refunds
│   │   │   ├── ai.ts           # Gemini proxy (credit-metered)
│   │   │   ├── social.ts       # Follow, unfollow, notifications
│   │   │   ├── grammar.ts      # Grammar progress + quiz attempts
│   │   │   └── conversations.ts
│   │   ├── middleware/
│   │   │   ├── auth.ts         # requireAuth (better-auth session)
│   │   │   └── requireTosAccepted.ts
│   │   ├── db/
│   │   │   ├── schema.ts       # Drizzle schema (27 tables)
│   │   │   └── migrate.ts      # Migration runner (Heroku release command)
│   │   ├── lib/
│   │   │   ├── crypto.ts       # AES-256-GCM key encryption
│   │   │   └── tos.ts          # CURRENT_TOS_VERSION (sync with frontend)
│   │   └── auth.ts             # better-auth config
│   ├── drizzle/                # Generated migration SQL files
│   └── migrations/             # Manual migration helpers
│
├── android/                    # Capacitor Android project
├── capacitor.config.ts
├── vite.config.ts
└── package.json
```

---

## Deployment

The app deploys to Heroku as a single dyno serving both the compiled React frontend (`dist/`) and the Express API.

```bash
git push heroku main
```

The Heroku release command (`node backend/dist/db/migrate.js`) runs Drizzle migrations automatically on every deploy.

**Heroku config vars** (set via `heroku config:set --app sprako-ai`):

```
BASE_URL=https://sprako.app
CORS_ORIGINS=https://sprako.app,https://www.sprako.app,capacitor://localhost,...
DATABASE_URL=<auto-set by Heroku Postgres addon>
REDIS_URL=<auto-set by Heroku Redis addon>
```

---

## Scripts

### Frontend

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server on port 3000 |
| `npm run build` | Production build → `dist/` |
| `npm run lint` | TypeScript check (`tsc --noEmit`) |
| `npm run android:sync` | Build + sync Capacitor Android |
| `npm run android:open` | Sync + open Android Studio |
| `npm run android:run` | Build, install, run on device |
| `npm run android:apk` | Debug APK |
| `npm run android:aab:prod` | Signed release AAB for Play Store |
| `npm run ios:sync` | Build + sync Capacitor iOS |
| `npm run ios:open` | Sync + open Xcode |
| `npm run ios:run` | Build and run on iPhone/iPad |

### Backend

| Command | Purpose |
|---|---|
| `npm run dev` | Backend dev server (tsx watch) |
| `npm run build` | Compile TypeScript → `dist/` |
| `npm run db:generate` | Generate Drizzle migration from schema diff |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio |

---

## Legal

- [Privacy Policy](docs/privacy-policy.md) — GDPR, India DPDP Act 2023, Google Play compliant
- [Terms of Service](docs/terms-of-service.md) — India Consumer Protection Act 2019, EU Consumer Rights Directive

Both are also accessible in-app: **Du tab → Legal**.

---

## License

Private — all rights reserved. © 2026 Ankit Talaviya.

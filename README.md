# DeutschFlow AI

Mobile-first German learning app built with React, TypeScript, Firebase, Capacitor, and a Bring Your Own AI provider model.

Users can:

- connect their own `Google Gemini`, `OpenAI`, or `Anthropic` API key
- choose a model for that provider
- or continue without AI and keep using the non-AI learning tools

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Bring Your Own AI](#bring-your-own-ai)
- [Supported Providers](#supported-providers)
- [Features](#features)
- [Project Structure](#project-structure)
- [Firebase and Data Model](#firebase-and-data-model)
- [SRS Algorithm](#srs-algorithm)
- [Authentication Flow](#authentication-flow)
- [Getting Started](#getting-started)
- [Android Build](#android-build)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Security Notes](#security-notes)

---

## Overview

DeutschFlow AI combines:

- spaced repetition flashcards based on SM-2
- optional AI-powered stories, grammar help, vocabulary generation, and dictionary fallback
- social learning with friends, streaks, and leaderboards
- native Android support through Capacitor
- real-time Firestore sync for profile and study progress

The app now runs in three honest product states:

1. User with a connected provider and valid API key: full AI experience
2. User who skips AI setup: non-AI features still work, AI features are gated
3. User with stale or missing local credentials on a new device: app still works, AI prompts ask them to reconnect locally

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 5.8 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion / Motion |
| Database | Firebase Firestore |
| Auth | Firebase Authentication + `@capacitor-firebase/authentication` |
| AI | Multi-provider BYO-AI layer |
| Gemini adapter | `@google/genai` |
| OpenAI adapter | direct `fetch` to Responses API |
| Anthropic adapter | direct `fetch` to Messages API |
| Charts | Recharts |
| Icons | Lucide React |
| Mobile | Capacitor 8 |
| Local AI secret storage | `localStorage` on web, `@capacitor/preferences` on native |

---

## Bring Your Own AI

DeutschFlow no longer ships with a shared app-wide API key for end-user AI features.

### Setup modes

- `Connect with API key`
- `Continue without AI`

The UI also includes a future-ready `Sign in with provider` path, but it is currently shown as unavailable with provider-specific explanation instead of a fake OAuth flow.

### What happens if the user skips AI

These still work:

- review-due flashcards
- manual flashcard creation
- profile and settings
- social features
- dashboard basics
- pronunciation practice
- saved Firestore study data
- public dictionary lookups when the third-party API has the word

These are gated:

- AI Story Generator
- story word enrichment before saving to SRS
- grammar explanation generation
- daily vocabulary generation
- AI dictionary enrichment / fallback lookup
- themed AI flashcard generation
- AI word suggestions
- future generative features routed through the provider layer

### UX behavior

- first sign-in shows an AI setup sheet after auth completes
- users choose a provider first, then a connection mode
- settings includes an `AI Provider` card with:
  - current provider
  - connection mode
  - selected model
  - validation state and last message
  - reconnect / change provider / change model / remove actions
- AI surfaces show a reusable provider gate instead of crashing

---

## Supported Providers

### 1. Google Gemini

- supported with API key
- model selection:
  - `gemini-2.5-flash`
  - `gemini-2.5-flash-lite`
  - `gemini-2.5-pro`

### 2. OpenAI

- supported with API key
- model selection:
  - `gpt-5.4-mini`
  - `gpt-5.4`
  - `gpt-5.4-nano`

### 3. Anthropic

- supported with API key
- model selection:
  - `claude-sonnet-4-6`
  - `claude-opus-4-7`
  - `claude-haiku-4-5`

### Provider account login honesty

As implemented in this repo today:

- Gemini direct provider sign-in: unavailable
- OpenAI direct provider sign-in: unavailable
- Anthropic direct provider sign-in: unavailable

Why:

- Gemini documents OAuth flows, but not a drop-in end-user “sign in to Gemini and spend from your account quota” browser flow for this app architecture
- OpenAI documents API-key authentication for inference access and warns against exposing keys client-side
- Anthropic documents API-key authentication and its TypeScript SDK as server-side oriented

So the product does not fake provider login. It explains the limitation and routes users to API-key connection instead.

---

## Features

### Flashcards (`SRSStudy`)

- review-due mode for cards whose `nextReview` has passed
- manual flashcard creation always available
- themed AI sessions available only with a connected provider
- swipe right for `Got It` and left for `Retry`
- speech synthesis pronunciation playback
- session completion updates XP, streak, and today’s learned words

### AI Story Generator (`AIStoryGenerator`)

- topic and length selection
- story generation through the connected provider
- English translation view
- vocabulary extraction
- grammar breakdown
- save stories to Firestore
- saved stories remain readable even if AI is disconnected later

### Dictionary and Daily Vocabulary (`DictionarySearch`)

- public dictionary lookup first
- AI enrichment only when a provider is connected
- AI-generated daily vocabulary cached per day in Firestore
- star and save discovered words into SRS
- graceful limited mode when only the public dictionary source is available

### Learning Path (`LearningPath`)

- A1 to C2 browsing with lock and progression visuals
- grammar topic explorer by level
- AI-generated explanations, examples, and common pitfalls only when AI is connected
- practice modules remain visible without AI

### Pronunciation Practice (`PronunciationPractice`)

- Web Speech Recognition + speech synthesis
- does not depend on provider connection

### Social (`Social`)

- XP leaderboard
- follow / unfollow flow
- mutual friends model
- optional daily vocabulary sharing

### Profile and Settings (`Profile`)

- Google avatar or Dicebear fallback
- CEFR level selector
- theme toggle
- daily-word sharing toggle
- AI Provider status card and setup actions

### Dashboard (`Dashboard`)

- greeting, streak, XP, and due-card summary
- vocabulary mastery chart
- daily focus word from local or Firestore cache
- story promo card that reflects AI connection state

---

## Project Structure

```text
deutschflow-ai/
├── android/
│   └── app/
├── src/
│   ├── components/
│   │   ├── AIProviderGate.tsx
│   │   ├── AIProviderSelector.tsx
│   │   ├── AIProviderSetup.tsx
│   │   ├── AIProviderStatusCard.tsx
│   │   ├── AIRestrictedNotice.tsx
│   │   ├── AIStoryGenerator.tsx
│   │   ├── Dashboard.tsx
│   │   ├── DictionarySearch.tsx
│   │   ├── LearningPath.tsx
│   │   ├── Navigation.tsx
│   │   ├── Profile.tsx
│   │   ├── PronunciationPractice.tsx
│   │   ├── Social.tsx
│   │   ├── SRSStudy.tsx
│   │   └── StarredVocab.tsx
│   ├── hooks/
│   │   ├── useAIClient.ts
│   │   ├── useAIProvider.tsx
│   │   └── useAuth.tsx
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── capabilities.ts
│   │   │   ├── clientFactory.ts
│   │   │   ├── errors.ts
│   │   │   ├── prompts.ts
│   │   │   ├── providers.ts
│   │   │   ├── storage.ts
│   │   │   ├── types.ts
│   │   │   └── validation.ts
│   │   ├── firebase.ts
│   │   └── utils.ts
│   ├── App.tsx
│   ├── constants.ts
│   ├── main.tsx
│   └── types.ts
├── capacitor.config.ts
├── firebase-applet-config.json
├── vite.config.ts
└── .env.example
```

---

## Firebase and Data Model

### Firestore collections

```text
/users/{uid}
├── email                         string
├── displayName                   string
├── photoURL                      string
├── level                         "A1" | "A2" | "B1" | "B2" | "C1" | "C2"
├── xp                            number
├── streak                        number
├── lastActive                    ISO datetime string
├── lastStudyDate                 "YYYY-MM-DD"
├── badges                        string[]
├── following                     string[]
├── followers                     string[]
├── todayWords                    { word: string, translation: string }[]
├── allowFriendsToSeeVocab        boolean
├── selectedAIProvider            "gemini" | "openai" | "anthropic" | null
├── selectedAIModel               string | null
├── aiConnectionMode              "api_key" | "provider_login" | "none"
├── hasAIConfigured               boolean
├── skippedAISetup                boolean
├── aiValidationState             "untested" | "success" | "warning" | "failed"
├── aiValidationMessage           string | null
└── aiLastValidatedAt             ISO datetime string | null

/users/{uid}/srs_items/{id}
/users/{uid}/study_sessions/{id}
/users/{uid}/saved_stories/{id}
/users/{uid}/daily_vocab/{dateKey}
```

Important:

- raw API keys are never stored in Firestore
- Firestore stores only non-sensitive AI metadata
- AI credentials are device-local, so users may need to reconnect on a new browser profile or device

---

## SRS Algorithm

DeutschFlow implements a variant of the SM-2 spaced repetition algorithm.

### Card rating scale

| User Action | Quality Score |
|---|---|
| Swipe right / `Got It` | 5 |
| Retry button | 2 |
| Swipe left / `Retry` | 1 |

### Interval and ease factor calculation

```text
On quality >= 3:
  repetition 0  -> interval = 1 day
  repetition 1  -> interval = 6 days
  repetition 2+ -> interval = floor(previous_interval * easeFactor)

  easeFactor = max(
    1.3,
    easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
  )

On quality < 3:
  interval = 1 day
  repetitionCount = 0
```

---

## Authentication Flow

### Web

1. User taps `Get Started`
2. `signInWithPopup(auth, googleProvider)` is attempted
3. If popup auth fails, the app falls back to redirect auth
4. `getRedirectResult(auth)` runs on mount
5. `onAuthStateChanged` attaches the Firestore profile listener

### Android

1. User taps `Get Started`
2. `FirebaseAuthentication.signInWithGoogle()` opens the native account picker
3. The returned `idToken` is exchanged with Firebase Auth
4. The same Firestore profile flow runs after auth

### First sign-in profile creation

```ts
{
  email,
  displayName,
  photoURL,
  level: 'A1',
  xp: 0,
  streak: 0,
  lastActive: new Date().toISOString(),
  lastStudyDate: '',
  badges: [],
  following: [],
  followers: [],
  todayWords: [],
  allowFriendsToSeeVocab: true,
  selectedAIProvider: null,
  selectedAIModel: null,
  aiConnectionMode: 'none',
  hasAIConfigured: false,
  skippedAISetup: false,
  aiValidationState: 'untested',
  aiValidationMessage: null,
  aiLastValidatedAt: null,
}
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase project with Firestore and Google Sign-In enabled
- optional Gemini, OpenAI, and/or Anthropic API keys for testing AI features

### 1. Clone and install

```bash
git clone https://github.com/yourname/deutschflow-ai.git
cd deutschflow-ai
npm install
```

### 2. Configure Firebase

Replace `firebase-applet-config.json` with your Firebase web app credentials:

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "appId": "YOUR_APP_ID",
  "apiKey": "YOUR_API_KEY",
  "authDomain": "YOUR_PROJECT.firebaseapp.com",
  "firestoreDatabaseId": "(default)",
  "storageBucket": "YOUR_PROJECT.firebasestorage.app",
  "messagingSenderId": "YOUR_SENDER_ID"
}
```

In Firebase Console:

- enable Google sign-in under Authentication
- add `localhost` and `127.0.0.1` to authorized domains
- create a Firestore database

### 3. Optional environment variables

```env
APP_URL=http://localhost:3000
```

There is no longer a build-time AI secret for normal product usage.

### 4. Start the dev server

```bash
npm run dev
```

### 5. Connect AI inside the app

After signing in:

1. open the AI setup sheet
2. choose `Gemini`, `OpenAI`, or `Anthropic`
3. choose `Use API key`
4. pick a model
5. paste your own key
6. save and validate

Or choose `Continue without AI`.

---

## Android Build

### Prerequisites

- Android Studio
- Android SDK / JDK 17+
- physical device with USB debugging enabled or an emulator

### One-time Firebase Android setup

1. add an Android app in Firebase Console
2. add SHA fingerprints
3. download `google-services.json`
4. place it at `android/app/google-services.json`

### Build and deploy

```bash
npm run android:sync
npm run android:open
```

### Debug APK output

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `APP_URL` | No | Optional deployment or local app URL for redirects and self-links |

End-user AI credentials are configured at runtime in the app UI, not at build time.

---

## Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Vite dev server on port 3000 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | TypeScript type-check with no emit |
| `npm run android:sync` | Build web assets and sync them into Android |
| `npm run android:open` | Build, sync, and open Android Studio |
| `npm run android:apk` | Build, sync, and compile the debug APK |

---

## Security Notes

- this is still a client-side app
- browser `localStorage` and Capacitor Preferences are practical persistence layers, not true secret vaults
- OpenAI explicitly documents that API keys are secrets and should not be exposed in client-side code
- Anthropic documents API-key authentication and a server-side oriented TypeScript SDK
- Gemini is the friendliest fit for client-side experimentation, but local-only storage still has real exposure risk
- for a scaled production rollout, move AI requests behind a secure backend or edge proxy and keep provider secrets off the client

---

## License

MIT

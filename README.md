# DeutschFlow AI

DeutschFlow AI is a mobile-first German learning app with spaced repetition, structured grammar, stories, dictionary tools, phrasebook practice, and social learning.

The app is Gemini-only for AI features. Static learning still works without any AI key.

## Product Screenshots

Screenshots use demo learning data so recruiters can quickly scan the product experience without needing a private account.

| Dashboard | Flashcards | Grammar Path |
|---|---|---|
| <img src="docs/screenshots/dashboard.png" alt="DeutschFlow AI dashboard with streaks, XP, weekly progress chart, and learning actions" width="230" /> | <img src="docs/screenshots/flashcards.png" alt="DeutschFlow AI flashcard review screen with examples and spaced repetition actions" width="230" /> | <img src="docs/screenshots/grammar.png" alt="DeutschFlow AI grammar learning path with CEFR levels and grammar lesson popup" width="230" /> |

| Story Reader | Gemini API Keys |
|---|---|
| <img src="docs/screenshots/story-reader.png" alt="DeutschFlow AI story reader with German text, translation, text size controls, and vocabulary extraction" width="230" /> | <img src="docs/screenshots/ai-provider.png" alt="DeutschFlow AI Google Gemini API key settings with local key storage and fallback controls" width="230" /> |

## Core Features

| Feature | What it does |
|---|---|
| Flashcards | Review vocabulary on a spaced-repetition schedule. |
| Stories | Generate German stories with Gemini and save useful words to flashcards. |
| Grammar Path | Learn A1-C2 grammar with lessons, examples, quizzes, and optional Gemini explanations. |
| Phrasebook | Practice real phrases by scenario, with audio playback and starring. |
| Dictionary | Look up definitions, synonyms, antonyms, examples, and conjugations from free sources. |
| Dashboard | Track streaks, XP, weak areas, study history, and daily focus. |
| Social | Follow learners, see followers/following, receive notifications, and compare progress. |

## Gemini-Only AI

DeutschFlow AI uses Google Gemini / Google GenAI only.

AI features require a Gemini API key:

- Story generation
- Grammar deep dives
- Daily vocabulary generation
- Dictionary enrichment when public data is incomplete
- Flashcard autofill
- Themed flashcard generation
- Word suggestions

If no Gemini key is configured, the app still works in free/static mode:

- Static flashcards work
- Static grammar works
- Phrasebook works
- Dictionary public sources work
- Manual flashcards work
- Social learning works

AI-gated screens show: `Add a Gemini API key to use AI features.`

## Multiple Gemini API Keys

The app supports multiple legitimate Gemini API keys on the same device.

In Profile -> Google Gemini API Keys, users can:

- Add a Gemini API key
- Save a key with a label such as `Main key` or `Backup key 1`
- Rename a saved key label
- See a masked key preview
- Validate one key
- Validate all keys
- Remove a key
- Pick a default key
- Enable or disable automatic fallback
- Choose the selected Gemini model

Supported key states:

- Untested
- Valid
- Invalid
- Rate limited
- Quota limited
- Failed

Responsible usage note:

> Use API keys that belong to you or that you are authorized to use. Respect Google AI Studio terms, quotas, and rate limits. Automatic fallback is designed for legitimate backup keys, not for bypassing usage policies.

## Gemini Key Fallback Logic

When an AI request is made:

1. DeutschFlow tries the last successful Gemini key first.
2. If there is no last successful key, it tries the default key.
3. It skips invalid keys.
4. It temporarily skips keys marked rate limited or quota limited until their cooldown expires.
5. If a request succeeds, that key becomes the last successful key.
6. If Gemini reports rate limit, quota exhaustion, or invalid credentials, the key status is updated locally.
7. If automatic fallback is enabled, the next available key is tried.
8. Attempts stop after the number of available saved keys.
9. If no key can serve the request, the app shows: `All saved Gemini API keys are currently unavailable or rate limited.`

There is no endless retry loop.

## Storage And Security

Raw Gemini API keys are never stored in Firestore.

Raw keys are stored only on the current device:

- Web: browser local storage
- Android/iOS: Capacitor Preferences

This is convenient local persistence, not a secure backend vault. A production-grade deployment should use a backend proxy or secure server-side key handling if users should not expose keys to client storage.

Firestore stores only non-sensitive metadata:

- `hasGeminiConfigured`
- `numberOfKeys`
- `defaultProvider: "gemini"`
- `selectedAIModel`
- `fallbackEnabled`
- `skippedAISetup`
- validation state and validation message

## Social Data Model

The social system supports existing array fields while also writing scalable relationship documents:

- `/users/{uid}` stores public profile fields plus `followersCount`, `followingCount`, and non-sensitive app metadata.
- `/users/{uid}/followers/{followerUid}` stores follower profile snapshots.
- `/users/{uid}/following/{targetUid}` stores following profile snapshots.
- `/users/{uid}/notifications/{notificationId}` stores follow and mutual-follow notifications.

Follow/unfollow uses a Firestore transaction to update both users, relationship documents, array compatibility fields, counts, and notifications together.

Security rules note: for an MVP, client-side transactions are acceptable. A production system should prefer Cloud Functions for trusted relationship writes and rules that prevent private profile fields from being exposed.

## Getting Started For Users

1. Open the app.
2. Sign in with Google.
3. Pick your German level.
4. Start with flashcards, grammar, phrasebook, or dictionary.
5. Add a Gemini API key from Profile when you want AI features.

## Getting Started For Developers

### Prerequisites

- Node.js 18+
- Firebase project with Firestore and Google Sign-In
- Optional Gemini API key from Google AI Studio for AI feature testing

### Installation

```bash
git clone https://github.com/yourname/deutschflow-ai.git
cd deutschflow-ai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Firebase Setup

Create `firebase-applet-config.json`:

```json
{
  "projectId": "YOUR_PROJECT_ID",
  "appId": "YOUR_APP_ID",
  "apiKey": "YOUR_FIREBASE_API_KEY",
  "authDomain": "YOUR_PROJECT.firebaseapp.com",
  "firestoreDatabaseId": "(default)",
  "storageBucket": "YOUR_PROJECT.firebasestorage.app",
  "messagingSenderId": "YOUR_SENDER_ID"
}
```

Then enable Google Sign-In in Firebase Authentication and create a Firestore database.

Do not put Gemini API keys in `.env`, Firebase config, source code, or git. Gemini keys are configured at runtime inside the app.

## Android Build

Prerequisites:

- Android Studio
- Android SDK / JDK 17+
- Physical device with USB debugging enabled, or an emulator

Build and sync:

```bash
npm run android:sync
npm run android:open
npm run android:run
```

Debug APK:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## iOS Build On Mac

Prerequisites:

- macOS with Xcode installed
- Xcode command line tools selected
- CocoaPods installed
- A connected iPhone/iPad that trusts the Mac
- Apple Developer signing configured in Xcode

Run directly on a connected iPhone/iPad:

```bash
npm run ios:run
```

Useful iOS commands:

```bash
npm run ios:list
npm run ios:open
npm run ios:sync
```

First-time signing setup usually needs Xcode once:

1. Run `npm run ios:open`.
2. Select `App` in Xcode.
3. Open `Signing & Capabilities`.
4. Select your Apple Team.
5. Connect and trust your iPhone.
6. Run `npm run ios:run`.

## Project Structure

```text
deutschflow-ai/
├── android/
├── src/
│   ├── components/
│   │   ├── AIProviderSetup.tsx
│   │   ├── AIProviderStatusCard.tsx
│   │   ├── flashcards/
│   │   ├── grammar/
│   │   ├── phrasebook/
│   │   └── social/
│   ├── hooks/
│   │   ├── useAIProvider.tsx
│   │   ├── useAuth.tsx
│   │   └── useSRSDeck.ts
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── geminiClient.ts
│   │   │   ├── geminiErrors.ts
│   │   │   ├── geminiKeyManager.ts
│   │   │   ├── geminiStorage.ts
│   │   │   ├── geminiValidation.ts
│   │   │   ├── prompts.ts
│   │   │   └── types.ts
│   │   ├── firebase.ts
│   │   └── social/
│   ├── data/
│   ├── App.tsx
│   └── main.tsx
├── firestore.rules
├── capacitor.config.ts
├── vite.config.ts
└── package.json
```

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Firebase Auth
- Firebase Firestore
- Google Gemini / Google GenAI
- Capacitor 8

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Production build |
| `npm run lint` | TypeScript check |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run android:sync` | Build web and sync Android |
| `npm run android:run` | Build, install, and launch on Android |
| `npm run android:apk` | Build debug APK |
| `npm run ios:sync` | Build web and sync iOS on macOS |
| `npm run ios:list` | List available iOS run targets |
| `npm run ios:open` | Build/sync and open the iOS project in Xcode |
| `npm run ios:run` | Build, install, and launch on connected iPhone/iPad |

## Manual Testing Checklist

AI setup:

- App works with no Gemini key.
- AI features show the Gemini key CTA.
- Add a valid Gemini key.
- Rename the key label.
- Validate one key.
- Validate all keys.
- Set a default key.
- Add a second legitimate key.
- Toggle automatic fallback.
- Remove a key.
- Confirm raw keys do not appear in Firestore user documents.

Fallback:

- Mark one key invalid and confirm it is skipped.
- Trigger or simulate a rate-limited key and confirm the next valid key is tried.
- Confirm the final unavailable message appears when no keys can serve the request.

Core app:

- Static flashcards work.
- Manual flashcards work.
- Static grammar lessons work.
- Phrasebook works.
- Dictionary public sources work.
- Story generation works after adding Gemini.

Social:

- Follow another user.
- Open followers/following.
- Confirm notifications appear in Profile.
- Confirm mutual friends can see learned-today words.

## Known Limitations

- Client-side key storage is not a secure vault.
- A backend proxy would be stronger for production key handling.
- Firestore social writes are MVP-friendly; Cloud Functions are better for strict production integrity.
- Gemini model availability may vary by Google account, region, and quota.

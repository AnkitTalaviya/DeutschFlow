# 🇩🇪 DeutschFlow AI

**Learn German smarter, with the AI tools you choose.**

DeutschFlow is a mobile-first app that makes learning German engaging through **spaced repetition flashcards**, **AI-powered stories**, and **social learning challenges**. The best part? You keep full control — bring your own AI provider (Google Gemini, OpenAI, or Anthropic) or learn without AI. Everything syncs in real-time across your devices.

---

## Quick Start

👉 **Just want to use the app?** 
- **Web:** Visit the app URL and sign in with Google
- **Android:** Download from Google Play (coming soon)
- AI is optional—you can learn without it!

👨‍💻 **Want to build/contribute?**
- Jump to [Getting Started for Developers](#getting-started-for-developers)

---

## Product Screenshots

Screenshots use demo learning data so recruiters can quickly scan the product experience without needing a private account.

| Dashboard | Flashcards | Grammar Path |
|---|---|---|
| <img src="docs/screenshots/dashboard.png" alt="DeutschFlow AI dashboard with streaks, XP, weekly progress chart, and learning actions" width="230" /> | <img src="docs/screenshots/flashcards.png" alt="DeutschFlow AI flashcard review screen with examples and spaced repetition actions" width="230" /> | <img src="docs/screenshots/grammar.png" alt="DeutschFlow AI grammar learning path with CEFR levels and grammar lesson popup" width="230" /> |

| Story Reader | AI Provider Setup |
|---|---|
| <img src="docs/screenshots/story-reader.png" alt="DeutschFlow AI story reader with German text, translation, text size controls, and vocabulary extraction" width="230" /> | <img src="docs/screenshots/ai-provider.png" alt="DeutschFlow AI provider setup showing bring-your-own-AI options" width="230" /> |

---

## What This App Does

Think of DeutschFlow as your personal German tutor in your pocket.

### 📚 Core Learning Tools

| Feature | What It Does |
|---------|-------------|
| **Flashcards** | Review vocabulary on a proven spaced-repetition schedule. Cards appear when you're most likely to forget them. |
| **Stories** | Read AI-generated German stories. Extract vocabulary directly into your flashcard deck. |
| **Grammar Path** | Learn structured grammar from A1 (beginner) to C2 (mastery). Topics unlock as you progress. |
| **Phrasebook** | Real German phrases you'll actually use. Organized by scenario (food, travel, greetings, etc.). |
| **Dictionary** | Look up any German word. Get definitions, examples, synonyms, and verb conjugations. |
| **Pronunciation** | Listen to native speakers. Practice speaking with speech recognition. |
| **Dashboard** | Your learning summary. See streaks, XP, progress charts, and what to study today. |

### 🎯 Social & Motivation

- **Leaderboards** — Compete with friends on XP and streaks
- **Friends** — Follow classmates, see followers/following lists, and get follow notifications
- **Streaks** — Keep a daily learning habit alive (🔥 growing streak = motivation!)
- **Vocabulary Sharing** — Share your daily word with friends (optional)

### Social Data Model

The social system supports existing array fields while also writing scalable relationship documents:

- `/users/{uid}` stores public profile fields plus `followersCount`, `followingCount`, and privacy settings.
- `/users/{uid}/followers/{followerUid}` stores follower profile snapshots.
- `/users/{uid}/following/{targetUid}` stores following profile snapshots.
- `/users/{uid}/notifications/{notificationId}` stores follow and mutual-follow notifications.

Follow/unfollow uses a Firestore transaction to update both users, relationship documents, array compatibility fields, counts, and notifications together.

**Security rules note:** for an MVP, client-side transactions are acceptable, but production rules should restrict users to writing their own following relationship, validating paired follower writes, and preventing private profile fields from being read. A Cloud Function is the stronger long-term option for fully trusted follow writes.

### 🌐 Works Everywhere

- **Web** — Study on laptop, desktop, or browser anywhere
- **Android** — Native app with offline sync
- **Cloud Sync** — Your progress saves automatically

---

## Your AI, Your Choice

**Here's the unique part:** You bring your own AI provider. No shared API key. Complete control.

### Three Setup Options

#### ✅ Connect Your Own AI (Recommended)
- Use Google Gemini, OpenAI (ChatGPT), or Anthropic (Claude)
- Paste your API key once—app stores it locally on your device only
- Get full features: AI story generation, grammar explanations, vocabulary suggestions

#### ⚖️ Learn Without AI
- All core features still work: flashcards, phrasebook, social, dictionary
- AI-powered features are gracefully hidden
- Great for traditional learners or if you prefer no AI

#### 🔄 Switch Anytime
- Reconnect on a new device? Just paste your key again
- Want to try a different AI? Switch providers in Settings
- Your study progress is always saved (separate from your API key)

### Why This Approach?

✅ **No limits** — Shared API key would limit concurrent users. Yours doesn't.  
✅ **Privacy** — Your credentials never leave your device. We never see them.  
✅ **Cost control** — You only pay for what you use (directly to your provider).  
✅ **Flexibility** — Try Gemini today, switch to Claude tomorrow if you want.  
✅ **Honesty** — We don't pretend to support OAuth if it doesn't work. We tell you what works.

---

## Supported AI Providers

Pick whichever you like. All three work great for language learning.

### 🔵 Google Gemini
**Best for:** Fast responses, great free tier, lowest latency

**Models:**
- `gemini-2.5-flash` (⚡ fastest, good for quick vocabulary)
- `gemini-2.5-flash-lite` (🪶 lightest, mobile-friendly)
- `gemini-2.5-pro` (🚀 most capable, best quality)

**Getting started:**
1. Go to [Google AI Studio](https://aistudio.google.com)
2. Click "Create API Key"
3. Paste it in DeutschFlow → Settings → AI Provider

**Cost:** Free tier is generous for learning use cases

---

### 🟣 OpenAI (ChatGPT)
**Best for:** Most reliable, most documented, ChatGPT quality

**Models:**
- `gpt-5.4-mini` (⚡ fastest, cheaper)
- `gpt-5.4` (⚖️ balanced price/quality)
- `gpt-5.4-nano` (🪶 lightest)

**Getting started:**
1. Sign up at [OpenAI Platform](https://platform.openai.com)
2. Create an API key
3. Add billing (if not already set up)
4. Paste in DeutschFlow

**Cost:** Pay-as-you-go; typical language learning usage: ~$1-5/month

---

### 🪶 Anthropic (Claude)
**Best for:** Thoughtful responses, strong reasoning, privacy-focused

**Models:**
- `claude-haiku-4-5` (⚡ fast, cheap)
- `claude-sonnet-4-6` (⚖️ balanced)
- `claude-opus-4-7` (🚀 most capable, best for explanations)

**Getting started:**
1. Go to [Anthropic Console](https://console.anthropic.com)
2. Create an API key
3. Set up billing
4. Paste in DeutschFlow

**Cost:** Competitive pricing; typical usage: ~$1-5/month

---

## In-Depth Features

### 📚 Flashcards & Spaced Repetition

The heart of DeutschFlow. Based on proven learning science (SM-2 algorithm).

**How it works:**
1. Create flashcards manually or from stories
2. Study cards "due for review" based on science-backed timing
3. Rate yourself: "Got it" (easy) or "Retry" (hard)
4. App auto-schedules next review. Mastered words? See them months apart.
5. Watch XP and streaks grow

**Timing intervals:**
- First review: 1 day later
- Second review: 6 days later
- After that: intervals expand based on how well you know the word
- The more you struggle, the sooner you review

### 📖 AI Story Generator

Read engaging stories, learn real German.

1. **Choose topic & length** — pick what interests you
2. **Get a story** — AI generates German text at your level
3. **See translation** — English side-by-side (optional)
4. **Extract vocab** — highlight words, save to flashcards instantly
5. **Learn grammar** — AI explains tenses, cases, sentence structure
6. **Save for later** — stories stay readable even if you disconnect AI

### 📝 Grammar Learning Path

Structured German grammar organized by proficiency level.

- **A1–C2 progression** — Start easy, get harder as you master topics
- **Lessons & quizzes** — Learn concepts, then test yourself
- **Track progress** — See which grammar topics you've completed
- **AI explanations** (optional) — Ask "why" and get personalized answers
- **Practice modules** — Work through real examples

### 🎯 Phrasebook

Real German phrases organized by situation.

- **Restaurant scenario** — "Ein Bier, bitte" with pronunciation
- **Travel scenario** — "Wo ist der Bahnhof?" and more
- **Social scenario** — "Schön dich kennenzulernen"
- **Hear pronunciations** — Native speaker audio playback
- **Star & save** — Add phrases to flashcards with one tap
- **Works offline** — No AI needed

### 🔍 Dictionary

Look up any German word instantly.

**You get:**
- Definitions from free open-source dictionaries
- Synonyms and antonyms (when available)
- Real example sentences from Tatoeba
- Verb conjugations (if it's a verb)
- Word frequency hints

**Data sources:**
- Wiktionary (community-edited definitions)
- OpenThesaurus (synonyms)
- Tatoeba (example sentences)
- german-verbs-api (conjugations)

**Caching:** Results are cached locally for speed. Future lookups are instant.

### 🔊 Pronunciation Practice

Use your microphone to practice speaking.

- **Hear German** — Native speaker audio
- **Practice speaking** — Say it yourself, app listens
- **Speech recognition** — Feedback on what you said
- **No AI required** — Uses your browser's built-in speech tech

### 👥 Social Features

Learn together, stay motivated.

- **Follow friends** — See their progress
- **Leaderboards** — Compare XP and daily streaks
- **Share daily vocab** — Post your new word to friends (optional)
- **Mutual friends model** — You both must follow each other to see all features

### 📊 Dashboard

Your German learning at a glance.

- **Greeting & streak** — "Hey! 🔥 7-day streak!"
- **Cards due today** — "3 cards ready to review"
- **Weekly chart** — How much you studied each day this week
- **Weak areas** — "You struggled with past tense—study that today?"
- **Daily focus word** — A new word to learn today
- **Story recommendation** — "Generate a new story?" (with AI) or "Browse phrasebook"

### 🏆 Profile & Settings

Make it yours.

- **Level selection** — Pick your German level (A1–C2)
- **Theme toggle** — Light or dark mode
- **AI Provider card** — Connect, switch, or disconnect AI anytime
- **Vocabulary sharing** — Choose if friends can see what you're learning
- **Avatar** — Google profile picture or random avatar

---

## Getting Started (For Users)

### 1. Sign Up
1. Open the app (web or Android)
2. Tap "Get Started"
3. Sign in with your Google account
4. Create a profile (pick your German level)

### 2. First Day
- **Option A:** Set up AI → go to Settings → AI Provider → choose a provider → paste your API key
- **Option B:** Skip AI → start with flashcards & phrasebook right away

### 3. Study
- Go to Dashboard or SRS Study
- Review cards due today
- See your progress grow

### 4. Explore
- Read stories (if AI connected)
- Browse grammar topics
- Build your phrasebook
- Make friends and compete on leaderboards

---

## Getting Started For Developers

### Prerequisites

- **Node.js** 18+
- **Firebase project** (Firestore + Google Sign-In)
- **API keys** (optional, for testing AI):
  - [Google Gemini](https://aistudio.google.com) — free
  - [OpenAI](https://platform.openai.com) — paid, free trial
  - [Anthropic](https://console.anthropic.com) — paid, free trial

### Installation

#### 1. Clone and Install

```bash
git clone https://github.com/yourname/deutschflow-ai.git
cd deutschflow-ai
npm install
```

#### 2. Set Up Firebase

**Get your credentials:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Add a web app
4. Copy the config

**Update `firebase-applet-config.json`:**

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

**Configure Firebase Console:**
- Go to Authentication → Sign-in method → Enable Google
- Go to Authentication → Settings → Add authorized domains: `localhost`, `127.0.0.1`
- Create a Firestore database (test mode is fine for development)

#### 3. Environment (Optional)

Create `.env` if you need custom settings:

```env
APP_URL=http://localhost:3000
VITE_PONS_API_KEY=your_key_here
```

**Don't put AI keys here!** They're configured at runtime in the app.

#### 4. Start Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

#### 5. Test AI (Optional)

1. Sign in
2. Go to Settings
3. AI Provider card
4. Paste your API key
5. Pick a model
6. Test!

---

## Android Build

### Prerequisites

- Android Studio
- Android SDK / JDK 17+
- Physical device (USB debugging enabled) or emulator

### Setup

1. **Add Android app to Firebase Console**
   - Download `google-services.json`
   - Place at `android/app/google-services.json`

2. **Get SHA fingerprints**
   ```bash
   # Windows PowerShell
   keytool -list -v -keystore %USERPROFILE%\.android\debug.keystore -alias androiddebugkey -storepass android -keypass android
   ```
   - Copy SHA fingerprints to Firebase Console

3. **Build & test**
   ```bash
   npm run android:sync    # Build web + sync to Android
   npm run android:open    # Open Android Studio
   npm run android:run     # Build, install, launch on device
   ```

Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## Project Structure

```
deutschflow-ai/
├── android/                    # Android native code
├── src/
│   ├── components/
│   │   ├── AI*.tsx            # AI-gated components
│   │   ├── Dashboard/         # Dashboard sections
│   │   ├── flashcards/        # Flashcard UI
│   │   ├── grammar/           # Grammar UI
│   │   ├── phrasebook/        # Phrasebook UI
│   │   └── ...
│   ├── hooks/
│   │   ├── useAIProvider      # AI logic
│   │   ├── useAuth            # Auth state
│   │   ├── useSRSDeck         # Spaced repetition
│   │   └── ...
│   ├── lib/
│   │   ├── ai/                # AI adapters
│   │   │   ├── providers.ts
│   │   │   ├── types.ts
│   │   │   └── storage.ts
│   │   ├── firebase.ts        # Firebase setup
│   │   └── utils.ts
│   ├── data/
│   │   ├── cefrLevels.ts      # A1-C2 data
│   │   ├── grammarTopics.ts   # Grammar structure
│   │   └── phrasebook.ts      # Phrases
│   ├── App.tsx
│   └── main.tsx
├── capacitor.config.ts
├── vite.config.ts
└── package.json
```

---

## Tech Stack

**Frontend:**
- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Framer Motion (animations)

**Backend:**
- Firebase Firestore (database)
- Firebase Auth (login)

**AI:**
- Google Gemini API
- OpenAI API
- Anthropic API

**Mobile:**
- Capacitor 8 (build native apps from web code)

---

## How It Works

### Spaced Repetition Algorithm

DeutschFlow uses SM-2, a proven algorithm that maximizes learning efficiency.

**The idea:** 
- Show cards at the perfect time to fight forgetting
- Easy cards? See them months apart.
- Hard cards? Review sooner.

**Rating scale:**
- Swipe right or tap "Got it" = quality 5 (easy)
- Tap "Retry" button = quality 2 (medium)
- Swipe left or tap "Retry" = quality 1 (hard)

**Intervals:**
- Repetition 1: 1 day
- Repetition 2: 6 days
- Repetition 3+: computed based on difficulty

### Authentication

**Web:**
1. Click "Get Started"
2. Google sign-in popup (or redirect if popup blocked)
3. You're logged in + Firestore profile loads

**Android:**
1. Click "Get Started"
2. Native Google account picker
3. Same as web from there

### Firebase Data Model

Your profile and progress live in Firestore:

```
/users/{uid}/
├── email, displayName, photoURL
├── level (A1-C2)
├── xp, streak
├── following, followers
├── selectedAIProvider, selectedAIModel
│
├── /srs_items/{id}         # Your flashcards
├── /study_sessions/{id}    # Study history
├── /saved_stories/{id}     # Stories you saved
├── /daily_vocab/{dateKey}  # Today's words
└── /grammar_progress/{id}  # Grammar completed
```

**Important:** API keys are stored **locally only**, never in Firestore.

---

## Scripts & Commands

| Command | Does This |
|---------|-----------|
| `npm run dev` | Start dev server (localhost:3000) |
| `npm run build` | Production build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Check TypeScript |
| `npm test` | Run tests (watch mode) |
| `npm run test:run` | Run tests once |
| `npm run android:sync` | Build web + sync to Android Studio |
| `npm run android:open` | Sync + open Android Studio |
| `npm run android:run` | Build, install, launch on device |
| `npm run android:apk` | Build debug APK |

---

## Free Data Sources

DeutschFlow uses **free, open-source data** for dictionaries. No AI required.

| Data | Source |
|------|--------|
| Definitions | Wiktionary + OpenThesaurus |
| Examples | Tatoeba (community) |
| Synonyms | OpenThesaurus + Wiktionary |
| Conjugations | german-verbs-api |

Each source fails independently—one outage doesn't crash others.

---

## Security & Privacy

### Your API Keys

✅ **Stored locally only** — browser localStorage or Capacitor Preferences  
✅ **Never sent to us** — we never see them  
❌ **Not in the code** — never commit API keys to git  
⚠️ **Real exposure risk** — client-side storage isn't a true vault  

**For production:** Consider a backend proxy to keep secrets off the client.

### Firestore

- ✅ Encrypted in transit
- ✅ You control security rules
- ✅ Only you can see your progress

### Recommendations

- Set up Firestore security rules in production
- Rotate API keys periodically
- Don't share API keys via email or chat
- Use separate keys for development vs. production

---

## Frequently Asked Questions

**Q: Is AI required?**  
A: No! All core features work without it. AI just unlocks story generation, grammar deep-dives, and vocabulary suggestions.

**Q: Can I use my own API key?**  
A: Yes! That's the whole point. Paste it in Settings → AI Provider.

**Q: How much does it cost?**  
A: Free to use the app. AI costs depend on your provider (~$1-5/month for typical learning usage).

**Q: Is my progress saved?**  
A: Yes, to Firebase Firestore. It syncs automatically.

**Q: Can I use it on Android?**  
A: Yes! Download the native app or use the web version.

**Q: What if I clear my browser data?**  
A: Your study progress stays in the cloud. Just reconnect your API key if you want AI again.

**Q: Can I switch AI providers?**  
A: Yes, anytime. Go to Settings → AI Provider → choose a new one.

---

## Contributing

We welcome contributions! Areas we need help:

- **Bug reports** — Found something broken? [Open an issue](https://github.com/yourname/deutschflow-ai/issues)
- **Features** — Have an idea? [Discuss in discussions](https://github.com/yourname/deutschflow-ai/discussions)
- **Translations** — Want to help translate? [Let us know](https://github.com/yourname/deutschflow-ai/discussions)
- **Code** — Pull requests welcome. Please open an issue first to discuss.

---

## License

MIT — Use, modify, and share freely!

---

## Questions or Feedback?

- 📧 Email: support@deutschflow.app
- 🐛 Bug report: [GitHub Issues](https://github.com/yourname/deutschflow-ai/issues)
- 💬 Suggestions: [GitHub Discussions](https://github.com/yourname/deutschflow-ai/discussions)
- 📚 Docs: [Full Documentation](https://docs.deutschflow.app)

---

**Happy learning! 🇩🇪📚**

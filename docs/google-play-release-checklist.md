# Google Play Release Checklist — DeutschFlow AI

**App:** DeutschFlow AI  
**Package:** `com.deutschflow.ai`  
**Last updated:** May 15, 2026

Mark each item ✅ before submitting to Play Store.

---

## Phase 1 — Pre-Build (Code Readiness)

### Version Numbers
- [ ] `versionName` in `android/app/build.gradle` matches the release (e.g. `"1.0.0"`)
- [ ] `versionCode` incremented by 1 from the previous release
- [ ] `version` in `package.json` matches `versionName`
- [ ] Force-update config in Appwrite updated: `androidLatestVersion` matches new version

### Security
- [ ] `android:allowBackup="false"` in `AndroidManifest.xml` ✅ (fixed)
- [ ] `network_security_config.xml` present and referenced in manifest ✅ (fixed)
- [ ] `minifyEnabled true` in release build type ✅ (fixed)
- [ ] No `.env` file committed — verify with: `git log --all --full-history -- .env`
- [ ] No `keystore.properties` committed — verify with `git status`
- [ ] Run `npm audit` — no high or critical vulnerabilities

### Permissions (review before each release)
- [ ] `INTERNET` — required ✅
- [ ] `CAMERA` — required for QR scanner ✅ — in-app rationale shown to user?
- [ ] `RECORD_AUDIO` — required for pronunciation ✅ — in-app rationale shown to user?
- [ ] No other permissions added since last release

### Build
- [ ] `npm run build:prod` completes without TypeScript errors
- [ ] `npm run android:sync:prod` syncs web assets to Android
- [ ] `npm run android:apk:prod` (or `android:aab:prod`) builds successfully
- [ ] APK/AAB installs and launches on a physical Android device
- [ ] All Capacitor plugins initialize correctly (no bridge errors in logcat)

---

## Phase 2 — Signing

- [ ] Release keystore (`upload-keystore.jks`) is available (not committed to git)
- [ ] `keystore.properties` (or CI environment variables) configured:
  ```
  storeFile=upload-keystore.jks
  storePassword=<your-password>
  keyAlias=deutschflow-upload
  keyPassword=<your-password>
  ```
- [ ] APK/AAB is signed (verify: `apksigner verify --verbose app-release.apk`)
- [ ] Signing key is backed up in a secure location (password manager / encrypted storage)

> ⚠️ If you lose the signing key, you cannot update the app on Play Store.
> Keep a backup in at least two separate secure locations.

---

## Phase 3 — Assets for Play Store Listing

### Required
- [ ] **App icon** — 512×512 px, PNG, ≤1 MB, no transparency
  - Path: `AppIcons/` → export at correct size
- [ ] **Feature graphic** — 1024×500 px, JPG or 24-bit PNG
- [ ] **Screenshots** — minimum 2, maximum 8 per device type
  - Phone screenshots: 16:9 or 9:16 ratio, minimum 320 dp
  - [ ] At least 2 phone screenshots
  - [ ] Screenshots show actual app content (not placeholder)
- [ ] **Short description** — max 80 characters
  - Example: *"AI-powered German learning with flashcards, grammar & conversation."*
- [ ] **Full description** — max 4000 characters
  - Include: key features, AI capabilities, subscription info, permissions explanation

### Adaptive Icon (Android)
- [ ] `mipmap-anydpi-v26/ic_launcher.xml` exists
- [ ] Foreground and background layers defined
- [ ] Icon displays correctly in Android launcher (round and square)

### Optional but Recommended
- [ ] Promo video (YouTube URL, 30 seconds max)
- [ ] Tablet screenshots (7-inch and 10-inch)

---

## Phase 4 — Play Store Console Setup

### App Information
- [ ] App name: **DeutschFlow AI**
- [ ] Category: **Education** → Language Learning
- [ ] Tags: German, Language Learning, AI, Flashcards, SRS
- [ ] Content rating completed (target audience: 13+)
- [ ] Contact email set: ankittalaviya110@gmail.com
- [ ] Privacy policy URL entered and accessible (not behind login)

### Data Safety Form
Follow `docs/google-play-data-safety.md` to fill out the form:
- [ ] Personal info (Name, Email, User IDs) — Collected, not shared
- [ ] Financial info (Purchase history) — Collected, not shared
- [ ] App activity — Collected, not shared
- [ ] Voice/Audio — Ephemeral, not stored, not shared
- [ ] All transit encryption: Yes
- [ ] Deletion method: in-app

### Pricing and Distribution
- [ ] Countries selected (start with: Germany, Austria, Switzerland, India, US, UK)
- [ ] App price: Free (with in-app purchases)
- [ ] In-app products configured:
  - [ ] Pro Monthly subscription (price matching Stripe)
  - [ ] Pro Annual subscription (price matching Stripe)
- [ ] Contains ads: No

---

## Phase 5 — Testing Tracks

### Internal Testing
- [ ] Upload AAB to **Internal Testing** track
- [ ] Add yourself as a tester
- [ ] Install via Play Store internal link (not sideloading)
- [ ] Verify all features work through Play Store distribution channel

### Closed Testing (Alpha)
- [ ] Upload to **Alpha** track after internal testing passes
- [ ] Add 5–10 trusted testers
- [ ] Test on multiple Android versions (minimum API 24, target API 35)
- [ ] Test on different screen sizes

### Open Testing (Beta) — Optional
- [ ] Promote to **Beta** if you want broader testing
- [ ] Monitor crash reports in Android Vitals

---

## Phase 6 — Pre-Launch QA Checklist

### Authentication
- [ ] Google Sign-In works end-to-end on Android
- [ ] OAuth callback returns to app correctly (Appwrite deep link)
- [ ] Logout clears session and returns to Landing screen
- [ ] Session persists across app restarts
- [ ] Force update screen blocks login if version is below minimum

### Core Learning Features
- [ ] Flashcard creation works (manual entry)
- [ ] Flashcard enrichment (AI) works with BYOK key
- [ ] SRS review session starts and completes
- [ ] SRS ratings (Again/Hard/Good/Easy) save correctly
- [ ] Grammar topics load and display
- [ ] Grammar quiz submits and scores correctly
- [ ] AI story generator produces a story
- [ ] Dictionary search returns results (AI fallback works when PONS not configured)
- [ ] Learning path loads chapters and activities

### AI Features
- [ ] BYOK: Adding a Gemini API key validates successfully
- [ ] BYOK: AI features activate after key entry
- [ ] BYOK: Invalid key shows appropriate error
- [ ] Pro: Checkout session opens Stripe correctly
- [ ] Pro: After payment, AI proxy activates
- [ ] Pro: Usage counter increments correctly (check Appwrite `ai_usage` collection)
- [ ] Pro: Exceeding 500 requests returns appropriate error

### Social Features
- [ ] Username claim works
- [ ] User search returns results
- [ ] Follow/unfollow updates counts correctly
- [ ] QR code scanner opens camera
- [ ] QR code scanner decodes correctly
- [ ] Notifications appear for follow events

### Offline Behavior
- [ ] App launches in airplane mode (uses cached data)
- [ ] SRS flashcards viewable offline
- [ ] Graceful error shown when AI features used offline
- [ ] Force update uses cached config offline

### Permissions
- [ ] Camera permission prompt is displayed before opening QR scanner
- [ ] Microphone permission prompt is displayed before pronunciation practice
- [ ] Denying camera permission shows graceful fallback
- [ ] Denying microphone permission shows graceful fallback
- [ ] Permissions can be revoked and re-requested

### Navigation & Android
- [ ] Hardware back button navigates correctly between screens
- [ ] Hardware back button on dashboard → confirm exit or exit
- [ ] App handles incoming deep links (Appwrite OAuth callback)
- [ ] App resumes correctly from background
- [ ] Status bar color correct (dark/light theme)
- [ ] Safe area insets respected on notched devices

### Payments
- [ ] Checkout session opens correctly
- [ ] Cancel payment returns to app
- [ ] Successful payment reflects in subscription status
- [ ] Manage subscription (portal) opens correctly
- [ ] Subscription cancellation works

### Account Deletion
- [ ] Delete Account button exists and is accessible
- [ ] Confirmation dialog shown before deletion
- [ ] Account deletion removes user from app
- [ ] Re-login after deletion creates a fresh account
- [ ] Old data is not restored

### Version / Force Update
- [ ] Force update screen appears when `androidMinimumVersion` > current version
- [ ] Back button disabled on force update screen
- [ ] "Update Now" opens Play Store
- [ ] Soft update modal appears when `androidLatestVersion` > current version
- [ ] Soft update modal can be dismissed

---

## Phase 7 — Production Release

### Rollout Strategy
Start with a **staged rollout** — do not go to 100% immediately:
- [ ] 10% rollout for first 48 hours — monitor for crashes
- [ ] 25% if no critical issues
- [ ] 50% after 3–5 days
- [ ] 100% after 1 week

### Android Vitals Monitoring
After release, monitor in Play Console → Android Vitals:
- [ ] Crash rate < 1% (industry standard)
- [ ] ANR rate < 0.25%
- [ ] No policy violations

### Post-Release
- [ ] Force-update config in Appwrite updated with new version
- [ ] Update `androidLatestVersion` to trigger soft update for old users
- [ ] Monitor Appwrite function logs for errors
- [ ] Check Stripe for any failed webhooks

---

## Phase 8 — Google Play Policy Compliance

### Content Policies
- [ ] App does not contain hate speech, adult content, or dangerous activities
- [ ] AI-generated content is clearly presented as AI-generated
- [ ] No deceptive metadata (app name, description, screenshots match actual app)
- [ ] No keyword stuffing in title or description

### Payments Policy
- [ ] In-app purchases go through Google Play Billing — **Note:** If the app uses
  Stripe for subscriptions without going through Play Billing, this may require
  Google Play exemption or migration to Play Billing.
  
  > ⚠️ **Action Required:** DeutschFlow AI uses Stripe for subscription payments.
  > Apps distributed on Google Play that offer digital goods must use Google Play
  > Billing. Review whether your subscription qualifies for an exemption:
  > - If the app also operates as a web service with the same subscription, you
  >   may link to your website for subscription management
  > - Consult Play Store billing policy before launch:
  >   https://support.google.com/googleplay/android-developer/answer/10281818

### Account Deletion Policy
- [ ] In-app account deletion is available ✅
- [ ] Delete Account is accessible without contacting support ✅
- [ ] Data deletion scope is disclosed ✅

### AI Content Policy
- [ ] App uses AI features that generate content
- [ ] AI-generated content does not violate Play policies
- [ ] App description discloses use of AI

---

## Quick Reference — Build Commands

```bash
# Full production build + Android sync
npm run android:sync:prod

# Build signed release APK (for testing)
npm run android:apk:prod

# Build signed release AAB (for Play Store)
npm run android:aab:prod

# TypeScript check (must pass before submitting)
npm run lint

# Dependency security audit
npm audit
```

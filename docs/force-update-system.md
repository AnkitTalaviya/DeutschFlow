# Force Update System — Complete Usage Guide

DeutschFlow AI has a remote-controlled version gating system. You change one
document in Appwrite and every running client responds within an hour — no
redeployment required.

---

## Table of Contents

1. [How It Works (3-minute overview)](#1-how-it-works)
2. [One-Time Appwrite Setup](#2-one-time-appwrite-setup)
3. [The Config Document — Every Field Explained](#3-the-config-document)
4. [The Three Update States](#4-the-three-update-states)
5. [Using the Admin Panel (In-App)](#5-using-the-admin-panel)
6. [Triggering a Force Update (Step-by-Step)](#6-triggering-a-force-update)
7. [Triggering a Soft Update (Step-by-Step)](#7-triggering-a-soft-update)
8. [Disabling All Update Prompts](#8-disabling-all-update-prompts)
9. [How the Android Back Button Is Protected](#9-android-back-button-protection)
10. [Cache Behaviour & When Clients See Changes](#10-cache-behaviour)
11. [Web / PWA Behaviour](#11-web--pwa-behaviour)
12. [Environment Variables](#12-environment-variables)
13. [Release Workflow — What to Do Every Release](#13-release-workflow)
14. [Manual Test Checklist](#14-manual-test-checklist)
15. [Troubleshooting](#15-troubleshooting)
16. [File Map](#16-file-map)

---

## 1. How It Works

```
App launches
    │
    ▼
getPlatformVersion()
  Android → Capacitor App.getInfo().version  (from build.gradle)
  Web     → import.meta.env.VITE_APP_VERSION (injected from package.json)
    │
    ▼
fetchVersionConfig()   ← Appwrite: databases/deutschflow/app_config/mobile_version_config
  (cached locally for 1 hour, stale cache used when offline)
    │
    ▼
Compare current vs minimum version
  current < minimum  →  FORCE  →  ForceUpdateScreen (blocks everything)
  current < latest   →  SOFT   →  UpdateModal (dismissible, snoozes 24 h)
  current >= latest  →  OK     →  normal app
    │
Re-checked every 4 hours + every time Android app resumes from background
```

**Key property:** Changing `androidMinimumVersion` in Appwrite immediately starts
blocking users on the old version. You do not ship a new frontend to trigger it.

---

## 2. One-Time Appwrite Setup

Do this once in the [Appwrite Console](https://cloud.appwrite.io).

### 2a. Create the collection

1. Open project `69f271140029d54acf58` → **Database** → `deutschflow`
2. Click **Create collection**
3. **Collection ID:** `app_config` (must be exact)
4. **Name:** App Config

### 2b. Add attributes

Create each attribute in the **Attributes** tab:

| Attribute ID | Type | Size | Required | Default |
|---|---|---|---|---|
| `androidLatestVersion` | String | 20 | Yes | `1.0.0` |
| `androidMinimumVersion` | String | 20 | Yes | `1.0.0` |
| `webLatestVersion` | String | 20 | Yes | `1.0.0` |
| `webMinimumVersion` | String | 20 | Yes | `1.0.0` |
| `forceUpdateEnabled` | Boolean | — | Yes | `false` |
| `updateTitle` | String | 100 | No | — |
| `updateMessage` | String | 500 | No | — |
| `playStoreUrl` | String | 500 | No | — |
| `webUpdateMessage` | String | 500 | No | — |
| `updatedAt` | DateTime | — | No | — |

### 2c. Set permissions

In the **Settings** tab of the collection:

| Role | Read | Create | Update | Delete |
|---|---|---|---|---|
| Any authenticated user | ✅ | ❌ | ❌ | ❌ |
| Your admin account | ✅ | ✅ | ✅ | ✅ |

> Use **Role → Users** and paste your Appwrite user ID for admin access,
> or rely on the in-app admin panel which uses your logged-in session.

### 2d. Create the document

1. Go to the **Documents** tab of `app_config`
2. Click **Create document**
3. **Document ID:** `mobile_version_config` (must be exact)
4. Fill in initial values (safe defaults — no blocking):

```json
{
  "androidLatestVersion": "1.0.0",
  "androidMinimumVersion": "1.0.0",
  "webLatestVersion": "1.0.0",
  "webMinimumVersion": "1.0.0",
  "forceUpdateEnabled": false,
  "updateTitle": "Update Available",
  "updateMessage": "Please update DeutschFlow AI to the latest version to continue.",
  "playStoreUrl": "https://play.google.com/store/apps/details?id=com.deutschflow.ai",
  "webUpdateMessage": "A new version of DeutschFlow AI is available with improvements.",
  "updatedAt": "2026-05-15T00:00:00.000Z"
}
```

---

## 3. The Config Document

Every field in `mobile_version_config` explained:

```
androidLatestVersion   "2.4.0"
  ↳ The newest Android release on the Play Store.
    Users below this see the SOFT update modal.
    Update this every time you ship a new release.

androidMinimumVersion  "2.3.0"
  ↳ The oldest Android version still allowed to run the app.
    Users below this are FORCE-blocked and cannot continue.
    Only raise this when old versions are truly broken/unsafe.

webLatestVersion       "2.4.0"
  ↳ Same concept, for the web/PWA build.

webMinimumVersion      "2.3.0"
  ↳ Same concept, for the web/PWA build.

forceUpdateEnabled     true | false
  ↳ Master switch.
    false → soft prompts only, app is NEVER blocked (safe default).
    true  → minimum version checking is active, blocking is possible.

updateTitle            "Critical Security Update"
  ↳ Large heading shown on the ForceUpdateScreen.
    Keep it short — one line.

updateMessage          "Please update DeutschFlow AI to continue using the app."
  ↳ Body text on the ForceUpdateScreen and the soft modal.
    Can explain why the update is needed.

playStoreUrl           "https://play.google.com/store/apps/details?id=com.deutschflow.ai"
  ↳ Where "Update Now" sends users on Android.
    Also used on web if you redirect to a landing page.

webUpdateMessage       "A new version is available."
  ↳ Shown in the web/PWA soft update modal.
    Can differ from the Android message.

updatedAt              ISO date string
  ↳ Informational — set automatically by the admin panel.
    Not used by the version logic.
```

---

## 4. The Three Update States

### State 1 — OK (no prompt)

```
Condition: currentVersion >= androidLatestVersion
           OR forceUpdateEnabled = false AND currentVersion >= androidMinimumVersion

Result: App loads normally, no UI shown.
```

### State 2 — SOFT (dismissible modal)

```
Condition: currentVersion >= androidMinimumVersion
           AND currentVersion < androidLatestVersion

Result: Bottom-sheet modal appears on launch.
        User can tap "Later" to snooze for 24 hours.
        "Update Now" opens the Play Store.
        App continues to work after dismissal.
```

### State 3 — FORCE (hard block)

```
Condition: forceUpdateEnabled = true
           AND currentVersion < androidMinimumVersion

Result: Full-screen overlay (z-index 9999) covers the entire app.
        No close button. Back button disabled.
        User cannot interact with anything behind it.
        "Update Now" opens the Play Store.
        App is unusable until updated.
```

**Decision tree:**

```
forceUpdateEnabled = false?
  → Soft at most. Never block.

current < minimum?
  → FORCE

current < latest (but >= minimum)?
  → SOFT

current >= latest?
  → OK
```

---

## 5. Using the Admin Panel (In-App)

The admin panel lets you edit the config without opening the Appwrite console.

### Access

1. Add your email to `VITE_ADMIN_EMAILS` in `.env`:

```
VITE_ADMIN_EMAILS=ankittalaviya110@gmail.com
```

Multiple admins: comma-separated:

```
VITE_ADMIN_EMAILS=admin1@example.com,admin2@example.com
```

2. Rebuild the app (`npm run build` or `npm run android:sync`).

3. Render `<VersionControlPanel />` somewhere in the app — for example, inside
   your Profile screen or a hidden admin route:

```tsx
// src/components/Profile.tsx (example)
import { VersionControlPanel } from './admin/VersionControlPanel';

// Inside a conditional block:
{isAdmin && <VersionControlPanel />}
```

### What you can do in the panel

- Edit latest and minimum versions for Android and Web separately
- Toggle `forceUpdateEnabled` on/off with a visual switch
- Edit all user-facing messages
- Edit the Play Store URL
- Save → instantly updates Appwrite → all clients see it within 1 hour

---

## 6. Triggering a Force Update (Step-by-Step)

Use this when an old version is broken, has a security issue, or is incompatible
with a backend change.

**Example:** You're releasing v2.4.0 and v2.3.x has a critical bug.

**Step 1** — Ship the new version to Play Store.
Wait for it to be approved and available.

**Step 2** — Update the config (via admin panel or Appwrite console):

```
androidLatestVersion   →  "2.4.0"
androidMinimumVersion  →  "2.4.0"   ← raise this to block old versions
forceUpdateEnabled     →  true
updateTitle            →  "Critical Update Required"
updateMessage          →  "This update includes an important security fix. Please update to continue."
```

**Step 3** — Save.

**Result:**
- Users on 2.4.0 → OK (no prompt)
- Users on 2.3.x and below → FORCE blocked immediately (within 1 hour or on next app resume)

**To lift the block** when done:

```
androidMinimumVersion  →  lower it back, e.g. "2.3.0"
OR
forceUpdateEnabled     →  false
```

---

## 7. Triggering a Soft Update (Step-by-Step)

Use this for normal releases where the old version still works fine.

**Example:** Releasing v2.5.0 with new features.

**Step 1** — Ship to Play Store, wait for approval.

**Step 2** — Update the config:

```
androidLatestVersion   →  "2.5.0"
androidMinimumVersion  →  "2.3.0"   ← keep old minimum, don't block anyone
forceUpdateEnabled     →  true       ← or false, doesn't matter for soft
webUpdateMessage       →  "DeutschFlow AI 2.5 is here — new conversation tutor mode!"
```

**Step 3** — Save.

**Result:**
- Users on 2.5.0 → OK
- Users on 2.3.x or 2.4.x → SOFT modal on next launch, dismissible

Users on 2.3.x or above can still use the app. They see the modal once per 24 hours
until they update.

---

## 8. Disabling All Update Prompts

To silently roll back to no prompts (useful during testing or rollbacks):

```
forceUpdateEnabled  →  false
```

This is the master kill switch. When `false`:
- No force blocking ever happens
- Soft prompts may still show if `currentVersion < latestVersion`

To also remove soft prompts:

```
androidLatestVersion   →  same as current production version
androidMinimumVersion  →  same as current production version
forceUpdateEnabled     →  false
```

---

## 9. Android Back Button Protection

When `ForceUpdateScreen` is visible:

1. `ForceUpdateScreen` registers its own `CapacitorApp.backButton` listener that
   does nothing — swallowing the event.
2. The `isForceUpdateBlocking` module-level flag (`src/lib/version/forceUpdateState.ts`)
   is set to `true` by `VersionGate`.
3. `MainLayout`'s back-button handler checks this flag first:

```ts
CapacitorApp.addListener('backButton', () => {
  if (isForceUpdateBlocking) return;  // ← guard
  // ... normal navigation logic
  CapacitorApp.exitApp();
});
```

This means:
- Hardware back button → does nothing on the force update screen
- User cannot navigate backwards
- User cannot exit the app
- User cannot reach any app content

The only action available is tapping **Update Now**.

---

## 10. Cache Behaviour

| Situation | Behaviour |
|---|---|
| App launches, cache is fresh (<1h) | Uses cached config — no Appwrite call |
| App launches, cache is stale (>1h) | Fetches from Appwrite, updates cache |
| App resumes from background | Always fetches fresh from Appwrite |
| Every 4 hours while in foreground | Fetches fresh from Appwrite |
| Appwrite unreachable (no internet) | Uses stale cache (any age) |
| No cache + no internet | Fails open → status = 'ok', app continues |

**Practical implication:** After you save a config change, users will see it:
- **Immediately** — if the app resumes from background
- **Within 1 hour** — if the app stays in the foreground
- **On next cold launch** — if the cache is stale

To clear a user's cache manually (for testing): clear the app's local storage
in Android Settings → Apps → DeutschFlow AI → Storage → Clear Data.

The cache key is `df_version_config_v1` in `localStorage`.

---

## 11. Web / PWA Behaviour

The same system works on the web build with these differences:

- **Version source:** `VITE_APP_VERSION` env var (auto-injected from `package.json`
  at build time via `vite.config.ts`). Override by setting `VITE_APP_VERSION=2.4.0` in `.env`.
- **"Update Now" on web:** Calls `window.location.reload()` which fetches the
  latest deployed assets (clears in-memory JS cache).
- **Minimum version on web:** Set `webMinimumVersion` separately from Android.
  Useful for forcing a hard refresh when stale PWA cache is causing issues.

**To force all web users to reload** after a major frontend change:

```
webLatestVersion    →  "2.4.0"
webMinimumVersion   →  "2.4.0"
forceUpdateEnabled  →  true
```

Users on the old cached version see the force screen and must reload.

---

## 12. Environment Variables

Add these to your `.env` (and `.env.production`):

```bash
# Current web/PWA app version.
# Auto-read from package.json at build time — only set this to override.
VITE_APP_VERSION=2.4.0

# Comma-separated emails allowed to access VersionControlPanel.
VITE_ADMIN_EMAILS=ankittalaviya110@gmail.com
```

**For Android,** the version comes from `android/app/build.gradle`:

```gradle
android {
    defaultConfig {
        versionName "2.4.0"   ← this is what App.getInfo().version returns
        versionCode 24         ← increment each release
    }
}
```

The version check uses `versionName`, not `versionCode`.

---

## 13. Release Workflow — What to Do Every Release

Follow this checklist for every app release:

### Before submitting to Play Store

- [ ] Bump `versionName` in `android/app/build.gradle`
- [ ] Bump `versionCode` in `android/app/build.gradle`
- [ ] Bump `version` in `package.json` to match (e.g. `"version": "2.4.0"`)
- [ ] Build and test: `npm run android:apk:prod`

### After Play Store approval (app is live)

- [ ] Open admin panel or Appwrite console
- [ ] Set `androidLatestVersion` to the new version (e.g. `"2.4.0"`)
- [ ] Decide on `androidMinimumVersion`:
  - Normal release → leave unchanged (old versions still work)
  - Breaking change → raise to match new version (force update)
- [ ] Update `webLatestVersion` if you also deployed a web build
- [ ] Update `updateTitle` and `updateMessage` if applicable
- [ ] Save

### Verify

- [ ] On a device running the old version → soft modal appears
- [ ] On a device running the new version → no prompt

---

## 14. Manual Test Checklist

### Scenario A — Normal (no update needed)

```
Config:
  androidLatestVersion = "1.0.0"
  androidMinimumVersion = "1.0.0"
  forceUpdateEnabled = true

Device version: 1.0.0

Expected: App opens normally, no modal, no banner.
```

### Scenario B — Soft update

```
Config:
  androidLatestVersion = "2.0.0"
  androidMinimumVersion = "1.0.0"
  forceUpdateEnabled = true
  webUpdateMessage = "Version 2.0 is available!"

Device version: 1.0.0

Expected:
  ✓ Bottom-sheet modal appears on launch
  ✓ "Later" button dismisses it
  ✓ Modal does NOT reappear for 24 hours
  ✓ "Update Now" opens Play Store
  ✓ App is fully usable after dismissal
```

### Scenario C — Force update

```
Config:
  androidLatestVersion = "2.0.0"
  androidMinimumVersion = "2.0.0"
  forceUpdateEnabled = true
  updateTitle = "Mandatory Update"
  updateMessage = "You must update to continue."

Device version: 1.0.0

Expected:
  ✓ ForceUpdateScreen covers entire app
  ✓ No close/dismiss button visible
  ✓ Hardware back button → nothing happens, app stays on screen
  ✓ Navigation tabs not accessible
  ✓ App content not visible behind screen
  ✓ "Update Now" button → opens Play Store
  ✓ After returning to app without updating → still blocked
```

### Scenario D — Force update lifted

```
Same config as C, then change:
  androidMinimumVersion → "1.0.0"

Expected:
  ✓ Within 1h (or on next resume): ForceUpdateScreen disappears
  ✓ Soft modal appears instead (current < latest)
  ✓ App is usable
```

### Scenario E — Offline

```
Steps:
  1. Enable airplane mode
  2. Cold-launch the app

Expected:
  ✓ App uses stale cached config
  ✓ If last cached config was FORCE → still blocked (correct, secure)
  ✓ If last cached config was OK → app works normally
  ✓ No crash, no infinite spinner
```

### Scenario F — Admin panel

```
Steps:
  1. Log in with admin email
  2. Navigate to VersionControlPanel
  3. Change androidLatestVersion to "99.0.0"
  4. Tap Save
  5. Close and reopen app

Expected:
  ✓ Save succeeds (green check)
  ✓ Local cache key "df_version_config_v1" is cleared
  ✓ On next launch, soft modal appears (current < 99.0.0)
```

### Scenario G — Web force reload

```
Config:
  webLatestVersion = "99.0.0"
  webMinimumVersion = "99.0.0"
  forceUpdateEnabled = true

Browser: old web build

Expected:
  ✓ ForceUpdateScreen shown in browser
  ✓ "Update Now" → window.location.reload() → fetches latest assets
  ✓ New version loads, no more block
```

---

## 15. Troubleshooting

**"Force screen doesn't appear even though minimum version is higher than my app"**

1. Check `forceUpdateEnabled` is `true` in Appwrite.
2. Wait 1 hour or clear local storage. Cache may still be fresh.
3. Put the app in background and foreground — this triggers an immediate re-check.
4. Verify the Android `versionName` in `build.gradle` matches what you expect.
   Open the app and check the version shown on the ForceUpdateScreen.

**"Force screen appeared but I can't dismiss it to test the app"**

1. Set `forceUpdateEnabled = false` in Appwrite, or lower `androidMinimumVersion`.
2. Background/foreground the app → it re-checks immediately and removes the screen.

**"Soft modal keeps reappearing"**

The 24-hour dismissal snooze is stored in `localStorage` under key
`df_soft_update_dismissed_at`. Clear it manually for testing:

```js
// Run in browser DevTools or in app console:
localStorage.removeItem('df_soft_update_dismissed_at');
```

**"Admin panel shows 'Admin access required' even with correct email"**

`VITE_ADMIN_EMAILS` is injected at build time. You must rebuild the app after
changing it in `.env`. The check is case-insensitive.

**"Version is always 0.0.0 on Android"**

`@capacitor/app`'s `App.getInfo()` failed to read the native version. Verify:
- `versionName` is set in `android/app/build.gradle`
- The app was built with `npm run android:sync` (not just `npx cap sync`)
- You are running a real device/emulator build, not the Vite dev server

**"Appwrite returns 404 on the document"**

The document `mobile_version_config` does not exist yet in the `app_config`
collection. Create it manually in the Appwrite console (see Section 2d) or
use the admin panel's **Create Config** button (appears when document is missing).

**"Config changes aren't reaching users"**

Changes are cached for 1 hour. To propagate immediately:
- App resume from background always bypasses the cache
- Or wait for the 4-hour poll interval
- Or have users clear app data

---

## 16. File Map

| File | Purpose |
|---|---|
| [src/lib/version/compareVersions.ts](../src/lib/version/compareVersions.ts) | Pure semver comparison — `newer` / `older` / `equal` |
| [src/lib/version/getPlatformVersion.ts](../src/lib/version/getPlatformVersion.ts) | Reads native version (Android) or env var (web) |
| [src/lib/version/versionService.ts](../src/lib/version/versionService.ts) | Fetches Appwrite config, applies cache, returns status |
| [src/lib/version/forceUpdateState.ts](../src/lib/version/forceUpdateState.ts) | Module-level flag read by Android back-button handler |
| [src/context/VersionContext.tsx](../src/context/VersionContext.tsx) | React context — exposes `needsForceUpdate`, `needsSoftUpdate`, etc. |
| [src/components/update/VersionGate.tsx](../src/components/update/VersionGate.tsx) | Orchestrator — decides which UI to show, sets flag |
| [src/components/update/ForceUpdateScreen.tsx](../src/components/update/ForceUpdateScreen.tsx) | Full-screen blocking UI — no close button |
| [src/components/update/UpdateModal.tsx](../src/components/update/UpdateModal.tsx) | Dismissible bottom-sheet soft update |
| [src/components/update/UpdateBanner.tsx](../src/components/update/UpdateBanner.tsx) | Subtle top banner — less intrusive than modal |
| [src/components/admin/VersionControlPanel.tsx](../src/components/admin/VersionControlPanel.tsx) | In-app admin editor for the Appwrite config |
| [src/App.tsx](../src/App.tsx) | `<VersionProvider>` wraps entire app; `isForceUpdateBlocking` guard in back-button handler |
| [src/lib/appwrite/ids.ts](../src/lib/appwrite/ids.ts) | `COLLECTIONS.appConfig = 'app_config'` |
| [vite.config.ts](../vite.config.ts) | Injects `VITE_APP_VERSION` from `package.json` at build |
| [.env.example](../.env.example) | `VITE_APP_VERSION`, `VITE_ADMIN_EMAILS` documented |

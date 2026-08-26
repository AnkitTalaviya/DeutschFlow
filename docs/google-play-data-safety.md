# Google Play Data Safety — DeutschFlow AI

This document contains the answers for the **Data Safety** section in the Google
Play Console. Copy these answers verbatim into the form.

**App:** DeutschFlow AI  
**Package:** `com.deutschflow.ai`  
**Last reviewed:** May 15, 2026

---

## Section 1 — Data Collection and Security

### Does your app collect or share any of the required user data types?
**Yes**

### Is all of the user data collected by your app encrypted in transit?
**Yes** — all network communication uses HTTPS/TLS. The Android Network Security
Configuration (`network_security_config.xml`) blocks all cleartext traffic to
production domains.

### Do you provide a way for users to request that their data is deleted?
**Yes** — users can delete their account and all associated data via:
Profile → Settings → Delete Account.
This deletes all server-side data within the app session and removes all records
from our database within 30 days.

---

## Section 2 — Data Types Collected

### Personal Info

| Data type | Collected? | Shared? | Purpose | Required? | Encrypted in transit? |
|---|---|---|---|---|---|
| Name | Yes | No | Display in profile and social features | Yes (from Google Sign-In) | Yes |
| Email address | Yes | No | Account identification, contact | Yes | Yes |
| User IDs | Yes | No | Account management | Yes | Yes |
| Profile photos | No (URL only, hosted by Google) | No | N/A | N/A | N/A |

### Financial Info

| Data type | Collected? | Shared? | Purpose | Required? |
|---|---|---|---|---|
| Purchase history | Yes (subscription status only) | No (Stripe handles card data) | Subscription management | No (Pro feature only) |

### Location

| Data type | Collected? |
|---|---|
| Precise location | **No** |
| Approximate location | **No** |

### App Activity

| Data type | Collected? | Shared? | Purpose | Required? |
|---|---|---|---|---|
| App interactions | Yes (learning sessions, reviews) | No | Core learning features (SRS scheduling) | Yes |
| In-app search history | No | No | N/A | N/A |
| Installed apps | **No** | **No** | N/A | N/A |

### App Info and Performance

| Data type | Collected? | Shared? | Purpose | Required? |
|---|---|---|---|---|
| Crash logs | No (no crash reporting SDK installed) | No | N/A | N/A |
| Diagnostics | No | No | N/A | N/A |

### Device or Other IDs

| Data type | Collected? | Shared? |
|---|---|---|
| Device or other IDs | No | No |

---

## Section 3 — Permissions

### INTERNET
- **Why required:** All core features (sync, AI, payments) require network access
- **Disclosed:** Yes — core functionality

### CAMERA
- **Why required:** QR code scanner for friend discovery (social feature)
- **Disclosed:** Yes — optional social feature
- **When requested:** Only when user opens QR scanner
- **What is accessed:** Camera preview for QR code reading only; no photos stored

### RECORD_AUDIO
- **Why required:** Pronunciation practice feature — speech-to-text conversion
- **Disclosed:** Yes — optional learning feature
- **When requested:** Only when user opens Pronunciation Practice
- **What is captured:** Audio is processed in real-time for speech recognition only; no audio is recorded or transmitted to our servers

---

## Section 4 — Data Sharing

### Do you share data with third parties?

**Yes** — with the following service providers only:

| Third party | Data shared | Purpose |
|---|---|---|
| **DeepSeek** (China) | AI prompts submitted by user, on the credit path | Generate AI learning content |
| **Google (Gemini API)** | AI prompts, only for users who add their own key | Generate AI learning content |
| **Heroku / Salesforce** (US-East) | Account data, learning progress | Backend hosting and the PostgreSQL database |
| **Appwrite** (EU-hosted) | No account data — read-only content requests | Serves static lesson content and the version-gate document |
| **Google (OAuth)** | Login flow only | Authentication via Google Sign-In |
| **Stripe** | Subscription metadata (user ID, plan) | Payment processing |

**We do not:**
- Share data with advertisers
- Sell personal data to any third party
- Use data for cross-app tracking
- Use advertising SDKs

---

## Section 5 — Data Handling Practices

### Is data collected ephemerally?
No — learning data is stored persistently to enable progress tracking.

### Is data required or optional?

| Data | Required or Optional |
|---|---|
| Name, email (from Google Sign-In) | Required to use the app |
| Learning progress data | Required for core functionality |
| Microphone access | **Optional** — only for Pronunciation Practice |
| Camera access | **Optional** — only for QR social feature |
| Social data (follows, username) | **Optional** — social features can be ignored |
| Subscription / payment | **Optional** — Pro features only |

---

## Section 6 — Safety Labels (Play Store Form Answers)

Below are the exact selections to make in the Play Console Data Safety form:

### "Does your app collect or share any of the required user data types?"
→ **Yes**

### Data types to select:

**Personal info:**
- ✅ Name — Collected, Not shared, Required, Encrypted, Processed by developer, Deleted on request
- ✅ Email address — Collected, Not shared, Required, Encrypted, Processed by developer, Deleted on request
- ✅ User IDs — Collected, Not shared, Required, Encrypted, Processed by developer, Deleted on request

**Financial info:**
- ✅ Purchase history — Collected, Not shared, Optional, Encrypted, Processed by developer, Deleted on request

**App activity:**
- ✅ App interactions — Collected, Not shared, Required, Encrypted, Processed by developer, Deleted on request

**Audio:**
- ✅ Voice or sound recordings — Collected **ephemerally** (not stored), Not shared, Optional
  - Select: "Data is processed ephemerally"

**Location:** Not collected → skip

**Contacts:** Not collected → skip

**Device IDs:** Not collected → skip

### "Is all of the user data collected by your app encrypted in transit?"
→ **Yes**

### "Do you provide a way for users to request that their data is deleted?"
→ **Yes**
- How: In-app — Profile → Settings → Delete Account
- What is deleted: All account data, learning progress, AI usage, subscription records
- Timeline: Immediately for in-app data; within 30 days for database purge

---

## Section 7 — Privacy Policy URL

Enter your publicly hosted privacy policy URL.

**Recommended URL:** `https://deutschflow.app/privacy` or a GitHub Pages URL
pointing to the content of `docs/privacy-policy.md`.

The privacy policy **must be accessible** from the URL you enter — it cannot
require login and must not return a 404.

---

## Notes for Play Console Submission

1. The Data Safety section must be completed **before** submitting for review.
2. If you update what data you collect, update the Data Safety form within 30 days.
3. Misrepresentation in Data Safety can result in app removal.
4. "Voice or sound recordings — ephemerally" is the correct designation for
   microphone data that is processed but never stored.
5. Do not select "Location" — DeutschFlow AI does not collect any location data.

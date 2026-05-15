# Play Store Graphics Checklist — DeutschFlow AI

All images go in this folder: `docs/play-store/graphics/`
Upload them from here directly to Play Console.

---

## 1. App Icon
- **File:** `graphics/icon-512.png`
- **Size:** 512 × 512 px
- **Format:** PNG, no transparency, ≤ 1 MB
- **Design tip:** Use the existing app logo on a solid indigo (#4F46E5) background.
  Round it slightly (Play Store adds the shape mask). Keep it bold and readable at 48px.

---

## 2. Feature Graphic
- **File:** `graphics/feature-graphic.png`
- **Size:** 1024 × 500 px
- **Format:** PNG or JPEG, ≤ 15 MB
- **Design tip:**
  - Background: dark indigo gradient (#1E1B4B → #312E81)
  - Left: App logo + "DeutschFlow AI" in white bold
  - Right: A mockup of the flashcard screen or SRS review screen
  - Tagline: "Master German with AI" in white subtext
  - Keep the center clear — Play Store sometimes overlays the app name here

---

## 3. Phone Screenshots (minimum 2, recommend 4-8)
- **Files:** `graphics/phone-01.png` through `phone-08.png`
- **Size:** 1080 × 1920 px (9:16 portrait) — minimum for promotion eligibility
- **Format:** PNG or JPEG, ≤ 8 MB each

### Recommended screenshot sequence:
| # | Screen to capture | Caption overlay suggestion |
|---|---|---|
| 1 | Dashboard / home screen | "Your German HQ — streaks, XP, daily goals" |
| 2 | SRS flashcard review (front of card) | "Flashcards that remember when to remind you" |
| 3 | AI flashcard enrichment result | "AI fills in grammar, examples & pronunciation" |
| 4 | Grammar topic page | "50+ grammar topics from A1 to C1" |
| 5 | Grammar quiz in progress | "Test yourself with instant feedback" |
| 6 | AI Story Generator result | "Read German stories made for your level" |
| 7 | Learning Path (chapter list) | "Structured paths: A1 → B2 → C1" |
| 8 | Profile / social page | "Follow learners. Stay motivated." |

### How to take screenshots:
```
# Run the app on a connected Android device or emulator
npm run android:run:prod

# Or use Android Studio's emulator (Pixel 7 Pro = 1080×2400 → crop to 1080×1920)
# Take screenshot: Ctrl+S in emulator, or use the screenshot button in Android Studio
```

---

## 4. Tablet Screenshots (required by Play Console)

### 7-inch tablet
- **Files:** `graphics/tablet7-01.png` through `tablet7-04.png`
- **Size:** 1200 × 1920 px (or 1920 × 1200 landscape)
- Same screens as phone but captured on a 7-inch emulator (Nexus 7)

### 10-inch tablet
- **Files:** `graphics/tablet10-01.png` through `tablet10-04.png`
- **Size:** 1600 × 2560 px (or 2560 × 1600 landscape)
- Same screens captured on a 10-inch emulator (Pixel Tablet)

### Quick workaround if you don't have tablet screenshots yet:
Play Console lets you upload phone screenshots as tablet screenshots
temporarily. Scale your 1080×1920 images up to meet the minimum dimension
requirement. This is acceptable for initial review but replace with real
tablet screenshots before wide release.

---

## Tools to create graphics quickly

| Tool | Use for | Cost |
|---|---|---|
| **Canva** (canva.com) | Feature graphic, screenshot frames | Free |
| **Figma** | All assets, precise control | Free |
| **AppMockUp** (app-mockup.com) | Framed phone screenshots | Free tier |
| **DaVinci Resolve** | Promo video (optional) | Free |

### Canva quick start for Feature Graphic:
1. New design → Custom size → 1024 × 500 px
2. Dark indigo background
3. Add app logo (export from `src/logo.png`)
4. Add headline text
5. Export as PNG

---

## Folder structure when complete

```
docs/play-store/
├── listing-text.md          ← copy-paste text for Play Console
├── graphics-checklist.md    ← this file
└── graphics/
    ├── icon-512.png
    ├── feature-graphic.png
    ├── phone-01.png
    ├── phone-02.png
    ├── phone-03.png
    ├── phone-04.png
    ├── tablet7-01.png
    ├── tablet7-02.png
    ├── tablet10-01.png
    └── tablet10-02.png
```

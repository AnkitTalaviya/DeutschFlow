# Sprako — Play Store Screenshots (REAL app captures)

These are screenshots of the **real running app** — actual React components, real
layout, real styling — composited into a premium captioned frame at exact Play
Store sizes. Not mockups.

## How they're made

`capture.mjs` runs the live Vite dev server inside Puppeteer and uses request
interception to supply a faked better-auth session + curated demo data (a B1
learner "Lena", streak 12, 4 820 XP, a starred vocab deck, a daily plan), so the
genuine screens render with clean, readable content. Each screen is verified
(its unique text must be present) before capture, then framed.

Why curated data instead of a real login: every screen sits behind Google OAuth +
the Heroku backend, which can't be driven headlessly — and curated data also looks
better in store art than a sparse real account. The **UI is 100% the real app.**

```bash
npm run dev                                   # serve http://localhost:3000
node store-assets/screenshots/capture.mjs     # → out/{phone,tablet,raw}/
```

## Output (`out/`)

| # | File | Real screen captured | Caption (DE) |
|---|------|----------------------|--------------|
| 01 | `01-heute.png`         | Heute dashboard (streak, XP, daily plan, feature grid) | Jeden Morgen ein **fertiger** Plan |
| 02 | `02-lernen.png`        | Lernen tab (search, B1 chapter, level selector)         | Strukturiert von **A1 bis C2** |
| 03 | `03-grammar.png`       | Grammar library (A1–C2, focus card)                     | Grammatik, die endlich **klick** macht |
| 04 | `04-sprechen.png`      | Sprechen — Lena / Max / Sophie AI tutors (du/Sie)       | **Sprich** mit KI-Tutoren |
| 05 | `05-pronunciation.png` | Speak Native — word + phonetics + mic                   | **Sprich** wie ein Muttersprachler |
| 06 | `06-starred.png`       | Starred Vocab (der/die/das gender colours)              | Dein **Wortschatz**, gespeichert |
| 07 | `07-du.png`            | Profile — level, XP, streak, followers, league          | Dein Fortschritt, **auf einen Blick** |

- **`out/phone/`** — 1080 × 1920 (9:16) — upload under *Store listing → Phone*
- **`out/tablet/`** — 1600 × 2560 (10") — upload under *Tablet*
- **`out/raw/`** — the unframed real captures (kept for reference / alt use)

Both framed sizes satisfy Google Play (each side 320–3840 px, ratio ≤ 2:1).

## Customising

- **Captions / order:** edit the `scenes` array in `capture.mjs` (`head` supports
  one `<em>…</em>` for the coral italic accent).
- **Demo data:** edit the fixtures near the top (`PROFILE`, `CARDS`, `SESSIONS`, `TIP`).
- **English captions / localisation:** swap the `eyebrow`/`head`/`sub` strings —
  German was chosen for the DACH market; Play Store supports per-language listings.
- A designed-mockup generator (`generate.mjs`) also exists as a fallback, but the
  real captures above are the ones to ship.

> Still needed for the listing (not screenshots): a **512×512 icon** and a
> **1024×500 feature graphic** — say the word and I'll generate both on-brand.

# Sprako — Store & SEO Asset Checklist

## Play Store graphic assets

| Asset | Spec | Status |
|---|---|---|
| App icon | 512 × 512 PNG, 32-bit | ✅ `public/icon-512.png` exists |
| Feature graphic | **1024 × 500 PNG/JPG** (shown at top of listing) | ✅ `store-assets/listing/feature-graphic.png` |
| Phone screenshots | 1080 × 1920, 2–8 images | ✅ `store-assets/screenshots/out/phone/` |
| 7" / 10" tablet screenshots | 1600 × 2560 | ✅ `store-assets/screenshots/out/tablet/` |
| Promo video (optional) | YouTube URL | ⬜ optional |

> Feature graphic + OG image are generated on-brand by
> `node store-assets/listing/generate-graphics.mjs` (coral `#FF6B47` on `#0B0B0F`,
> Fraunces display type, gradient AI orb). Re-run it to regenerate after edits.

## Web / social SEO assets

| Asset | Spec | Status |
|---|---|---|
| `og-image.png` | **1200 × 630 PNG** at `public/og-image.png` | ✅ generated (referenced by the OG/Twitter tags in `index.html`) |
| `robots.txt` | — | ✅ added `public/robots.txt` |
| `sitemap.xml` | — | ✅ added `public/sitemap.xml` |
| Meta tags + JSON-LD | — | ✅ added to `index.html` |

## Pre-publish gates (Play Console will block on these)

- [ ] **Privacy policy URL** live (e.g. `https://sprako.app/privacy`)
- [ ] **Data safety form** completed (what data you collect — auth email, usage, AI prompts)
- [ ] **Content rating** questionnaire
- [ ] **Target audience & content** (age groups)
- [ ] **App access** instructions (login is behind Google OAuth — provide test credentials for review)
- [ ] First release uploaded to a track (internal → closed → production)

## Post-publish SEO follow-ups

- [ ] Submit `sitemap.xml` in Google Search Console (verify `sprako.app`)
- [ ] Add the `de-DE` Play listing (DACH is the core market — see `play-store-listing.md`)
- [ ] Roll out additional language listings (es, pt-BR, fr, tr, ar — see roadmap)

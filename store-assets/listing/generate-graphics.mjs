// Generates the two brand graphics the store + web SEO need, on-brand and at the
// exact required pixel sizes:
//
//   • store-assets/listing/feature-graphic.png   1024 × 500  (Play Store, mandatory)
//   • public/og-image.png                         1200 × 630  (Open Graph / social previews)
//
// Renders branded HTML in Puppeteer using the real self-hosted Fraunces + General
// Sans fonts (loaded via file:// so it works offline). Run:
//
//   node store-assets/listing/generate-graphics.mjs
//
// Brand tokens (deutschflow-tokens.json): bg #0B0B0F · coral #FF6B47 ·
// indigo #7B8CFF · text #F4F4F7 · display = Fraunces · body = General Sans.

import puppeteer from 'puppeteer';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..', '..');
const fontsDir = resolve(repoRoot, 'public', 'fonts');
const fontUrl = (file) => pathToFileURL(resolve(fontsDir, file)).href;

const FONT_FACES = `
  @font-face {
    font-family: 'Fraunces';
    src: url('${fontUrl('fraunces-latin-normal.woff2')}') format('woff2');
    font-weight: 100 900; font-style: normal; font-display: block;
  }
  @font-face {
    font-family: 'Fraunces';
    src: url('${fontUrl('fraunces-latin-italic.woff2')}') format('woff2');
    font-weight: 100 900; font-style: italic; font-display: block;
  }
  @font-face {
    font-family: 'General Sans';
    src: url('${fontUrl('general-sans-500.woff2')}') format('woff2');
    font-weight: 500; font-style: normal; font-display: block;
  }
  @font-face {
    font-family: 'General Sans';
    src: url('${fontUrl('general-sans-600.woff2')}') format('woff2');
    font-weight: 600; font-style: normal; font-display: block;
  }
`;

// CEFR pills + der/die/das gender dots (gender colours from the design system).
const cefr = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  .map((l) => `<span class="pill">${l}</span>`)
  .join('');

const page = ({ w, h, wordmarkSize, tagSize, showUrl }) => `
<!doctype html><html><head><meta charset="utf-8"><style>
  ${FONT_FACES}
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: ${w}px; height: ${h}px; }
  body {
    background: #0B0B0F;
    color: #F4F4F7;
    font-family: 'General Sans', system-ui, sans-serif;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    padding: 0 ${Math.round(w * 0.08)}px;
  }
  /* coral glow + indigo wash */
  .glow-coral {
    position: absolute; right: -8%; top: -30%;
    width: ${Math.round(h * 1.4)}px; height: ${Math.round(h * 1.4)}px;
    background: radial-gradient(circle, rgba(255,107,71,0.28) 0%, rgba(255,107,71,0) 62%);
    filter: blur(8px);
  }
  .orb {
    position: absolute; right: ${Math.round(w * 0.07)}px; top: 50%;
    transform: translateY(-50%);
    width: ${Math.round(h * 0.62)}px; height: ${Math.round(h * 0.62)}px;
    border-radius: 50%;
    background:
      radial-gradient(circle at 32% 30%, #FFB23E 0%, #FF6B47 38%, #C95237 64%, #7B8CFF 120%);
    box-shadow: 0 0 ${Math.round(h * 0.14)}px rgba(255,107,71,0.45),
                inset 0 0 ${Math.round(h * 0.1)}px rgba(255,255,255,0.18);
  }
  .content { position: relative; z-index: 2; max-width: ${Math.round(w * 0.62)}px; }
  .wordmark {
    font-family: 'Fraunces', serif;
    font-weight: 600;
    font-size: ${wordmarkSize}px;
    line-height: 0.95;
    letter-spacing: -0.02em;
  }
  .wordmark em { color: #FF6B47; font-style: italic; }
  .tag {
    margin-top: ${Math.round(h * 0.05)}px;
    font-weight: 600;
    font-size: ${tagSize}px;
    color: #C8C8D0;
    letter-spacing: -0.01em;
  }
  .tag b { color: #F4F4F7; }
  .pills { margin-top: ${Math.round(h * 0.055)}px; display: flex; gap: ${Math.round(h * 0.018)}px; flex-wrap: wrap; }
  .pill {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 600;
    font-size: ${Math.round(tagSize * 0.62)}px;
    color: #9999A3;
    border: 1.5px solid #33333E;
    border-radius: 999px;
    padding: ${Math.round(h * 0.012)}px ${Math.round(h * 0.028)}px;
  }
  .dots { margin-top: ${Math.round(h * 0.05)}px; display: flex; gap: ${Math.round(h * 0.03)}px; align-items: center; }
  .dot { display: flex; align-items: center; gap: ${Math.round(h * 0.012)}px; font-weight: 600; font-size: ${Math.round(tagSize * 0.6)}px; color: #9999A3; }
  .dot i { width: ${Math.round(h * 0.024)}px; height: ${Math.round(h * 0.024)}px; border-radius: 50%; display: inline-block; }
  .url { margin-top: ${Math.round(h * 0.06)}px; font-weight: 600; font-size: ${Math.round(tagSize * 0.74)}px; color: #FF6B47; letter-spacing: 0.02em; }
</style></head>
<body>
  <div class="glow-coral"></div>
  <div class="orb"></div>
  <div class="content">
    <div class="wordmark">Spr<em>a</em>ko</div>
    <div class="tag">Learn <b>German</b> with AI</div>
    <div class="pills">${cefr}</div>
    <div class="dots">
      <span class="dot"><i style="background:#7B8CFF"></i>der</span>
      <span class="dot"><i style="background:#FF7A8A"></i>die</span>
      <span class="dot"><i style="background:#6BE2B5"></i>das</span>
    </div>
    ${showUrl ? '<div class="url">sprako.app</div>' : ''}
  </div>
</body></html>`;

const SPECS = [
  { name: 'feature-graphic', out: resolve(repoRoot, 'store-assets', 'listing', 'feature-graphic.png'),
    w: 1024, h: 500, wordmarkSize: 132, tagSize: 38, showUrl: false },
  { name: 'og-image', out: resolve(repoRoot, 'public', 'og-image.png'),
    w: 1200, h: 630, wordmarkSize: 150, tagSize: 42, showUrl: true },
];

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
try {
  for (const spec of SPECS) {
    const p = await browser.newPage();
    await p.setViewport({ width: spec.w, height: spec.h, deviceScaleFactor: 1 });
    await p.setContent(page(spec), { waitUntil: 'load' });
    await p.evaluateHandle('document.fonts.ready');
    await mkdir(dirname(spec.out), { recursive: true });
    await p.screenshot({ path: spec.out, type: 'png', clip: { x: 0, y: 0, width: spec.w, height: spec.h } });
    await p.close();
    console.log(`✓ ${spec.name}  ${spec.w}×${spec.h}  →  ${spec.out}`);
  }
} finally {
  await browser.close();
}

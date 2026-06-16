// Generates Sprako app-icon candidates at 512x512 (Play Store high-res icon size).
// On-brand with the feature graphic / OG image: Fraunces display type, coral
// #FF6B47, dark #0B0B0F. Renders 3 variants so we can pick one, then reuse the
// winner to produce the launcher + PWA sizes.
//
//   node store-assets/icons/generate-icons.mjs

import puppeteer from 'puppeteer';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..', '..');
const fontsDir = resolve(repoRoot, 'public', 'fonts');
const fontUrl = (f) => pathToFileURL(resolve(fontsDir, f)).href;

const FONT_FACES = `
  @font-face { font-family:'Fraunces'; src:url('${fontUrl('fraunces-latin-normal.woff2')}') format('woff2'); font-weight:100 900; font-style:normal; font-display:block; }
  @font-face { font-family:'Fraunces'; src:url('${fontUrl('fraunces-latin-italic.woff2')}') format('woff2'); font-weight:100 900; font-style:italic; font-display:block; }
`;

// Each variant is a full-bleed 512x512 square. The glyph stays within the centre
// ~70% so it survives Android's maskable/adaptive cropping too.
const variants = {
  // A — coral gradient background, cream serif S
  'a-coral-bg': `
    <div style="width:512px;height:512px;background:radial-gradient(circle at 35% 30%,#FF8A6B 0%,#FF6B47 45%,#C95237 100%);display:flex;align-items:center;justify-content:center;">
      <span style="font-family:'Fraunces';font-weight:600;font-size:360px;line-height:1;color:#FBF7F0;margin-top:-18px;">S</span>
    </div>`,
  // B — dark background, coral serif S
  'b-dark-bg': `
    <div style="width:512px;height:512px;background:#0B0B0F;display:flex;align-items:center;justify-content:center;">
      <span style="font-family:'Fraunces';font-weight:600;font-size:360px;line-height:1;color:#FF6B47;margin-top:-18px;">S</span>
    </div>`,
  // C — dark background with coral glow orb behind a cream S (matches feature graphic)
  'c-dark-orb': `
    <div style="width:512px;height:512px;background:#0B0B0F;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;">
      <div style="position:absolute;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 35% 32%,#FFB23E 0%,#FF6B47 42%,#C95237 70%,rgba(123,140,255,0.35) 120%);filter:blur(2px);box-shadow:0 0 90px rgba(255,107,71,0.5);"></div>
      <span style="font-family:'Fraunces';font-weight:600;font-size:340px;line-height:1;color:#FBF7F0;position:relative;margin-top:-16px;">S</span>
    </div>`,
};

const html = (inner) => `<!doctype html><html><head><meta charset="utf-8"><style>
  ${FONT_FACES}
  *{margin:0;padding:0;box-sizing:border-box;} html,body{width:512px;height:512px;}
</style></head><body>${inner}</body></html>`;

const outDir = resolve(__dirname, 'out');
await mkdir(outDir, { recursive: true });

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
try {
  for (const [name, inner] of Object.entries(variants)) {
    const p = await browser.newPage();
    await p.setViewport({ width: 512, height: 512, deviceScaleFactor: 1 });
    await p.setContent(html(inner), { waitUntil: 'load' });
    await p.evaluateHandle('document.fonts.ready');
    const out = resolve(outDir, `icon-${name}.png`);
    await p.screenshot({ path: out, type: 'png', clip: { x: 0, y: 0, width: 512, height: 512 } });
    await p.close();
    console.log(`✓ ${out}`);
  }
} finally {
  await browser.close();
}

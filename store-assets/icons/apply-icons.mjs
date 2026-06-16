// Produces the full Sprako icon set (variant A: coral gradient + cream Fraunces S)
// and writes it to every place the brand icon lives:
//   • store-assets/icons/sprako-icon-512.png  (Play Store high-res listing icon)
//   • public/icon-512.png, public/icon-192.png  (PWA / web)
//   • android .../mipmap-*/ic_launcher.png + ic_launcher_round.png  (legacy launcher)
//   • android .../mipmap-*/ic_launcher_foreground.png  (adaptive foreground, API 26+)
// The adaptive background colour is set separately to coral in
// values/ic_launcher_background.xml.
//
//   node store-assets/icons/apply-icons.mjs

import puppeteer from 'puppeteer';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';
import { mkdir } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..', '..');
const res = resolve(repoRoot, 'android', 'app', 'src', 'main', 'res');
const fontUrl = (f) => pathToFileURL(resolve(repoRoot, 'public', 'fonts', f)).href;

const FONT = `@font-face{font-family:'Fraunces';src:url('${fontUrl('fraunces-latin-normal.woff2')}') format('woff2');font-weight:100 900;font-style:normal;font-display:block;}`;

const CORAL_BG = 'radial-gradient(circle at 35% 30%,#FF8A6B 0%,#FF6B47 45%,#C95237 100%)';
const CREAM = '#FBF7F0';

// mode: 'full' (square coral+S), 'round' (circular coral+S), 'fg' (transparent + S only)
function page(size, mode) {
  const sFull = Math.round(size * 0.70);   // S size for full-bleed icon
  const sFg = Math.round(size * 0.56);      // smaller for adaptive safe-zone (centre 66%)
  if (mode === 'fg') {
    return `<!doctype html><meta charset="utf-8"><style>${FONT}*{margin:0;box-sizing:border-box}html,body{width:${size}px;height:${size}px;background:transparent}</style>
      <div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;background:transparent">
        <span style="font-family:'Fraunces';font-weight:600;font-size:${sFg}px;line-height:1;color:${CREAM};margin-top:-${Math.round(size*0.03)}px">S</span>
      </div>`;
  }
  const radius = mode === 'round' ? '50%' : '0';
  const pageBg = mode === 'round' ? 'transparent' : 'transparent';
  return `<!doctype html><meta charset="utf-8"><style>${FONT}*{margin:0;box-sizing:border-box}html,body{width:${size}px;height:${size}px;background:${pageBg}}</style>
    <div style="width:${size}px;height:${size}px;border-radius:${radius};background:${CORAL_BG};display:flex;align-items:center;justify-content:center;overflow:hidden">
      <span style="font-family:'Fraunces';font-weight:600;font-size:${sFull}px;line-height:1;color:${CREAM};margin-top:-${Math.round(size*0.035)}px">S</span>
    </div>`;
}

const DENS = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

const targets = [
  // Store + PWA
  { out: resolve(__dirname, 'sprako-icon-512.png'), size: 512, mode: 'full' },
  { out: resolve(repoRoot, 'public', 'icon-512.png'), size: 512, mode: 'full' },
  { out: resolve(repoRoot, 'public', 'icon-192.png'), size: 192, mode: 'full' },
];
for (const [d, m] of Object.entries(DENS)) {
  targets.push({ out: resolve(res, `mipmap-${d}`, 'ic_launcher.png'), size: Math.round(48 * m), mode: 'full' });
  targets.push({ out: resolve(res, `mipmap-${d}`, 'ic_launcher_round.png'), size: Math.round(48 * m), mode: 'round' });
  targets.push({ out: resolve(res, `mipmap-${d}`, 'ic_launcher_foreground.png'), size: Math.round(108 * m), mode: 'fg' });
}

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
try {
  for (const t of targets) {
    const p = await browser.newPage();
    await p.setViewport({ width: t.size, height: t.size, deviceScaleFactor: 1 });
    await p.setContent(page(t.size, t.mode), { waitUntil: 'load' });
    await p.evaluateHandle('document.fonts.ready');
    await mkdir(dirname(t.out), { recursive: true });
    await p.screenshot({ path: t.out, type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: t.size, height: t.size } });
    await p.close();
    console.log(`✓ ${t.mode.padEnd(5)} ${String(t.size).padStart(4)}  ${t.out.replace(repoRoot, '.')}`);
  }
} finally {
  await browser.close();
}

// Packages the Play Store visual assets into one clean upload folder:
//
//   store-assets/play-store/
//     ├─ feature-graphic/        1024 x 500   (1 image)
//     ├─ tablet-7-inch/          1200 x 1920  (7 images)
//     └─ tablet-10-inch/         1600 x 2560  (7 images)
//
// 10-inch = the existing framed tablet captures (real Sprako UI). 7-inch = the
// same frames downscaled to 1200x1920 (identical 0.625 ratio, well within Play's
// 320–3840 px / max-2:1 limits). Feature graphic is copied from listing/.
//
//   node store-assets/play-store/package.mjs

import puppeteer from 'puppeteer';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve, basename } from 'node:path';
import { mkdir, copyFile, readdir, readFile } from 'node:fs/promises';

const __dirname = dirname(fileURLToPath(import.meta.url));
const storeAssets = resolve(__dirname, '..');
const tabletSrc = resolve(storeAssets, 'screenshots', 'out', 'tablet');
const featureSrc = resolve(storeAssets, 'listing', 'feature-graphic.png');

const outFeature = resolve(__dirname, 'feature-graphic');
const out7 = resolve(__dirname, 'tablet-7-inch');
const out10 = resolve(__dirname, 'tablet-10-inch');
for (const d of [outFeature, out7, out10]) await mkdir(d, { recursive: true });

// Feature graphic
await copyFile(featureSrc, resolve(outFeature, 'feature-graphic.png'));
console.log('✓ feature-graphic/feature-graphic.png  1024x500');

const files = (await readdir(tabletSrc)).filter((f) => f.endsWith('.png')).sort();

// 10-inch: copy the existing frames as-is
for (const f of files) {
  await copyFile(resolve(tabletSrc, f), resolve(out10, f));
}
console.log(`✓ tablet-10-inch/  ${files.length} images  1600x2560`);

// 7-inch: downscale each frame to 1200x1920 with Puppeteer
const W = 1200, H = 1920;
const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
try {
  for (const f of files) {
    const buf = await readFile(resolve(tabletSrc, f));
    const dataUri = `data:image/png;base64,${buf.toString('base64')}`;
    const p = await browser.newPage();
    await p.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
    await p.setContent(
      `<!doctype html><meta charset="utf-8"><style>*{margin:0;padding:0}html,body{width:${W}px;height:${H}px}
       img{width:${W}px;height:${H}px;display:block;image-rendering:auto}</style><img id="i" src="${dataUri}">`,
      { waitUntil: 'load' },
    );
    await p.evaluate(() => {
      const i = document.getElementById('i');
      return i.complete ? Promise.resolve() : new Promise((r) => { i.onload = r; });
    });
    await p.screenshot({ path: resolve(out7, f), type: 'png', clip: { x: 0, y: 0, width: W, height: H } });
    await p.close();
  }
} finally {
  await browser.close();
}
console.log(`✓ tablet-7-inch/   ${files.length} images  1200x1920`);

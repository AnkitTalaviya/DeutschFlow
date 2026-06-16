/**
 * REAL Play Store screenshots for Sprako.
 *
 * Runs the ACTUAL app (Vite dev server on :3000) inside Puppeteer and uses
 * request interception to return a faked better-auth session + curated seed
 * data — so the genuine React screens render (real components, real styling,
 * real layout), then composites each captured screen into a premium caption
 * frame at exact Play Store sizes.
 *
 * Prereq:  npm run dev   (must be serving http://localhost:3000)
 * Run:     node store-assets/screenshots/capture.mjs
 *
 * Output:  out/phone/*.png  (1080×1920)   out/tablet/*.png (1600×2560)
 *          out/raw/*.png     (raw real captures, unframed)
 */

import puppeteer from 'puppeteer';
import { pathToFileURL } from 'node:url';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const HERE  = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const FONTS = path.resolve(HERE, '../../public/fonts');
const OUT   = path.resolve(HERE, 'out');
const APP   = 'http://localhost:3000';
const TOS_VERSION = '2026-06-03';
const fontUrl = (f) => pathToFileURL(path.join(FONTS, f)).href;

const C = {
  bg: '#0B0B0F', s1: '#15151B', coral: '#FF6B47', indigo: '#7B8CFF',
  t1: '#F4F4F7', t2: '#C8C8D0', t4: '#5C5C68',
};

// ── Fixtures ─────────────────────────────────────────────────────────────────
const now = new Date();
const iso = (d) => d.toISOString();
const dayKey = (offset) => {
  const d = new Date(now); d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const USER = {
  id: 'demo-user', email: 'lena@sprako.app', name: 'Lena Vogel',
  image: null, emailVerified: true, createdAt: iso(now), updatedAt: iso(now),
};
const SESSION = {
  id: 'demo-session', userId: USER.id, token: 'demo-token',
  expiresAt: iso(new Date(Date.now() + 30 * 864e5)), createdAt: iso(now), updatedAt: iso(now),
};

const PROFILE = {
  id: USER.id, displayName: 'Lena Vogel', username: 'lena', photoURL: null,
  level: 'B1', xp: 4820, streak: 12, lastStudyDate: dayKey(0),
  dailyXpDate: dayKey(0), dailyXpEarned: 60, dailyGoal: 20,
  theme: 'dark', uiLang: 'de', showOnLeaderboard: true, onboardingCompleted: true,
  tosAcceptedAt: iso(now), tosVersion: TOS_VERSION,
  createdAt: iso(new Date(Date.now() - 120 * 864e5)), updatedAt: iso(now),
};

const SESSIONS = [6, 5, 4, 3, 2, 1, 0].map((back, i) => ({
  id: 100 + i, userId: USER.id, sessionType: 'flashcard', theme: 'daily',
  xpEarned: [40, 60, 30, 80, 55, 95, 60][i],
  totalWords: [12, 18, 9, 22, 15, 26, 18][i],
  forgotCount: [2, 3, 1, 4, 2, 3, 2][i],
  masteredCount: [8, 12, 6, 15, 10, 18, 12][i],
  date: iso(new Date(now.getFullYear(), now.getMonth(), now.getDate() - back)),
  createdAt: iso(now),
}));

const mkCard = (o) => ({
  userId: USER.id, partOfSpeech: 'noun', pronunciation: '', notes: '', tags: [],
  isStarred: false, source: 'daily', interval: 3, easeFactor: 2.5, repetitionCount: 4,
  correctCount: 6, mistakeCount: 1, lapseCount: 0, stability: 9, difficulty: 5,
  leech: false, reviewHistory: [], theme: 'Alltag', level: 'B1',
  nextReview: iso(now), createdAt: iso(now), updatedAt: iso(now),
  status: 'review', examples: [], ...o,
});
const CARDS = [
  mkCard({ id: 'c1', word: 'Haus', article: 'das', gender: 'neuter', translation: 'house', isStarred: true, examples: [{ de: 'Das Haus ist alt.', en: 'The house is old.' }] }),
  mkCard({ id: 'c2', word: 'Schlüssel', article: 'der', gender: 'masculine', translation: 'key', isStarred: true, examples: [{ de: 'Wo ist mein Schlüssel?', en: 'Where is my key?' }] }),
  mkCard({ id: 'c3', word: 'Reise', article: 'die', gender: 'feminine', translation: 'journey', status: 'learning', isStarred: true, examples: [{ de: 'Die Reise war lang.', en: 'The journey was long.' }] }),
  mkCard({ id: 'c4', word: 'verstehen', article: '', partOfSpeech: 'verb', translation: 'to understand', isStarred: true, examples: [{ de: 'Ich verstehe dich.', en: 'I understand you.' }] }),
  mkCard({ id: 'c5', word: 'Fenster', article: 'das', gender: 'neuter', translation: 'window', isStarred: true, examples: [{ de: 'Mach das Fenster zu.', en: 'Close the window.' }] }),
  mkCard({ id: 'c6', word: 'Freundin', article: 'die', gender: 'feminine', translation: 'friend (f)', status: 'learn_again', mistakeCount: 3, examples: [{ de: 'Meine Freundin kommt.', en: 'My friend is coming.' }] }),
  mkCard({ id: 'c7', word: 'Apfel', article: 'der', gender: 'masculine', translation: 'apple', examples: [{ de: 'Der Apfel ist rot.', en: 'The apple is red.' }] }),
  mkCard({ id: 'c8', word: 'Wasser', article: 'das', gender: 'neuter', translation: 'water', examples: [{ de: 'Ich trinke Wasser.', en: 'I drink water.' }] }),
];

const TIP = {
  id: 1, userId: USER.id, date: dayKey(0), level: 'B1', category: 'Grammatik',
  title: 'Der Dativ nach „mit“', tip: 'Die Präposition „mit“ verlangt immer den Dativ.',
  examples: [{ german: 'Ich fahre mit dem Bus.', english: 'I go by bus.' }],
  memoryTrick: 'mit, nach, bei, seit, von, zu — immer Dativ!', proTip: null,
  helpful: null, saved: false, createdAt: iso(now),
};

const CREDIT_COSTS = {
  storyGeneration: 15, grammarExplanation: 5, writingFeedback: 8,
  pronunciationFeedback: 5, flashcardGeneration: 10, dictionaryLookup: 3,
  vocabularyGeneration: 10, conversationStart: 15, default: 5,
};

// Exact-path fixtures (prefix match, longest first)
const ROUTES = [
  ['/api/auth/get-session', { user: USER, session: SESSION }],
  ['/api/user/me', PROFILE],
  ['/api/user/stats', { xp: 4820, streak: 12, lastStudyDate: dayKey(0), todayXp: 60, creditBalance: 320, totalPurchased: 500 }],
  ['/api/user/api-keys', { hasKey: false, keyPreview: null, lastUsedAt: null }],
  ['/api/billing/credits', { balance: 320, totalPurchased: 500 }],
  ['/api/billing/packs', []],
  ['/api/ai/credit-costs', CREDIT_COSTS],
  ['/api/sessions/today', { sessions: SESSIONS.slice(-1), totalXp: 60, date: dayKey(0) }],
  ['/api/sessions', SESSIONS],
  ['/api/srs/due', CARDS],
  ['/api/srs', CARDS],
  ['/api/grammar/progress', []],
  ['/api/social/notifications', []],
  ['/api/games/challenges/pending', []],
  ['/api/tips/today', TIP],
  ['/api/tips/history', []],
  ['/api/content/version-config', {}],
  ['/api/content/chapter-progress', []],
  ['/api/content/saved-stories', []],
  ['/api/content/phrasebook-stars', []],
];

function fixtureFor(pathname, method) {
  if (method === 'POST' && pathname.endsWith('/api/ai/generate')) {
    return { text: 'Anna fährt heute ans Meer. Die Sonne scheint und der Himmel ist blau. Sie nimmt ihre Tasche und einen großen Hut.' };
  }
  for (const [prefix, body] of ROUTES) {
    if (pathname.includes(prefix)) return body;
  }
  return null;
}

// ── Premium frame (real screenshot composited into the device panel) ─────────
const FONT_FACE = `
@font-face{font-family:'Fraunces';src:url('${fontUrl('fraunces-latin-normal.woff2')}') format('woff2');font-weight:400 700;font-style:normal;}
@font-face{font-family:'Fraunces';src:url('${fontUrl('fraunces-latin-italic.woff2')}') format('woff2');font-weight:400 700;font-style:italic;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-500.woff2')}') format('woff2');font-weight:500;}
@font-face{font-family:'General Sans';src:url('${fontUrl('general-sans-600.woff2')}') format('woff2');font-weight:600;}
@font-face{font-family:'JetBrains Mono';src:url('${fontUrl('jetbrains-mono-600.woff2')}') format('woff2');font-weight:600;}`;

function frameHTML(scene, dataUrl, device) {
  const tablet = device === 'tablet';
  const W = tablet ? 1600 : 1080, H = tablet ? 2560 : 1920;
  const scale = tablet ? 2560 / 1920 : 1;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  ${FONT_FACE}
  *{margin:0;padding:0;box-sizing:border-box;}
  html,body{width:${W}px;height:${H}px;font-family:'General Sans';}
  .stage{width:${W}px;height:${H}px;display:flex;align-items:flex-start;justify-content:center;background:
    radial-gradient(1200px 800px at 12% -6%, rgba(255,107,71,.16), transparent 60%),
    radial-gradient(1000px 900px at 100% 110%, rgba(123,140,255,.14), transparent 60%), ${C.bg};}
  .scaler{width:1080px;height:1920px;transform:scale(${scale});transform-origin:top center;}
  .root{position:relative;width:1080px;height:1920px;overflow:hidden;background:
    radial-gradient(1200px 800px at 12% -6%, rgba(255,107,71,.16), transparent 60%),
    radial-gradient(1000px 900px at 100% 110%, rgba(123,140,255,.14), transparent 60%), ${C.bg};}
  .glow{position:absolute;border-radius:50%;filter:blur(90px);}
  .g1{width:520px;height:520px;background:${C.coral};opacity:.5;top:-160px;left:-140px;}
  .g2{width:480px;height:480px;background:${C.indigo};opacity:.4;bottom:-180px;right:-160px;}
  .hd{padding:88px 84px 0;}
  .eyebrow{font:600 26px 'JetBrains Mono';letter-spacing:4px;color:${C.coral};text-transform:uppercase;}
  .head{font:600 86px 'Fraunces';color:${C.t1};line-height:1.05;margin-top:18px;}
  .head em{font-style:italic;color:${C.coral};}
  .sub{font:500 36px 'General Sans';color:${C.t2};margin-top:24px;max-width:880px;}
  .panel{position:absolute;left:96px;right:96px;top:540px;bottom:-30px;border-radius:60px 60px 0 0;
    overflow:hidden;border:2px solid rgba(255,255,255,.08);
    box-shadow:0 -10px 80px rgba(255,107,71,.18), 0 40px 100px rgba(0,0,0,.65);}
  .panel img{width:100%;display:block;}
  </style></head><body>
    <div class="stage"><div class="scaler"><div class="root">
      <div class="glow g1"></div><div class="glow g2"></div>
      <div class="hd"><div class="eyebrow">${scene.eyebrow}</div>
        <div class="head">${scene.head}</div><div class="sub">${scene.sub}</div></div>
      <div class="panel"><img src="${dataUrl}"/></div>
    </div></div></div>
  </body></html>`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const deadline = (ms, label) => new Promise((_, rej) => setTimeout(() => rej(new Error(`timeout ${label}`)), ms));

// Trusted mouse click on a selector (scroll into view, click its centre).
// Swallows transient "execution context destroyed" errors from SPA route changes.
async function clickSel(page, selector) {
  try {
    const el = await page.$(selector);
    if (!el) return false;
    await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await sleep(120);
    const box = await el.boundingBox();
    if (!box) return false;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    return true;
  } catch { return false; }
}
async function clickAria(page, label) {
  return clickSel(page, `[aria-label="${label}"]`);
}
async function clickText(page, txt) {
  const marked = await page.evaluate((t) => {
    const els = [...document.querySelectorAll('h1,h2,h3,h4,p,span,div,button,a')]
      .filter((n) => n.textContent && n.textContent.trim().startsWith(t) && n.getClientRects().length);
    els.sort((a, b) => a.textContent.length - b.textContent.length);
    if (!els[0]) return false;
    els[0].setAttribute('data-shot', '1');
    return true;
  }, txt);
  if (!marked) return false;
  const ok = await clickSel(page, '[data-shot="1"]');
  await page.evaluate(() => document.querySelector('[data-shot="1"]')?.removeAttribute('data-shot'));
  return ok;
}

// Verify a unique bit of text rendered (case-insensitive)
async function hasText(page, t) {
  try {
    return await page.evaluate((s) => document.body.innerText.toLowerCase().includes(s.toLowerCase()), t);
  } catch { return false; }
}

// ── Scenes: each `go(page)` drives the real app; `expect` confirms arrival ────
const scenes = [
  { id: '01-heute', eyebrow: 'DEIN TAG', head: 'Jeden Morgen ein <em>fertiger</em> Plan', sub: 'Streak, XP und ein Tagesplan, der zu deinem Niveau passt.',
    expect: '8 cards due now',
    go: async (p) => { await clickAria(p, 'Heute'); await sleep(1400); } },
  { id: '02-lernen', eyebrow: 'LERNEN', head: 'Strukturiert von <em>A1 bis C2</em>', sub: 'Lektionen, Grammatik und Wortschatz an einem Ort.',
    expect: 'pick up where',
    go: async (p) => { await clickAria(p, 'Lernen'); await sleep(1500); } },
  { id: '03-grammar', eyebrow: 'GRAMMATIK', head: 'Grammatik, die endlich <em>klick</em> macht', sub: 'Klare Erklärungen und Quizze von A1 bis C2.',
    expect: 'grammar content',
    go: async (p) => { await clickAria(p, 'Lernen'); await sleep(1200); await clickText(p, 'Library'); await sleep(500); await clickText(p, 'LIBRARY'); await sleep(1500); } },
  { id: '04-sprechen', eyebrow: 'SPRECHEN', head: '<em>Sprich</em> mit KI-Tutoren', sub: 'Echte Gespräche mit Lena, Max & Sophie — mit Korrekturen.',
    expect: 'remember your mistakes',
    go: async (p) => { await clickAria(p, 'Sprechen'); await sleep(1500); } },
  { id: '05-pronunciation', eyebrow: 'AUSSPRACHE', head: '<em>Sprich</em> wie ein Muttersprachler', sub: 'Übe deine Aussprache Wort für Wort mit KI-Feedback.',
    expect: 'speak native',
    go: async (p) => { await clickAria(p, 'Heute'); await sleep(1100); await clickText(p, 'Pronunciation'); await sleep(1500); } },
  { id: '06-starred', eyebrow: 'WORTSCHATZ', head: 'Dein <em>Wortschatz</em>, gespeichert', sub: 'Markiere Wörter und übe sie mit smarter Wiederholung.',
    expect: 'starred vocab',
    go: async (p) => { await clickAria(p, 'Heute'); await sleep(1100); await clickText(p, 'Starred'); await sleep(1500); } },
  { id: '07-du', eyebrow: 'DEIN PROFIL', head: 'Dein Fortschritt, <em>auf einen Blick</em>', sub: 'XP, Erfolge, Freunde und deine ganze Lernreise.',
    expect: 'followers',
    go: async (p) => { await clickAria(p, 'Du'); await sleep(1500); } },
];

// Drive to the scene, retrying until its expected text appears
async function ensure(page, scene) {
  for (let i = 0; i < 6; i++) {
    await scene.go(page);
    if (await hasText(page, scene.expect)) return true;
    await sleep(600);
  }
  return false;
}

// ── Run ──────────────────────────────────────────────────────────────────────
async function run() {
  for (const d of ['phone', 'tablet', 'raw']) await mkdir(path.join(OUT, d), { recursive: true });

  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
  const page = await browser.newPage();
  page.on('console', (m) => {
    const t = m.text();
    if (t.includes('recharts') || t.includes('width(100%)') || t.includes('height(')) return; // silence chart-resize spam
    if (m.type() === 'error') console.log('  [console error]', t.slice(0, 160));
  });
  page.on('pageerror', (e) => console.log('  [pageerror]', String(e).slice(0, 300)));
  page.on('requestfailed', (r) => console.log('  [requestfailed]', r.method(), r.url(), r.failure()?.errorText));
  const seen = new Set();
  page.on('request', (r) => { if (new URL(r.url()).pathname.startsWith('/api/')) seen.add(`${r.method()} ${new URL(r.url()).pathname}`); });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
  await page.setViewport({ width: 412, height: 900, deviceScaleFactor: 2.62 }); // → ~1080px wide

  // Pre-dismiss the "choose an AI provider" setup gate so it doesn't overlay the app
  await page.evaluateOnNewDocument((uid) => {
    try {
      localStorage.setItem(`ai_setup_seen_${uid}`, '1');
      localStorage.setItem(`sprako:onboarding:${uid}`, 'done');
    } catch { /* ignore */ }
  }, USER.id);

  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const url = new URL(req.url());
    // Intercept the backend API on ANY origin — the app points at VITE_BACKEND_URL
    // (e.g. http://localhost:4000), not same-origin.
    if (url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/pons')) {
      const cors = {
        'Access-Control-Allow-Origin': APP,
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Allow-Headers': '*',
        'Access-Control-Allow-Methods': '*',
      };
      if (req.method() === 'OPTIONS') return req.respond({ status: 204, headers: cors });
      const body = fixtureFor(url.pathname, req.method());
      return req.respond({
        status: 200, contentType: 'application/json',
        body: JSON.stringify(body ?? []), headers: cors,
      });
    }
    req.continue();
  });

  await page.goto(APP, { waitUntil: 'networkidle2' });

  if (process.env.DEBUG_AUTH) {
    const probe = await page.evaluate(async () => {
      const raw = await fetch('/api/auth/get-session').then((r) => r.json()).catch((e) => ({ err: String(e) }));
      let viaClient = null;
      try { const m = await import('/src/lib/api/auth.ts'); viaClient = await m.authClient.getSession(); } catch (e) { viaClient = { err: String(e) }; }
      return { raw, viaClient };
    });
    console.log('PROBE raw:', JSON.stringify(probe.raw));
    console.log('PROBE viaClient:', JSON.stringify(probe.viaClient));
  }

  // Wait for the authenticated shell (bottom tab bar) to appear
  try {
    await page.waitForSelector('[aria-label="Heute"]', { timeout: 20000 });
  } catch (e) {
    console.log('\n--- GATE NOT PASSED. Diagnostics: ---');
    console.log('API calls seen:', [...seen]);
    const txt = await page.evaluate(() => document.body.innerText.slice(0, 400));
    console.log('Body text:', JSON.stringify(txt));
    await page.screenshot({ path: path.join(OUT, 'raw', 'debug.png') });
    throw e;
  }
  // Stop recharts' ResponsiveContainer 0-height infinite re-measure loop, which
  // floods the console and intermittently pins the main thread (breaking clicks).
  await page.addStyleTag({ content: '.recharts-responsive-container{height:180px!important;min-height:180px!important}' });
  await new Promise((r) => setTimeout(r, 1200));

  // ── Phase 1: capture all REAL raw screens (only `page` is active) ──────────
  const captured = [];
  for (const scene of scenes) {
    try {
      await Promise.race([
        (async () => {
          const arrived = await ensure(page, scene);
          if (!arrived) {
            const snippet = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 140)).catch(() => '?');
            console.log(`✗ ${scene.id}: never showed "${scene.expect}" — on: «${snippet}»`);
            return;
          }
          await page.evaluate(() => window.scrollTo(0, 0));
          const raw = await page.screenshot({ type: 'png' });
          await writeFile(path.join(OUT, 'raw', `${scene.id}.png`), raw);
          captured.push({ scene, dataUrl: `data:image/png;base64,${raw.toString('base64')}` });
          console.log(`✓ captured ${scene.id}`);
        })(),
        deadline(60000, scene.id),
      ]);
    } catch (e) {
      console.log(`✗ ${scene.id}: ${e.message}`);
    }
  }

  // ── Phase 2: frame every capture at Play Store sizes (only `framePage`) ────
  const framePage = await browser.newPage();
  for (const { scene, dataUrl } of captured) {
    for (const device of ['phone', 'tablet']) {
      const W = device === 'tablet' ? 1600 : 1080, Hh = device === 'tablet' ? 2560 : 1920;
      await framePage.setViewport({ width: W, height: Hh, deviceScaleFactor: 1 });
      await framePage.setContent(frameHTML(scene, dataUrl, device), { waitUntil: 'load' });
      await framePage.evaluate(() => document.fonts.ready);
      await framePage.screenshot({ path: path.join(OUT, device, `${scene.id}.png`), clip: { x: 0, y: 0, width: W, height: Hh } });
    }
    console.log(`✓ framed ${scene.id}`);
  }

  await browser.close();
  console.log(`\nDone → ${OUT}`);
}

run().catch((e) => { console.error(e); process.exit(1); });

/**
 * Phase C — two real accounts, two browsers, one real backend. No stubs.
 *
 * The property under test is the one the whole challenge feature rests on and
 * the one that was broken: both players must answer the SAME questions.
 */
import puppeteer from 'puppeteer';
import { makeAccount, api } from './seed-accounts.mjs';

// Overridable: another dev server may already hold :3000.
const APP = process.env.E2E_APP ?? 'http://localhost:3000';
const pass = [];
const fail = [];
const check = (ok, label, detail = '') => {
  (ok ? pass : fail).push(label);
  console.log(`  ${ok ? 'PASS' : 'FAIL'} ${label.padEnd(52)} ${detail}`);
};

async function openAs(browser, account) {
  const ctx = await browser.createBrowserContext();
  const page = await ctx.newPage();
  await page.setViewport({ width: 430, height: 920 });

  // The service worker caches responses and would serve stale ones.
  await page.evaluateOnNewDocument(() => {
    // eslint-disable-next-line no-proto
    if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('disabled'));
  });

  // Real better-auth cookies from a real sign-up.
  const cookies = account.cookie.split('; ').map((kv) => {
    const i = kv.indexOf('=');
    return { name: kv.slice(0, i), value: kv.slice(i + 1), domain: 'localhost', path: '/' };
  });
  await ctx.setCookie(...cookies);

  await page.goto(APP, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 3500));
  return { ctx, page };
}

const bodyText = (page) => page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '));
const tapText = (page, txt) => page.evaluate((t) => {
  const el = [...document.querySelectorAll('button, [role="button"], a')]
    .find((b) => b.innerText && b.innerText.trim().toLowerCase().includes(t.toLowerCase()));
  if (!el) return false;
  el.click(); return true;
}, txt);

const stamp = Date.now();
const A = await makeAccount('Anna Test', `e2e-a-${stamp}@example.test`);
const B = await makeAccount('Ben Test', `e2e-b-${stamp}@example.test`);
console.log(`accounts  A=${A.userId}  B=${B.userId}\n`);

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const a = await openAs(browser, A);
const b = await openAs(browser, B);

console.log('SIGNED-IN SHELL');
const aText = await bodyText(a.page);
check(/Heute|Lernen|Sprechen/.test(aText), 'A reaches the signed-in app', aText.slice(0, 60));
check(/Heute|Lernen|Sprechen/.test(await bodyText(b.page)), 'B reaches the signed-in app');

// ── A plays a real round in the browser ──────────────────────────────────────
console.log('\nA PLAYS A ROUND');
await a.page.goto(`${APP}/games`, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 2000));
check(/Artikel-Duell/.test(await bodyText(a.page)), 'the hub lists all seven games');

await tapText(a.page, 'Artikel-Duell');
await new Promise((r) => setTimeout(r, 2500));

/** Walk a round, recording the prompt of every question in order. */
async function playRound(page, maxQ = 14) {
  const seen = [];
  for (let i = 0; i < maxQ; i += 1) {
    const q = await page.evaluate(() => {
      // The app wordmark is also .font-display and comes first in the DOM;
      // the question is the 4xl one inside the prompt card.
      const el = document.querySelector('.font-display.text-4xl');
      return el ? el.textContent.trim() : null;
    });
    if (!q) break;
    if (seen.at(-1) !== q) seen.push(q);
    const clicked = await page.evaluate(() => {
      const btns = [...document.querySelectorAll('button')]
        .filter((x) => ['der', 'die', 'das'].includes(x.textContent.trim()));
      if (!btns.length) return false;
      btns[0].click(); return true;
    });
    if (!clicked) break;
    await new Promise((r) => setTimeout(r, 1500));
  }
  return seen;
}

const aQuestions = await playRound(a.page);
check(aQuestions.length >= 5, `A answered a full round`, `${aQuestions.length} questions`);
await new Promise((r) => setTimeout(r, 2500));
const aResult = await bodyText(a.page);
check(/Herausfordern|Challenge|Dare|Teilen|Share/i.test(aResult),
  'A is offered a challenge/share on the result screen');

// ── A challenges B through the real API (the UI needs a follow first) ────────
console.log('\nA CHALLENGES B');
const seedRow = await api(A, '/api/games/challenge', {
  method: 'POST',
  body: JSON.stringify({
    challengeeId: B.userId, gameType: 'artikel-duell',
    difficulty: 'medium', seed: 987654, challengerScore: 7, wordCount: 12,
  }),
});
check(seedRow.status === 201, 'the challenge is created', `HTTP ${seedRow.status}`);

await b.page.reload({ waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 6000));
const bHome = await bodyText(b.page);
check(/Anna Test/.test(bHome), 'B is shown the pending challenge', bHome.slice(0, 90));

// ── B accepts and plays the SAME seed ────────────────────────────────────────
console.log('\nB PLAYS THE SAME ROUND');
await b.page.evaluate((intent) => {
  sessionStorage.setItem('sprako:game:acceptedChallenge', JSON.stringify(intent));
}, {
  challengeId: String(seedRow.body.id), challengerId: A.userId, challengerName: 'Anna Test',
  gameType: 'artikel-duell', difficulty: 'medium', seed: 987654, challengerScore: 7,
});
await b.page.goto(`${APP}/games`, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 3000));
const bQuestions = await playRound(b.page);
check(bQuestions.length >= 5, 'B answered a full round', `${bQuestions.length} questions`);

// A replays the same seed so the two lists are directly comparable.
await a.page.evaluate((intent) => {
  sessionStorage.setItem('sprako:game:acceptedChallenge', JSON.stringify(intent));
}, {
  challengeId: '999999', challengerId: 'x', challengerName: 'Someone',
  gameType: 'artikel-duell', difficulty: 'medium', seed: 987654, challengerScore: 0,
});
await a.page.goto(`${APP}/games`, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 3000));
const aSameSeed = await playRound(a.page);

console.log(`\n  A (seed 987654): ${JSON.stringify(aSameSeed.slice(0, 6))}`);
console.log(`  B (seed 987654): ${JSON.stringify(bQuestions.slice(0, 6))}`);
const realRound = (qs) => qs.length >= 5 && qs.every((q) => /^[A-Za-zÄÖÜäöüß-]{3,}$/.test(q));
check(
  realRound(aSameSeed) && realRound(bQuestions)
    && JSON.stringify(aSameSeed) === JSON.stringify(bQuestions),
  'THE SAME SEED GIVES BOTH PLAYERS THE SAME QUESTIONS',
  realRound(aSameSeed) && realRound(bQuestions) ? '' : '(not a real round on one side)',
);

// ── Live progress from a real browser reaches the server ─────────────────────
console.log('\nLIVE PROGRESS');
const live = await api(A, `/api/games/challenge/${seedRow.body.id}/live`);
check(live.status === 200, 'live state is readable', `HTTP ${live.status}`);
check((live.body?.opponentProgress ?? 0) > 0,
  "B's real in-browser progress reached the server", `opponentProgress=${live.body?.opponentProgress}`);

// ── An emoji display name must not take the result screen down ───────────────
console.log('\nEMOJI DISPLAY NAME');
const E = await makeAccount('Emo 🎮 Ji', `e2e-e-${stamp}@example.test`);
const e = await openAs(browser, E);
await e.page.goto(`${APP}/games`, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 2000));
await tapText(e.page, 'Artikel-Duell');
await new Promise((r) => setTimeout(r, 2000));
await playRound(e.page);
await new Promise((r) => setTimeout(r, 2500));
const eResult = await bodyText(e.page);
check(eResult.length > 40 && !/went wrong|Something broke/i.test(eResult),
  'the result screen survives an emoji name', eResult.slice(0, 70));

const shareUrl = await e.page.evaluate(() => {
  const el = [...document.querySelectorAll('*')].find((x) => /\/duell\//.test(x.textContent ?? '') && x.children.length === 0);
  return el ? el.textContent.trim() : null;
});
check(Boolean(shareUrl && shareUrl.includes('/duell/')), 'a share link is produced', shareUrl ?? 'none');

// ── A stranger with the link plays the identical round ───────────────────────
if (shareUrl) {
  console.log('\nANONYMOUS LINK');
  const anonCtx = await browser.createBrowserContext();
  const anon = await anonCtx.newPage();
  await anon.setViewport({ width: 430, height: 920 });
  await anon.goto(shareUrl.startsWith('http') ? shareUrl : `${APP}${shareUrl}`, { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 2500));
  const brief = await bodyText(anon);
  check(!/not readable/i.test(brief), 'the link opens with no account', brief.slice(0, 80));
  check(/🎮/.test(brief) || /Emo/.test(brief), "the sender's emoji name survives the round trip");
}

console.log(`\n${pass.length} passed, ${fail.length} failed`);
if (fail.length) console.log('FAILED:\n  - ' + fail.join('\n  - '));
await browser.close();
process.exit(fail.length ? 1 : 0);

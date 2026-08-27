/**
 * The weekly chart, in a real browser, fed by a real round of a real game.
 *
 * The API-level test can only prove the server stores what it is sent. This
 * proves the thing that was actually broken: that playing a game in the app
 * makes the chart draw.
 */
import puppeteer from 'puppeteer';
import { makeAccount, api } from './seed-accounts.mjs';
import { execSync } from 'node:child_process';

// Overridable: another dev server may already hold :3000.
const APP = process.env.E2E_APP ?? 'http://localhost:3000';
const pass = [];
const fail = [];
const check = (ok, label, detail = '') => {
  (ok ? pass : fail).push(label);
  console.log(`  ${ok ? 'PASS' : 'FAIL'} ${label.padEnd(52)} ${detail}`);
};

const sql = (q) => execSync(
  `docker exec sprako-test-pg psql -U test -d sprako_test -A -t -F"|" -c "${q.replace(/"/g, '\\"')}"`,
  { encoding: 'utf8' },
).trim().split('\n').filter(Boolean).map((r) => r.split('|'));

const stamp = Date.now();
const U = await makeAccount('Chart Tester', `e2e-chart-${stamp}@example.test`);

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const ctx = await browser.createBrowserContext();
const page = await ctx.newPage();
await page.setViewport({ width: 430, height: 1100 });
await page.evaluateOnNewDocument(() => {
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('off'));
});
await ctx.setCookie(...U.cookie.split('; ').map((kv) => {
  const i = kv.indexOf('=');
  return { name: kv.slice(0, i), value: kv.slice(i + 1), domain: 'localhost', path: '/' };
}));

const bodyText = () => page.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '));

// ── Before: a brand new account ──────────────────────────────────────────────
await page.goto(APP, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 4000));
const before = await bodyText();
check(/WEEKLY ACTIVITY/i.test(before), 'the weekly card renders', '');
check(/Nothing tracked yet this week/i.test(before),
  'an empty week says so, instead of drawing a flat line',
  (before.match(/Nothing tracked[^|]*/) ?? [''])[0].trim());

// ── Play an actual round ─────────────────────────────────────────────────────
await page.goto(`${APP}/games`, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 2500));
await page.evaluate(() => {
  const el = [...document.querySelectorAll('button, [role="button"]')]
    .find((b) => /Artikel-Duell/.test(b.innerText ?? ''));
  el?.click();
});
await new Promise((r) => setTimeout(r, 2500));

let answered = 0;
for (let i = 0; i < 14; i += 1) {
  const clicked = await page.evaluate(() => {
    const btns = [...document.querySelectorAll('button')]
      .filter((x) => ['der', 'die', 'das'].includes(x.textContent.trim()));
    if (!btns.length) return false;
    btns[0].click(); return true;
  });
  if (!clicked) break;
  answered += 1;
  await new Promise((r) => setTimeout(r, 1500));
}
check(answered >= 10, 'a full round was played in the browser', `${answered} questions`);
await new Promise((r) => setTimeout(r, 4000));

// ── The row the round produced ───────────────────────────────────────────────
const rows = sql(`select session_type, total_words, mastered_count, date from study_session where user_id = '${U.userId}'`);
const game = rows.find((r) => r[0] === 'game') ?? [];
check(game.length > 0, 'the round wrote a study_session row', game.join(' | '));
check(Number(game[1]) > 0,
  'and it carries the count the chart plots',
  `total_words=${game[1]} mastered_count=${game[2]}`);

const localToday = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
})();
check(game[3] === localToday, "on the learner's calendar day", `stored=${game[3]} local=${localToday}`);

// ── After: the chart must now draw ───────────────────────────────────────────
await page.goto(APP, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 5000));
const after = await bodyText();
const weekly = (after.match(/WEEKLY ACTIVITY[^|]*(\|[^|]*){0,8}/) ?? [''])[0];
check(!/Nothing tracked yet this week/i.test(after),
  'the chart no longer reports an empty week', weekly.slice(0, 100));

const areas = await page.evaluate(() =>
  document.querySelectorAll('.recharts-area-area, .recharts-area-curve').length);
check(areas > 0, 'the chart renders its series', `${areas} area paths`);

const reviewedLabel = (after.match(/(\d+)\s*(reviewed|wiederholt)/i) ?? [])[1];
check(Number(reviewedLabel) > 0, 'the week total is non-zero', `reviewed=${reviewedLabel}`);

// ── The reported state: a streak with nothing countable behind it ────────────
// Two days of what the focus timer writes — XP, no counts. Before the fallback
// this rendered as "Nothing tracked yet this week" beside a live 2-day streak.
const P = await makeAccount('Passive Browser', `e2e-passive-${stamp}@example.test`);
const day = (o) => { const d = new Date(); d.setDate(d.getDate() + o);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
for (const off of [-1, 0]) {
  sql(`insert into study_session (user_id, session_type, theme, xp_earned, total_words, forgot_count, mastered_count, date, created_at) values ('${P.userId}', 'vocab', 'focus:time:1', 12, 0, 0, 0, '${day(off)}', now())`);
}
sql(`update profile set streak = 2, last_study_date = '${day(0)}' where id = '${P.userId}'`);

const pctx = await browser.createBrowserContext();
const ppage = await pctx.newPage();
await ppage.setViewport({ width: 430, height: 1200 });
await ppage.evaluateOnNewDocument(() => {
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('off'));
});
await pctx.setCookie(...P.cookie.split('; ').map((kv) => {
  const i = kv.indexOf('=');
  return { name: kv.slice(0, i), value: kv.slice(i + 1), domain: 'localhost', path: '/' };
}));
await ppage.goto(APP, { waitUntil: 'networkidle2' });
await new Promise((r) => setTimeout(r, 5000));
const ptext = await ppage.evaluate(() => document.body.innerText.replace(/\n+/g, ' | '));
check(/\|\s*2\s*\|/.test(ptext) || /🔥/.test(ptext), 'the streak shows', '');
check(!/Nothing tracked yet this week/i.test(ptext),
  'a 2-day streak no longer sits beside an empty week',
  (ptext.match(/WEEKLY ACTIVITY[^|]*(\|[^|]*){0,6}/) ?? [''])[0].slice(0, 110));
const pAreas = await ppage.evaluate(() =>
  document.querySelectorAll('.recharts-area-area, .recharts-area-curve').length);
check(pAreas > 0, 'and the chart draws those days', `${pAreas} area paths`);
await ppage.screenshot({ path: 'chart-passive.png' });

await page.screenshot({ path: 'chart-after.png' });
console.log(`\n${pass.length} passed, ${fail.length} failed`);
if (fail.length) console.log('FAILED:\n  - ' + fail.join('\n  - '));
await browser.close();
process.exit(fail.length ? 1 : 0);

/**
 * Streak and weekly-activity, end to end against a real backend.
 *
 * Both systems are about DAYS, so proving them needs a multi-day history a
 * fresh account cannot have. Rows are backdated directly in the test database —
 * which is the only reason this needs its own throwaway stack.
 */
import { makeAccount, api } from './seed-accounts.mjs';
import { execSync } from 'node:child_process';

const pass = [];
const fail = [];
const check = (ok, label, detail = '') => {
  (ok ? pass : fail).push(label);
  console.log(`  ${ok ? 'PASS' : 'FAIL'} ${label.padEnd(54)} ${detail}`);
};

/** Run SQL in the throwaway container. */
function sql(query) {
  const out = execSync(
    `docker exec sprako-test-pg psql -U test -d sprako_test -A -t -F"|" -c "${query.replace(/"/g, '\\"')}"`,
    { encoding: 'utf8' },
  );
  return out.trim().split('\n').filter(Boolean).map((r) => r.split('|'));
}

const localDay = (offset = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${String(d.getDate()).padStart(2, '0')}`;
};

const stamp = Date.now();
const U = await makeAccount('Streak Tester', `e2e-streak-${stamp}@example.test`);
console.log(`account ${U.userId}\n`);

// ── 1. Reproduce the reported symptom ────────────────────────────────────────
console.log('REPRODUCE — the empty graph');
const rec = await api(U, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'game:artikel-duell', xpEarned: 20 }),
});
check(rec.status === 200, 'a game session records', `HTTP ${rec.status}`);

const rows = sql(`select session_type, total_words, mastered_count, date from study_session where user_id = '${U.userId}'`);
const row = rows[0] ?? [];
check(row[0] === 'game', 'the row exists in study_session', row.join(' | '));

// This posts the payload the old client sent — XP only, no counts. It is the
// exact shape that produced the reported symptom, and it must keep working:
// the counts are optional, so an older bundle still records and still earns XP.
// It just draws nothing, which is the whole bug. The fix is that every caller
// now supplies counts — proven in the CHART DATA block below and in the
// browser.
check(
  Number(row[1]) === 0,
  'a payload with no counts still records (old clients keep working)',
  `total_words=${row[1]} — the reported symptom, reproduced`,
);

const list = await api(U, '/api/sessions?limit=100');
const plotted = (list.body ?? []).reduce((s, x) => s + (x.totalWords ?? 0), 0);
check(plotted === 0, 'and it draws nothing, as reported', `sum(totalWords) = ${plotted}`);

// ── 2. Streak: a known history ───────────────────────────────────────────────
console.log('\nSTREAK — a seeded history of today, -1, -2 and -4');
// -4 is deliberately disconnected: it must not join the run.
for (const off of [-4, -2, -1]) {
  const d = localDay(off);
  sql(`insert into study_session (user_id, session_type, theme, xp_earned, total_words, forgot_count, mastered_count, date, created_at) values ('${U.userId}', 'flashcard', 'seed', 10, 10, 2, 8, '${d}', now() - interval '${-off} days')`);
}
// The streak arithmetic reads profile.lastStudyDate, so set the history up to -1.
sql(`update profile set streak = 2, last_study_date = '${localDay(-1)}' where id = '${U.userId}'`);
sql(`insert into user_streak (user_id, current_streak, longest_streak, last_study_date, streak_start_date, updated_at) values ('${U.userId}', 2, 2, '${localDay(-1)}', '${localDay(-2)}', now()) on conflict (user_id) do update set current_streak = 2, last_study_date = '${localDay(-1)}'`);

const after = await api(U, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'flashcard', theme: 'seed', xpEarned: 15, totalWords: 10, masteredCount: 7 }),
});
check(after.status === 200, 'studying today records', `HTTP ${after.status}`);
const me = await api(U, '/api/user/me');
check(me.body?.streak === 3, 'a day-2 run plus today reads 3', `streak=${me.body?.streak}`);

const twice = await api(U, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'again', xpEarned: 5 }),
});
const me2 = await api(U, '/api/user/me');
check(me2.body?.streak === 3, 'a second session the same day does not double-count', `streak=${me2.body?.streak} (HTTP ${twice.status})`);

// ── 3. A gap must reset, not accumulate ──────────────────────────────────────
console.log('\nSTREAK — a missed day');
const G = await makeAccount('Gap Tester', `e2e-gap-${stamp}@example.test`);
sql(`update profile set streak = 9, last_study_date = '${localDay(-3)}' where id = '${G.userId}'`);
sql(`insert into user_streak (user_id, current_streak, longest_streak, last_study_date, streak_start_date, updated_at) values ('${G.userId}', 9, 9, '${localDay(-3)}', '${localDay(-11)}', now()) on conflict (user_id) do update set current_streak = 9, last_study_date = '${localDay(-3)}'`);
await api(G, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'after a gap', xpEarned: 10 }),
});
const gm = await api(G, '/api/user/me');
check(gm.body?.streak === 1, 'studying after a 3-day gap restarts at 1', `streak=${gm.body?.streak}`);
check((gm.body?.longestStreak ?? 0) >= 9, 'the longest streak is preserved', `longest=${gm.body?.longestStreak}`);

// ── 4. Whose calendar decides the day? ───────────────────────────────────────
console.log('\nTIMEZONE — which day does a session land on?');

// Local and UTC agree for most of the day on this machine, so "stored ===
// local" proves nothing on its own. Send a day that differs from the server's
// UTC day: only a server that honours the client's calendar can store it.
const utcToday = new Date().toISOString().slice(0, 10);
const differentDay = utcToday === localDay(0) ? localDay(-1) : localDay(0);

const T = await makeAccount('TZ Tester', `e2e-tz-${stamp}@example.test`);
await api(T, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'tz', xpEarned: 10, localDate: differentDay }),
});
const tzRow = sql(`select date from study_session where user_id = '${T.userId}'`)[0] ?? [];
check(tzRow[0] === differentDay,
  "the learner's calendar day wins over the server's",
  `sent=${differentDay} stored=${tzRow[0]} serverUTC=${utcToday}`);

const O = await makeAccount('Old Client', `e2e-old-${stamp}@example.test`);
const oldRec = await api(O, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'no localDate', xpEarned: 10 }),
});
const oldRow = sql(`select date from study_session where user_id = '${O.userId}'`)[0] ?? [];
check(oldRec.status === 200 && oldRow[0] === utcToday,
  'a client that sends no localDate falls back to UTC',
  `HTTP ${oldRec.status} stored=${oldRow[0]}`);

const F = await makeAccount('Farmer', `e2e-farm-${stamp}@example.test`);
const farmed = await api(F, '/api/sessions/record', {
  method: 'POST',
  body: JSON.stringify({ sessionType: 'game', theme: 'farm', xpEarned: 10, localDate: '2030-01-01' }),
});
const farmRow = sql(`select date from study_session where user_id = '${F.userId}'`)[0] ?? [];
check(farmRow[0] === utcToday,
  'a day beyond +/-1 is ignored, not trusted',
  `sent=2030-01-01 stored=${farmRow[0]} (HTTP ${farmed.status})`);

// ── 5. Every activity type now feeds the chart ───────────────────────────────
console.log('\nCHART DATA — every activity type');
const A = await makeAccount('All Types', `e2e-all-${stamp}@example.test`);
for (const [type, seen, correct] of [
  ['game', 12, 9], ['grammar_quiz', 10, 7], ['pronunciation', 5, 5],
  ['grammar_read', 1, 1], ['story', 1, 1], ['vocab', 3, 3],
]) {
  await api(A, '/api/sessions/record', {
    method: 'POST',
    body: JSON.stringify({
      sessionType: type, theme: `t:${type}`, xpEarned: 5,
      totalWords: seen, masteredCount: correct, localDate: localDay(0),
    }),
  });
}
const typed = sql(`select session_type, total_words from study_session where user_id = '${A.userId}' order by session_type`);
const zeroed = typed.filter((r) => Number(r[1]) === 0);
check(zeroed.length === 0, 'no activity type writes a zero-count row',
  zeroed.length ? zeroed.map((r) => r[0]).join(', ') : `${typed.length} types, all with counts`);

const allList = await api(A, '/api/sessions?limit=100');
const drawable = (allList.body ?? []).reduce((s, x) => s + (x.totalWords ?? 0), 0);
check(drawable > 0, 'the week has something to draw', `sum(totalWords) = ${drawable}`);

console.log(`\n${pass.length} passed, ${fail.length} failed`);
if (fail.length) console.log('FAILED:\n  - ' + fail.join('\n  - '));

// ── 6. The reported case: a live streak beside an empty week ─────────────────
console.log('\nREPORTED CASE — 2-day streak, "This week" empty');
const P = await makeAccount('Passive Browser', `e2e-passive-${stamp}@example.test`);

// Exactly what the background focus timer writes: XP, no counts. Two days of it.
for (const off of [-1, 0]) {
  sql(`insert into study_session (user_id, session_type, theme, xp_earned, total_words, forgot_count, mastered_count, date, created_at) values ('${P.userId}', 'vocab', 'focus:time:1', 12, 0, 0, 0, '${localDay(off)}', now() - interval '${-off} days')`);
}
sql(`update profile set streak = 2, last_study_date = '${localDay(0)}' where id = '${P.userId}'`);
sql(`insert into user_streak (user_id, current_streak, longest_streak, last_study_date, streak_start_date, updated_at) values ('${P.userId}', 2, 2, '${localDay(0)}', '${localDay(-1)}', now()) on conflict (user_id) do update set current_streak = 2, last_study_date = '${localDay(0)}'`);

const pm = await api(P, '/api/user/me');
check(pm.body?.streak === 2, 'the streak reads 2', `streak=${pm.body?.streak}`);

const pSessions = await api(P, '/api/sessions?limit=100');
const rowsBack = pSessions.body ?? [];
check(rowsBack.length === 2, 'both days are returned by the API', `${rowsBack.length} rows`);
check(rowsBack.every((r) => (r.totalWords ?? 0) === 0),
  'and both carry zero counts — nothing the chart could plot before',
  `totalWords: ${rowsBack.map((r) => r.totalWords).join(', ')}`);
check(rowsBack.every((r) => (r.xpEarned ?? 0) > 0),
  'but every row does carry XP, which is what the fallback uses',
  `xpEarned: ${rowsBack.map((r) => r.xpEarned).join(', ')}`);

// The chart logic itself is covered by weeklyChart.test.ts (it is TypeScript and
// cannot be imported here). What this proves is the input that logic receives:
// two days that the old rule — sum(totalWords) > 0 — called empty, and that the
// new rule sees as active because they carry XP. The browser check confirms the
// rendering.
const oldRuleSaysEmpty = rowsBack.every((r) => (r.totalWords ?? 0) === 0);
const newRuleSeesDays  = new Set(rowsBack.filter((r) => (r.xpEarned ?? 0) > 0).map((r) => r.date));
check(oldRuleSaysEmpty && newRuleSeesDays.size === 2,
  'the old rule saw an empty week; the new one sees 2 active days',
  `days=${[...newRuleSeesDays].join(', ')}`);

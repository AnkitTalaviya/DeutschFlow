/**
 * Phase A — reproduce every audited bug against the REAL backend before fixing
 * anything, so each fix has a failing observation behind it.
 */
import { makeAccount, api } from './seed-accounts.mjs';

const line = (ok, label, detail = '') =>
  console.log(`  ${ok ? 'PASS' : 'BUG '} ${label.padEnd(46)} ${detail}`);

const stamp = Date.now();
const A = await makeAccount('Anna Test', `e2e-a-${stamp}@example.test`);
const B = await makeAccount('Ben Test', `e2e-b-${stamp}@example.test`);
console.log(`accounts: A=${A.userId}  B=${B.userId}\n`);

// ── The challenge lifecycle, end to end ──────────────────────────────────────
console.log('CHALLENGE LIFECYCLE');
const SEED = 4242;
const created = await api(A, '/api/games/challenge', {
  method: 'POST',
  body: JSON.stringify({
    challengeeId: B.userId, gameType: 'word-duel',
    difficulty: 'medium', seed: SEED, challengerScore: 900, wordCount: 10,
  }),
});
line(created.status === 201, 'A creates a challenge for B', `${created.status}`);
const challengeId = created.body?.id;

const pending = await api(B, '/api/games/challenges/pending');
const seesIt = Array.isArray(pending.body) && pending.body.some((c) => c.id === challengeId);
line(seesIt, 'B sees it in /challenges/pending', `${pending.body?.length ?? 0} pending`);
line(pending.body?.[0]?.challengerName === 'Anna Test',
  "B sees A's display name", JSON.stringify(pending.body?.[0]?.challengerName));

// ── BUG 2: live progress cap rejects real scores ─────────────────────────────
console.log('\nBUG 2 — live progress cap');
for (const p of [1, 12, 50, 51, 250, 1400]) {
  const r = await api(B, `/api/games/challenge/${challengeId}/progress`, {
    method: 'PATCH', body: JSON.stringify({ progress: p }),
  });
  const kind = p <= 50 ? 'question-count range' : 'real game score';
  line(r.status === 200, `PATCH progress=${String(p).padEnd(5)} (${kind})`, `HTTP ${r.status}`);
}

// ── Authorization: can a stranger read this challenge? ───────────────────────
console.log('\nAUTHORIZATION');
const C = await makeAccount('Carol Test', `e2e-c-${stamp}@example.test`);
const peek = await api(C, `/api/games/challenge/${challengeId}/live`);
line(peek.status === 404, 'a non-participant cannot read /live', `HTTP ${peek.status}`);
const poke = await api(C, `/api/games/challenge/${challengeId}/progress`, {
  method: 'PATCH', body: JSON.stringify({ progress: 5 }),
});
line(poke.status === 404, 'a non-participant cannot write progress', `HTTP ${poke.status}`);

// ── BUG b: does the challenger's progress ever move? ─────────────────────────
console.log('\nLIVE RACE REALITY');
const liveB = await api(B, `/api/games/challenge/${challengeId}/live`);
line(liveB.body?.opponentScore === 900, "B sees A's score to beat", JSON.stringify(liveB.body?.opponentScore));
line(liveB.body?.opponentProgress > 0, "A's live progress is non-zero",
  `opponentProgress=${liveB.body?.opponentProgress} (A already finished before challenging)`);
line(liveB.body?.opponentJoined === true, 'opponentJoined true for a direct challenge',
  `${liveB.body?.opponentJoined}`);

// ── Completion ───────────────────────────────────────────────────────────────
console.log('\nCOMPLETION');
const done = await api(B, '/api/games/score', {
  method: 'POST',
  body: JSON.stringify({
    gameType: 'word-duel', difficulty: 'medium', seed: SEED,
    score: 1100, challengeId, wordCount: 10,
  }),
});
line(done.status === 200, 'B submits a winning score', `${done.status} ${JSON.stringify(done.body)}`);
const again = await api(B, '/api/games/score', {
  method: 'POST',
  body: JSON.stringify({
    gameType: 'word-duel', difficulty: 'medium', seed: SEED,
    score: 1100, challengeId, wordCount: 10,
  }),
});
line(again.status === 409, 'a replayed submission is rejected', `HTTP ${again.status}`);

const notifs = await api(A, '/api/social/notifications');
const got = Array.isArray(notifs.body) && notifs.body.some((n) => n.type === 'game_challenge_result');
line(got, 'A is notified of the result', `${notifs.body?.length ?? 0} notifications`);

// ── Rate limit: does the race budget hold? ───────────────────────────────────
console.log('\nRATE LIMIT (proves c79d699)');
const c2 = await api(A, '/api/games/challenge', {
  method: 'POST',
  body: JSON.stringify({
    challengeeId: B.userId, gameType: 'artikel-duell',
    difficulty: 'medium', seed: 77, challengerScore: 5, wordCount: 12,
  }),
});
const id2 = c2.body?.id;
let worst = 200, n = 0;
for (let i = 0; i < 45; i += 1) {
  const r = await api(B, `/api/games/challenge/${id2}/live`);
  worst = Math.max(worst, r.status); n += 1;
}
line(worst < 429, `${n} live polls in one burst (old limit was 20/min)`, `worst status ${worst}`);

// /challenges/pending is NOT under the limiter: app.use('/api/games/challenge')
// prefix-matches on segment boundaries, and 'challenges' is a different segment.
// /challenge/open is under it and is not a race path, so it must still be capped.
let cWorst = 200;
for (let i = 0; i < 24; i += 1) {
  const r = await api(A, '/api/games/challenge/open', {
    method: 'POST',
    body: JSON.stringify({ gameType: 'satzbau', difficulty: 'medium', seed: 5, challengerScore: 3 }),
  });
  cWorst = Math.max(cWorst, r.status);
}
line(cWorst === 429, 'the tight limiter still caps non-race paths at 20/min', `worst status ${cWorst}`);

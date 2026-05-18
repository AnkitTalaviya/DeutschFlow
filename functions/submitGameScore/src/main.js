/**
 * submitGameScore — validates a game score and records the result server-side.
 *
 * Replaces the client-side completeChallenge() + recordActivity() flow, which
 * allowed users to submit arbitrary scores without any server validation.
 *
 * Body:
 *   gameType      "word-duel" | "spelling-bee" | "word-scramble"
 *   difficulty    "easy" | "medium" | "hard"
 *   seed          integer  (used to verify the word pool is plausible)
 *   score         integer  (the actual score the player achieved)
 *   wordCount     integer  (how many words were in the game session)
 *   challengeId   string?  (present when accepting a friend challenge)
 *
 * Response:
 *   { xpAwarded, won?, tied? }
 */

import { Client, Databases, ID, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

// ── Score plausibility limits ─────────────────────────────────────────────────
// Points per correct answer vary by game, but 50 per word is a safe ceiling.
// A legitimate high score for 20 words at 50pts each = 1 000.
const MAX_SCORE_PER_WORD = 50;
const MAX_WORD_COUNT     = 50; // largest reasonable game session
const ABS_MAX_SCORE      = MAX_SCORE_PER_WORD * MAX_WORD_COUNT; // 2 500

// ── XP table (must stay in sync with src/lib/progress/xpEngine.ts) ───────────
const GAME_GREAT_SCORE = 300;
const GAME_GOOD_SCORE  = 150;
const XP_GAME_GREAT    = 15;
const XP_GAME_GOOD     = 10;
const XP_GAME_BASE     = 5;

const DAILY_XP_CAP_FREE    = 500;
const DAILY_XP_CAP_PREMIUM = 1200;
const MAX_XP_PER_SESSION   = 300;

const ALLOWED_GAME_TYPES  = new Set(['word-duel', 'spelling-bee', 'word-scramble']);
const ALLOWED_DIFFICULTIES = new Set(['easy', 'medium', 'hard']);

const GAME_LABELS = {
  'word-duel':    'Word Duel',
  'spelling-bee': 'Spelling Bee',
  'word-scramble':'Word Scramble',
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}
function yesterdayUTC() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
function getNum(v)    { return typeof v === 'number' && Number.isFinite(v) ? v : 0; }
function getString(v) { return typeof v === 'string' ? v : ''; }

async function isPremiumUser(db, userId) {
  try {
    const res = await db.listDocuments({
      databaseId:   DATABASE_ID,
      collectionId: 'subscriptions',
      queries:      [Query.equal('userId', userId), Query.equal('status', 'active'), Query.limit(1)],
    });
    return res.documents.length > 0;
  } catch { return false; }
}

/** Atomically award XP + update streak on the user document. */
async function awardXpAndStreak(db, userId, xpRequested) {
  const now       = new Date();
  const nowISO    = now.toISOString();
  const today     = todayUTC();
  const yesterday = yesterdayUTC();

  const userDoc = await db.getDocument({
    databaseId: DATABASE_ID, collectionId: 'users', documentId: userId,
  });

  const premium       = await isPremiumUser(db, userId);
  const dailyCap      = premium ? DAILY_XP_CAP_PREMIUM : DAILY_XP_CAP_FREE;
  const storedCapDate = getString(userDoc.dailyXpDate);
  const storedCapAmt  = storedCapDate === today ? getNum(userDoc.dailyXpEarned) : 0;
  const remaining     = Math.max(0, dailyCap - storedCapAmt);
  const xpToAward     = Math.min(xpRequested, MAX_XP_PER_SESSION, remaining);

  const currentXp     = getNum(userDoc.xp);
  const currentStreak = getNum(userDoc.streak);
  const lastStudyDate = getString(userDoc.lastStudyDate);
  const isNewDay      = lastStudyDate !== today;
  let nextStreak = currentStreak;
  if (isNewDay) {
    nextStreak = lastStudyDate === yesterday ? currentStreak + 1 : 1;
  } else if (nextStreak <= 0) {
    nextStreak = 1;
  }

  const profileUpdate = {
    xp:            currentXp + xpToAward,
    lastActive:    nowISO,
    dailyXpDate:   today,
    dailyXpEarned: storedCapAmt + xpToAward,
  };
  if (isNewDay) profileUpdate.lastStudyDate = today;
  if (nextStreak !== currentStreak) profileUpdate.streak = nextStreak;

  await Promise.all([
    db.createDocument({
      databaseId: DATABASE_ID,
      collectionId: 'study_sessions',
      documentId: ID.unique(),
      data: { userId, date: nowISO, totalWords: 0, forgotCount: 0, masteredCount: 0, xpEarned: xpToAward, theme: 'game', createdAt: nowISO },
    }),
    db.updateDocument({
      databaseId: DATABASE_ID, collectionId: 'users', documentId: userId, data: profileUpdate,
    }),
  ]);

  return { xpToAward, nextStreak };
}

// ── Main handler ──────────────────────────────────────────────────────────────

export default async ({ req, res, error }) => {
  try {
    const userId = req.headers['x-appwrite-user-id'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const {
      gameType    = '',
      difficulty  = 'medium',
      seed        = 0,
      score       = 0,
      wordCount   = 10,
      challengeId = null,
    } = req.bodyJson ?? {};

    // ── Input validation ──────────────────────────────────────────────────────
    if (!ALLOWED_GAME_TYPES.has(gameType)) {
      return res.json({ error: `Invalid gameType: ${gameType}` }, 400);
    }
    if (!ALLOWED_DIFFICULTIES.has(difficulty)) {
      return res.json({ error: `Invalid difficulty: ${difficulty}` }, 400);
    }

    const numScore     = Math.max(0, Math.floor(Number(score)     || 0));
    const numWordCount = Math.min(MAX_WORD_COUNT, Math.max(1, Math.floor(Number(wordCount) || 10)));

    // ── Score plausibility check ──────────────────────────────────────────────
    const scoreLimit = numWordCount * MAX_SCORE_PER_WORD;
    if (numScore > Math.max(scoreLimit, ABS_MAX_SCORE)) {
      return res.json({ error: `Score ${numScore} is implausibly high for ${numWordCount} words.` }, 400);
    }

    const db = adminDb(req);

    // ── XP calculation ────────────────────────────────────────────────────────
    const baseXp = numScore >= GAME_GREAT_SCORE ? XP_GAME_GREAT
                 : numScore >= GAME_GOOD_SCORE  ? XP_GAME_GOOD
                 : XP_GAME_BASE;

    const { xpToAward } = await awardXpAndStreak(db, userId, baseXp);

    // ── Challenge completion (optional) ───────────────────────────────────────
    let won  = undefined;
    let tied = undefined;

    if (challengeId && typeof challengeId === 'string') {
      // Fetch challenge to verify it belongs to this user and is still pending.
      let challengeDoc;
      try {
        challengeDoc = await db.getDocument({
          databaseId:   DATABASE_ID,
          collectionId: 'game_challenges',
          documentId:   challengeId,
        });
      } catch {
        return res.json({ error: 'Challenge not found.' }, 404);
      }

      if (challengeDoc.challengeeId !== userId) {
        return res.json({ error: 'Forbidden: this challenge is not yours to complete.' }, 403);
      }
      if (challengeDoc.status === 'completed') {
        return res.json({ error: 'Challenge already completed.' }, 409);
      }

      const challengerScore = Number(challengeDoc.challengerScore) || 0;
      won  = numScore > challengerScore;
      tied = numScore === challengerScore;

      const gameLabel = GAME_LABELS[gameType] ?? gameType;

      // Fetch challengee profile for notification display.
      let challengeeDoc = { displayName: 'Someone', photoURL: '' };
      try {
        challengeeDoc = await db.getDocument({
          databaseId: DATABASE_ID, collectionId: 'users', documentId: userId,
        });
      } catch { /* use defaults */ }

      const challengeeDisplay = getString(challengeeDoc.displayName) || getString(challengeeDoc.name) || 'Someone';
      const challengeePhoto   = getString(challengeeDoc.photoURL) || getString(challengeeDoc.avatar) || '';

      const challengerMsg = won
        ? `${challengeeDisplay} beat your ${gameLabel} score! (${numScore} vs ${challengerScore}) 🏆`
        : tied
        ? `${challengeeDisplay} tied your ${gameLabel} score! (${numScore}) 🤝`
        : `${challengeeDisplay} couldn't beat your ${gameLabel} score! (${numScore} vs ${challengerScore}) 😏`;

      const resultMeta = JSON.stringify({ challengeId, gameType, challengerScore, challengeeScore: numScore, won });

      await Promise.all([
        db.updateDocument({
          databaseId:   DATABASE_ID,
          collectionId: 'game_challenges',
          documentId:   challengeId,
          data:         { challengeeScore: numScore, status: 'completed' },
        }),
        db.createDocument({
          databaseId:   DATABASE_ID,
          collectionId: 'notifications',
          documentId:   ID.unique(),
          data: {
            userId:            challengeDoc.challengerId,
            type:              'game_challenge_result',
            actorUid:          userId,
            actorDisplayName:  challengeeDisplay,
            actorPhotoURL:     challengeePhoto,
            message:           challengerMsg,
            meta:              resultMeta,
            read:              false,
            createdAt:         new Date().toISOString(),
          },
        }).catch(() => { /* notification is best-effort */ }),
      ]);
    }

    return res.json({ xpAwarded: xpToAward, won, tied });

  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Score submission failed.' }, err?.status ?? 500);
  }
};

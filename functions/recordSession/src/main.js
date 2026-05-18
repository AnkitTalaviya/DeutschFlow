/**
 * recordSession — unified session completion endpoint.
 *
 * Replaces the frontend's recordFlashcardStudyCompletion() + recordActivity(),
 * moving XP caps, streak logic, and study session writes to the server so they
 * cannot be bypassed by clearing localStorage or forging client-side state.
 *
 * Body:
 *   sessionType  "flashcard" | "grammar_quiz" | "grammar_read" |
 *                "story" | "game" | "pronunciation" | "vocab"
 *   theme        string  (topic title, game type, etc.)
 *   xpEarned     number  (computed by front-end; server caps it)
 *   totalWords   number? (flashcard sessions)
 *   forgotCount  number?
 *   masteredCount number?
 *   sessionWords  [{word, translation}]?  (stored in user.todayWords)
 *
 * Response:
 *   { xpAwarded, newStreak, dailyXpTotal, dailyCap }
 */

import { Client, Databases, ID, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

// ── Daily XP caps (must stay in sync with src/lib/progress/xpEngine.ts) ──────
const DAILY_XP_CAP_FREE    = 500;
const DAILY_XP_CAP_PREMIUM = 1200;

// Per-session XP ceiling — prevents a single call from granting an unreasonable amount.
// Set generous so legitimate long study sessions aren't penalised.
const MAX_XP_PER_SESSION = 300;

// ── Allowed session types ─────────────────────────────────────────────────────
const ALLOWED_SESSION_TYPES = new Set([
  'flashcard', 'grammar_quiz', 'grammar_read',
  'story', 'game', 'pronunciation', 'vocab',
]);

// ── Helpers ───────────────────────────────────────────────────────────────────

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

/** Return today's date as YYYY-MM-DD in UTC (consistent server-side). */
function todayUTC() {
  return new Date().toISOString().slice(0, 10);
}

/** Return yesterday's date as YYYY-MM-DD in UTC. */
function yesterdayUTC() {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

function getNum(v) {
  return typeof v === 'number' && Number.isFinite(v) ? v : 0;
}

function getString(v) {
  return typeof v === 'string' ? v : '';
}

/** Check whether the user has an active premium subscription. */
async function isPremiumUser(db, userId) {
  try {
    const res = await db.listDocuments({
      databaseId: DATABASE_ID,
      collectionId: 'subscriptions',
      queries: [
        Query.equal('userId', userId),
        Query.equal('status', 'active'),
        Query.limit(1),
      ],
    });
    return res.documents.length > 0;
  } catch {
    return false; // safe default
  }
}

// ── Main handler ──────────────────────────────────────────────────────────────

export default async ({ req, res, error }) => {
  try {
    const userId = req.headers['x-appwrite-user-id'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const body = req.bodyJson ?? {};
    const {
      sessionType    = 'flashcard',
      theme          = '',
      xpEarned: rawXp = 0,
      totalWords     = 0,
      forgotCount    = 0,
      masteredCount  = 0,
      sessionWords   = [],
    } = body;

    // ── Input validation ──────────────────────────────────────────────────────
    if (!ALLOWED_SESSION_TYPES.has(sessionType)) {
      return res.json({ error: `Invalid sessionType: ${sessionType}` }, 400);
    }
    const requestedXp = Math.max(0, Math.floor(Number(rawXp) || 0));
    if (requestedXp <= 0) {
      // Nothing to record — return early without touching the DB.
      return res.json({ xpAwarded: 0, newStreak: 0, dailyXpTotal: 0, dailyCap: DAILY_XP_CAP_FREE });
    }

    const db = adminDb(req);
    const now = new Date();
    const nowISO = now.toISOString();
    const today = todayUTC();
    const yesterday = yesterdayUTC();

    // ── Fetch user document ───────────────────────────────────────────────────
    const userDoc = await db.getDocument({
      databaseId: DATABASE_ID,
      collectionId: 'users',
      documentId: userId,
    });

    const currentXp     = getNum(userDoc.xp);
    const currentStreak = getNum(userDoc.streak);
    const lastStudyDate = getString(userDoc.lastStudyDate);

    // ── Daily XP cap (server-side) ────────────────────────────────────────────
    // We store dailyXpDate + dailyXpEarned on the user doc to track today's usage.
    // If the stored date != today, reset the counter (new day).
    const premium         = await isPremiumUser(db, userId);
    const dailyCap        = premium ? DAILY_XP_CAP_PREMIUM : DAILY_XP_CAP_FREE;
    const storedCapDate   = getString(userDoc.dailyXpDate);
    const storedCapAmount = storedCapDate === today ? getNum(userDoc.dailyXpEarned) : 0;
    const remaining       = Math.max(0, dailyCap - storedCapAmount);

    if (remaining <= 0) {
      return res.json({
        xpAwarded:    0,
        newStreak:    currentStreak,
        dailyXpTotal: storedCapAmount,
        dailyCap,
        message:      'Daily XP cap reached.',
      });
    }

    // Clamp to session max AND remaining daily allowance.
    const xpToAward = Math.min(requestedXp, MAX_XP_PER_SESSION, remaining);

    // ── Streak logic (server timestamp, no localStorage) ─────────────────────
    const isNewDay = lastStudyDate !== today;
    let nextStreak = currentStreak;
    if (isNewDay) {
      nextStreak = lastStudyDate === yesterday ? currentStreak + 1 : 1;
    } else if (nextStreak <= 0) {
      nextStreak = 1;
    }

    // ── Build user profile update ─────────────────────────────────────────────
    const profileUpdate = {
      xp:            currentXp + xpToAward,
      lastActive:    nowISO,
      dailyXpDate:   today,
      dailyXpEarned: storedCapAmount + xpToAward,
    };
    if (isNewDay) profileUpdate.lastStudyDate = today;
    if (nextStreak !== currentStreak) profileUpdate.streak = nextStreak;

    // todayWords: merge session words into the rolling 50-word list.
    if (Array.isArray(sessionWords) && sessionWords.length > 0) {
      let existing = [];
      try { existing = JSON.parse(userDoc.todayWords || '[]'); } catch { existing = []; }
      const merged = isNewDay
        ? sessionWords.slice(0, 50)
        : [...existing, ...sessionWords].slice(-50);
      profileUpdate.todayWords = JSON.stringify(merged);
    }

    // ── Write study session + user profile in parallel ────────────────────────
    await Promise.all([
      db.createDocument({
        databaseId: DATABASE_ID,
        collectionId: 'study_sessions',
        documentId: ID.unique(),
        data: {
          userId,
          date: nowISO,
          totalWords:    Math.max(0, Math.floor(Number(totalWords) || 0)),
          forgotCount:   Math.max(0, Math.floor(Number(forgotCount) || 0)),
          masteredCount: Math.max(0, Math.floor(Number(masteredCount) || 0)),
          xpEarned:      xpToAward,
          theme:         String(theme).slice(0, 255),
          createdAt:     nowISO,
        },
      }),
      db.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: 'users',
        documentId: userId,
        data: profileUpdate,
      }),
    ]);

    return res.json({
      xpAwarded:    xpToAward,
      newStreak:    nextStreak,
      dailyXpTotal: storedCapAmount + xpToAward,
      dailyCap,
    });

  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'Session recording failed.' }, err?.status ?? 500);
  }
};

import { Router } from 'express';
import { and, count, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { gameChallenge, notification, profile } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import rateLimit from 'express-rate-limit';
import { RedisRateLimitStore } from '../lib/redis-rate-limit-store.js';
import { randomBytes } from 'node:crypto';

const router = Router();

// Kept in step with src/lib/games/gameTypes.ts. Three new games shipped to the
// client before this list grew, which would have made every challenge for them
// fail validation with a 400.
const GAME_TYPES = [
  'word-duel', 'spelling-bee', 'word-scramble',
  'artikel-duell', 'plural-meister', 'wortsuche', 'satzbau',
  'satzluecke', 'sortierduell', 'praepositionsjagd', 'paarjagd', 'trendpfeil',
] as const;
// CEFR levels, plus the three names they replaced: a challenge stored before
// the change still has to validate, and a link from an older build still
// arrives with 'medium'. game_challenge.difficulty is a text column, so this
// needs no migration.
const DIFFICULTIES = [
  'A1', 'A2', 'B1', 'B2', 'C1', 'C2',
  'easy', 'medium', 'hard',
] as const;
const GAME_LABELS: Record<string, string> = {
  'word-duel':      'Word Duel',
  'spelling-bee':   'Spelling Bee',
  'word-scramble':  'Word Scramble',
  'artikel-duell':  'Artikel-Duell',
  'plural-meister': 'Plural-Meister',
  'wortsuche':      'Wortsuche',
  'satzbau':        'Satzbau',
  'satzluecke':     'Satzlücke',
  'sortierduell':   'Sortierduell',
  'praepositionsjagd': 'Präpositionsjagd',
  'paarjagd':       'Paarjagd',
  'trendpfeil':     'Trendpfeil',
};
const MAX_SCORE_PER_WORD  = 300;  // games award 100-125 base + time bonus per word
const MAX_WORD_COUNT      = 50;
const MAX_PENDING_CHALLENGES = 3;

const OpenSchema = z.object({
  gameType:        z.enum(GAME_TYPES),
  difficulty:      z.enum(DIFFICULTIES),
  seed:            z.number().int().min(0).max(999_999),
  challengerScore: z.number().int().min(0),
  wordCount:       z.number().int().min(1).max(MAX_WORD_COUNT),
});

// ── GET /api/games/challenges/pending — incoming challenges ───────────────────

router.get('/challenges/pending', requireAuth, async (req, res) => {
  try {
    const rows = await db
      .select({
        id:              gameChallenge.id,
        challengerId:    gameChallenge.challengerId,
        challengerName:  profile.displayName,
        challengerPhotoURL: profile.photoURL,
        challengeeId:    gameChallenge.challengeeId,
        gameType:        gameChallenge.gameType,
        difficulty:      gameChallenge.difficulty,
        seed:            gameChallenge.seed,
        challengerScore: gameChallenge.challengerScore,
        challengeeScore: gameChallenge.challengeeScore,
        status:          gameChallenge.status,
        createdAt:       gameChallenge.createdAt,
      })
      .from(gameChallenge)
      .leftJoin(profile, eq(profile.id, gameChallenge.challengerId))
      .where(and(eq(gameChallenge.challengeeId, req.userId), eq(gameChallenge.status, 'pending')))
      .orderBy(desc(gameChallenge.createdAt))
      .limit(20);
    res.json(rows);
  } catch (err) {
    console.error('[GET /games/challenges/pending]', err);
    res.status(500).json({ error: 'Failed to load challenges.' });
  }
});

// ── POST /api/games/challenge — send a challenge to another user ──────────────

const SendSchema = z.object({
  challengeeId:   z.string().min(1),
  gameType:       z.enum(GAME_TYPES),
  difficulty:     z.enum(DIFFICULTIES),
  seed:           z.number().int(),
  challengerScore:z.number().int().min(0).max(MAX_SCORE_PER_WORD * MAX_WORD_COUNT),
  wordCount:      z.number().int().min(1).max(MAX_WORD_COUNT).optional().default(10),
});

router.post('/challenge', requireAuth, async (req, res) => {
  try {
    const parsed = SendSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { challengeeId, gameType, difficulty, seed, challengerScore, wordCount } = parsed.data;

    if (challengeeId === req.userId) {
      res.status(400).json({ error: 'You cannot challenge yourself.' });
      return;
    }

    // Plausibility check
    if (challengerScore > wordCount * MAX_SCORE_PER_WORD) {
      res.status(400).json({ error: `Score ${challengerScore} exceeds plausible maximum for ${wordCount} words.` });
      return;
    }

    // Cap pending challenges between this pair
    const [{ pendingCount }] = await db.select({ pendingCount: count() })
      .from(gameChallenge)
      .where(and(
        eq(gameChallenge.challengerId, req.userId),
        eq(gameChallenge.challengeeId, challengeeId),
        eq(gameChallenge.status, 'pending'),
      ));
    if (pendingCount >= MAX_PENDING_CHALLENGES) {
      res.status(429).json({ error: `You already have ${MAX_PENDING_CHALLENGES} pending challenges against this player.` });
      return;
    }

    // Get challenger profile for notification
    const [challenger] = await db.select({ displayName: profile.displayName, photoURL: profile.photoURL })
      .from(profile).where(eq(profile.id, req.userId)).limit(1);

    const challengerName  = challenger?.displayName ?? 'Someone';
    const challengerPhoto = challenger?.photoURL ?? '';

    const [challenge] = await db.insert(gameChallenge).values({
      challengerId:    req.userId,
      challengeeId,
      gameType,
      difficulty,
      seed,
      challengerScore,
      status:          'pending',
    }).returning();

    // Send notification (best-effort)
    await db.insert(notification).values({
      userId:           challengeeId,
      type:             'game_challenge',
      actorId:          req.userId,
      actorDisplayName: challengerName,
      actorPhotoURL:    challengerPhoto,
      message:          `${challengerName} challenged you to ${GAME_LABELS[gameType]}! Their score: ${challengerScore} 🎮`,
      meta:             { challengeId: challenge.id, gameType, seed, difficulty, challengerScore },
    }).catch(() => { /* best-effort */ });

    res.status(201).json(challenge);
  } catch (err) {
    console.error('[POST /games/challenge]', err);
    res.status(500).json({ error: 'Failed to send challenge.' });
  }
});

// ── POST /api/games/score — submit a solo game score OR complete a challenge ──

const ScoreSchema = z.object({
  gameType:   z.enum(GAME_TYPES),
  difficulty: z.enum(DIFFICULTIES),
  seed:       z.number().int(),
  score:      z.number().int().min(0),
  wordCount:  z.number().int().min(1).max(MAX_WORD_COUNT).optional().default(10),
  challengeId:z.number().int().optional(),
});

router.post('/score', requireAuth, async (req, res) => {
  try {
    const parsed = ScoreSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { gameType, difficulty, seed, score, wordCount, challengeId } = parsed.data;

    // Score plausibility
    if (score > wordCount * MAX_SCORE_PER_WORD) {
      res.status(400).json({ error: `Score ${score} exceeds plausible maximum for ${wordCount} words.` });
      return;
    }

    let won: boolean | undefined;
    let tied: boolean | undefined;

    if (challengeId !== undefined) {
      const [challenge] = await db.select().from(gameChallenge)
        .where(eq(gameChallenge.id, challengeId)).limit(1);

      if (!challenge || challenge.challengeeId !== req.userId) {
        res.status(403).json({ error: 'Challenge not found or not yours to complete.' });
        return;
      }
      if (challenge.status === 'completed') {
        res.status(409).json({ error: 'Challenge already completed.' });
        return;
      }

      won  = score > challenge.challengerScore;
      tied = score === challenge.challengerScore;

      // Get challengee profile for notification
      const [challengee] = await db.select({ displayName: profile.displayName, photoURL: profile.photoURL })
        .from(profile).where(eq(profile.id, req.userId)).limit(1);

      const challengeeName  = challengee?.displayName ?? 'Someone';
      const challengeePhoto = challengee?.photoURL ?? '';
      const gameLabel       = GAME_LABELS[gameType] ?? gameType;

      const msg = won
        ? `${challengeeName} beat your ${gameLabel} score! (${score} vs ${challenge.challengerScore}) 🏆`
        : tied
        ? `${challengeeName} tied your ${gameLabel} score! (${score}) 🤝`
        : `${challengeeName} couldn't beat your ${gameLabel} score! (${score} vs ${challenge.challengerScore}) 😏`;

      await Promise.all([
        db.update(gameChallenge)
          .set({ challengeeScore: score, status: 'completed', completedAt: new Date() })
          .where(eq(gameChallenge.id, challengeId)),
        db.insert(notification).values({
          userId:           challenge.challengerId,
          type:             'game_challenge_result',
          actorId:          req.userId,
          actorDisplayName: challengeeName,
          actorPhotoURL:    challengeePhoto,
          message:          msg,
          meta:             { challengeId, gameType, challengerScore: challenge.challengerScore, challengeeScore: score, won },
        }).catch(() => { /* best-effort */ }),
      ]);
    }

    res.json({ score, won, tied });
  } catch (err) {
    console.error('[POST /games/score]', err);
    res.status(500).json({ error: 'Failed to submit score.' });
  }
});

// ── Live racing ───────────────────────────────────────────────────────────────
//
// Two people play the same seeded round at the same time and watch each other's
// progress climb. There is no socket layer in this app, so each side writes its
// own running score and reads the other's — which is enough for a race, needs
// no new infrastructure, and degrades into a slightly laggy race rather than a
// broken one on a poor connection.

/**
 * Live progress is a SCORE, not a question index.
 *
 * It was capped at MAX_WORD_COUNT (50) when it was written to carry a question
 * count. The client reports the running score instead — that is the number the
 * scoreboard shows, and it is monotonic, which is what the forward-only rule
 * below needs. But WordDuel and friends award 100+ per correct answer, so the
 * very first report already blew past 50 and 400'd. Because useLiveRace
 * swallows its own errors, the opponent's number simply never moved and nothing
 * said why. The cap now matches the one POST /score already uses for a final
 * score, so anything a real round can produce is accepted.
 */
const ProgressSchema = z.object({
  progress: z.number().int().min(0).max(MAX_SCORE_PER_WORD * MAX_WORD_COUNT),
});

/** Only the two players in a challenge may read or write its live state. */
async function loadForPlayer(challengeId: number, userId: string) {
  const [row] = await db.select().from(gameChallenge)
    .where(eq(gameChallenge.id, challengeId)).limit(1);
  if (!row) return null;
  if (row.challengerId !== userId && row.challengeeId !== userId) return null;
  return row;
}

/**
 * The live race is the one part of games that polls.
 *
 * Two players each read the other's score about once a second and write their
 * own as it moves, so a single three-minute round is a few hundred requests —
 * all of them a primary-key read or a single-column write. The general game
 * limiter is sized for creating and completing challenges and would cut a race
 * off half a minute in; this budget is sized for the polling itself, and is
 * still low enough that it cannot be used to hammer anything.
 *
 * Sized for two players behind ONE address, because the likeliest pair of
 * people racing each other is two people in the same house on the same WiFi —
 * the limit keys on IP, so they share a budget.
 */
const raceLimiter = rateLimit({
  windowMs:        60 * 1000,
  max:             240,
  standardHeaders: true,
  legacyHeaders:   false,
  store:           new RedisRateLimitStore('rl:race:'),
  message:         { error: 'Too many game requests. Please slow down.' },
});

// PATCH /api/games/challenge/:id/progress — report how far along I am
router.patch('/challenge/:id/progress', raceLimiter, requireAuth, async (req, res) => {
  try {
    const challengeId = Number(req.params.id);
    if (!Number.isInteger(challengeId)) {
      res.status(400).json({ error: 'Invalid challenge id.' });
      return;
    }
    const parsed = ProgressSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const row = await loadForPlayer(challengeId, req.userId);
    if (!row) {
      res.status(404).json({ error: 'Challenge not found.' });
      return;
    }

    const isChallenger = row.challengerId === req.userId;
    // Progress only ever moves forward. A retried request arriving out of order
    // would otherwise make the opponent's score visibly jump backwards.
    const current = isChallenger ? row.challengerProgress : row.challengeeProgress;
    const next = Math.max(current, parsed.data.progress);

    await db.update(gameChallenge)
      .set(isChallenger ? { challengerProgress: next } : { challengeeProgress: next })
      .where(eq(gameChallenge.id, challengeId));

    res.json({ ok: true, progress: next });
  } catch (err) {
    console.error('[PATCH /games/challenge/:id/progress]', err);
    res.status(500).json({ error: 'Failed to record progress.' });
  }
});

// GET /api/games/challenge/:id/live — how the other side is doing
router.get('/challenge/:id/live', raceLimiter, requireAuth, async (req, res) => {
  try {
    const challengeId = Number(req.params.id);
    if (!Number.isInteger(challengeId)) {
      res.status(400).json({ error: 'Invalid challenge id.' });
      return;
    }

    const row = await loadForPlayer(challengeId, req.userId);
    if (!row) {
      res.status(404).json({ error: 'Challenge not found.' });
      return;
    }

    const isChallenger = row.challengerId === req.userId;
    res.json({
      status:            row.status,
      myProgress:        isChallenger ? row.challengerProgress : row.challengeeProgress,
      opponentProgress:  isChallenger ? row.challengeeProgress : row.challengerProgress,
      opponentScore:     isChallenger ? row.challengeeScore : row.challengerScore,
      opponentJoined:    row.challengeeId !== null,
    });
  } catch (err) {
    console.error('[GET /games/challenge/:id/live]', err);
    res.status(500).json({ error: 'Failed to read live state.' });
  }
});

// ── Shared links ──────────────────────────────────────────────────────────────

/**
 * POST /api/games/challenge/open — a challenge addressed to nobody in
 * particular, playable by whoever opens the link.
 *
 * The code is random rather than the row id: sequential ids would let anyone
 * walk other people's challenges by counting.
 */
router.post('/challenge/open', requireAuth, async (req, res) => {
  try {
    const parsed = OpenSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }
    const { gameType, difficulty, seed, challengerScore, wordCount } = parsed.data;

    if (challengerScore > wordCount * MAX_SCORE_PER_WORD) {
      res.status(400).json({ error: 'Score exceeds plausible maximum.' });
      return;
    }

    const shareCode = randomBytes(9).toString('base64url');
    const [row] = await db.insert(gameChallenge).values({
      challengerId: req.userId,
      challengeeId: null,
      gameType, difficulty, seed, challengerScore,
      shareCode,
      challengerProgress: wordCount,
      liveStartedAt: new Date(),
    }).returning({ id: gameChallenge.id });

    res.json({ id: row.id, shareCode });
  } catch (err) {
    console.error('[POST /games/challenge/open]', err);
    res.status(500).json({ error: 'Failed to create challenge.' });
  }
});

/**
 * GET /api/games/code/:code — what a shared link points at.
 *
 * Deliberately unauthenticated: the whole point of a link is that someone
 * without an account can open it. It returns only what the game needs to run
 * and the challenger's public display name — no user ids, no email.
 */
router.get('/code/:code', async (req, res) => {
  try {
    const code = String(req.params.code ?? '');
    if (!/^[A-Za-z0-9_-]{6,32}$/.test(code)) {
      res.status(400).json({ error: 'Invalid code.' });
      return;
    }

    const [row] = await db
      .select({
        id:              gameChallenge.id,
        gameType:        gameChallenge.gameType,
        difficulty:      gameChallenge.difficulty,
        seed:            gameChallenge.seed,
        challengerScore: gameChallenge.challengerScore,
        challengerName:  profile.displayName,
        status:          gameChallenge.status,
      })
      .from(gameChallenge)
      .leftJoin(profile, eq(profile.id, gameChallenge.challengerId))
      .where(eq(gameChallenge.shareCode, code))
      .limit(1);

    if (!row) {
      res.status(404).json({ error: 'That challenge link is not valid.' });
      return;
    }

    res.json({ ...row, challengerName: row.challengerName ?? 'Someone' });
  } catch (err) {
    console.error('[GET /games/code/:code]', err);
    res.status(500).json({ error: 'Failed to load challenge.' });
  }
});

export default router;

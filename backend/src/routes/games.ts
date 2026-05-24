import { Router } from 'express';
import { and, count, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { gameChallenge, notification, profile } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

const GAME_TYPES  = ['word-duel', 'spelling-bee', 'word-scramble'] as const;
const DIFFICULTIES = ['easy', 'medium', 'hard'] as const;
const GAME_LABELS: Record<string, string> = {
  'word-duel':    'Word Duel',
  'spelling-bee': 'Spelling Bee',
  'word-scramble':'Word Scramble',
};
const MAX_SCORE_PER_WORD  = 300;  // games award 100-125 base + time bonus per word
const MAX_WORD_COUNT      = 50;
const MAX_PENDING_CHALLENGES = 3;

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

export default router;

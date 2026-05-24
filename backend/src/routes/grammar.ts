import { Router } from 'express';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { grammarProgress, grammarQuizAttempt } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { getGrammarTopicById } from '../content/grammar/index.js';
import { logger } from '../lib/logger.js';
import { logSecurityEvent } from '../lib/security-events.js';

const router = Router();

// ── GET /api/grammar/progress — all topic progress for user ──────────────────

router.get('/progress', requireAuth, async (req, res) => {
  try {
    const rows = await db.select()
      .from(grammarProgress)
      .where(eq(grammarProgress.userId, req.userId));
    res.json(rows);
  } catch (err) {
    console.error('[GET /grammar/progress]', err);
    res.status(500).json({ error: 'Failed to load grammar progress.' });
  }
});

// ── POST /api/grammar/progress — upsert topic progress ───────────────────────

const ProgressSchema = z.object({
  topicId:           z.string().min(1),
  completed:         z.boolean().optional(),
  completionPercent: z.number().int().min(0).max(100).optional(),
  quizBestScore:     z.number().int().min(0).max(100).optional(),
});

router.post('/progress', requireAuth, async (req, res) => {
  try {
    const parsed = ProgressSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { topicId, ...rest } = parsed.data;
    const now = new Date();

    const [existing] = await db.select({ id: grammarProgress.id, quizBestScore: grammarProgress.quizBestScore })
      .from(grammarProgress)
      .where(and(eq(grammarProgress.userId, req.userId), eq(grammarProgress.topicId, topicId)))
      .limit(1);

    if (existing) {
      // Never decrease quiz best score
      const safePatch = {
        ...rest,
        quizBestScore: rest.quizBestScore !== undefined
          ? Math.max(rest.quizBestScore, existing.quizBestScore)
          : undefined,
        updatedAt: now,
      };
      const [updated] = await db.update(grammarProgress)
        .set(safePatch)
        .where(eq(grammarProgress.id, existing.id))
        .returning();
      res.json(updated);
    } else {
      const [created] = await db.insert(grammarProgress)
        .values({ userId: req.userId, topicId, ...rest })
        .returning();
      res.json(created);
    }
  } catch (err) {
    console.error('[POST /grammar/progress]', err);
    res.status(500).json({ error: 'Failed to update grammar progress.' });
  }
});

// ── POST /api/grammar/quiz/attempt — record a quiz attempt + award XP ────────

const MIN_QUIZ_QUESTIONS = 3;
const MAX_QUIZ_QUESTIONS = 50;

const AttemptSchema = z.object({
  topicId:         z.string().min(1),
  score:           z.number().int().min(0).max(100),
  correctCount:    z.number().int().min(0),
  totalQuestions:  z.number().int().min(MIN_QUIZ_QUESTIONS).max(MAX_QUIZ_QUESTIONS),
  durationSeconds: z.number().int().min(0).optional().default(0),
  answers:         z.array(z.string().max(500)).max(MAX_QUIZ_QUESTIONS).optional().default([]),
});

router.post('/quiz/attempt', requireAuth, async (req, res) => {
  try {
    const parsed = AttemptSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { topicId, score, correctCount, totalQuestions, durationSeconds, answers } = parsed.data;

    // Validate topicId exists in the actual content (prevents fake topic IDs)
    const topic = getGrammarTopicById(topicId);
    if (!topic) {
      res.status(400).json({ error: 'Invalid topicId.' });
      return;
    }

    // Validate score is consistent with correct/total (basic sanity check)
    const expectedScore = Math.round((correctCount / totalQuestions) * 100);
    if (Math.abs(score - expectedScore) > 5) {
      logSecurityEvent({
        type:    'score_manipulation',
        userId:  req.userId,
        ip:      req.ip,
        cid:     req.correlationId,
        details: { topicId, score, expectedScore, correctCount, totalQuestions },
      });
      res.status(400).json({ error: 'Score is inconsistent with correctCount/totalQuestions.' });
      return;
    }

    // Validate correctCount does not exceed totalQuestions
    if (correctCount > totalQuestions) {
      res.status(400).json({ error: 'correctCount cannot exceed totalQuestions.' });
      return;
    }

    // Require at least 1 second per question — bots submit quizzes in milliseconds.
    // A real user answering 10 questions in under 10 seconds is impossible.
    const minDuration = totalQuestions;  // 1 second per question minimum
    if (durationSeconds > 0 && durationSeconds < minDuration) {
      logSecurityEvent({
        type:    'quiz_speed_anomaly',
        userId:  req.userId,
        ip:      req.ip,
        cid:     req.correlationId,
        details: { topicId, totalQuestions, durationSeconds, minDuration },
      });
      res.status(400).json({ error: 'Quiz was completed too quickly.' });
      return;
    }

    await db.insert(grammarQuizAttempt).values({
      userId:         req.userId,
      topicId,
      score,
      correctCount,
      totalQuestions,
      durationSeconds,
      answers,
    });

    // Update best score in progress (non-destructive)
    const [existing] = await db.select({ id: grammarProgress.id, quizBestScore: grammarProgress.quizBestScore })
      .from(grammarProgress)
      .where(and(eq(grammarProgress.userId, req.userId), eq(grammarProgress.topicId, topicId)))
      .limit(1);

    const newBest = existing ? Math.max(score, existing.quizBestScore) : score;
    const now     = new Date();

    if (existing) {
      await db.update(grammarProgress).set({
        quizBestScore:  newBest,
        quizAttempts:   db.$count(grammarQuizAttempt, and(eq(grammarQuizAttempt.userId, req.userId), eq(grammarQuizAttempt.topicId, topicId))),
        lastAttemptAt:  now,
        updatedAt:      now,
      }).where(eq(grammarProgress.id, existing.id));
    } else {
      await db.insert(grammarProgress).values({
        userId: req.userId, topicId, quizBestScore: score, quizAttempts: 1, lastAttemptAt: now,
      });
    }

    res.json({ score, newBest });
    logger.info('grammar:quiz:attempt', {
      userId: req.userId, topicId, score, durationSeconds, cid: req.correlationId,
    });
  } catch (err) {
    logger.error('grammar:quiz:attempt failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to record quiz attempt.' });
  }
});

// ── GET /api/grammar/quiz/history/:topicId ────────────────────────────────────

router.get('/quiz/history/:topicId', requireAuth, async (req, res) => {
  try {
    const { topicId } = req.params as { topicId: string };
    const rows = await db.select()
      .from(grammarQuizAttempt)
      .where(and(eq(grammarQuizAttempt.userId, req.userId), eq(grammarQuizAttempt.topicId, topicId)))
      .orderBy(desc(grammarQuizAttempt.createdAt))
      .limit(20);
    res.json(rows);
  } catch (err) {
    console.error('[GET /grammar/quiz/history]', err);
    res.status(500).json({ error: 'Failed to load quiz history.' });
  }
});

export default router;

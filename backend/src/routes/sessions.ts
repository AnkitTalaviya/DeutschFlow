import { Router } from 'express';
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { profile, studySession, subscription, auditLog, userStreak } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { DAILY_XP_CAP_FREE, DAILY_XP_CAP_PREMIUM, MAX_XP_PER_SESSION } from '../lib/xp.js';
import { logger } from '../lib/logger.js';
import { logSecurityEvent } from '../lib/security-events.js';

const router = Router();

function todayUTC()     { return new Date().toISOString().slice(0, 10); }
function yesterdayUTC() {
  const d = new Date(); d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

async function isPremium(userId: string): Promise<boolean> {
  const [sub] = await db.select({ status: subscription.status })
    .from(subscription)
    .where(and(eq(subscription.userId, userId), eq(subscription.status, 'active')))
    .limit(1);
  return !!sub;
}

// ── POST /api/sessions/record — unified XP + streak + session write ───────────

// Minimum real-world session durations per type (seconds).
// These are deliberately conservative — a genuine user completing 3 flashcards
// takes at least 10 s. Bot submissions happen in < 1 s.
const MIN_SESSION_DURATION: Record<string, number> = {
  flashcard:     10,
  grammar_quiz:  15,
  grammar_read:  20,
  story:         20,
  game:          15,
  pronunciation: 10,
  vocab:         10,
  conversation:  30,
};

const RecordSchema = z.object({
  sessionType:     z.enum(['flashcard', 'grammar_quiz', 'grammar_read', 'story', 'game', 'pronunciation', 'vocab', 'conversation']),
  theme:           z.string().max(255).default(''),
  xpEarned:        z.number().int().min(0),
  totalWords:      z.number().int().min(0).default(0),
  forgotCount:     z.number().int().min(0).default(0),
  masteredCount:   z.number().int().min(0).default(0),
  durationSeconds: z.number().int().min(0).max(7200).default(0),
  sessionWords:    z.array(z.object({ word: z.string().max(200), translation: z.string().max(500) })).max(50).optional(),
});

router.post('/record', requireAuth, async (req, res) => {
  try {
    const parsed = RecordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { sessionType, theme, xpEarned: requestedXp, totalWords, forgotCount, masteredCount, durationSeconds, sessionWords } = parsed.data;
    if (requestedXp <= 0) {
      res.json({ xpAwarded: 0, newStreak: 0, dailyXpTotal: 0, dailyCap: DAILY_XP_CAP_FREE });
      return;
    }

    // Reject suspiciously fast sessions — bots send duration=0 with large XP claims.
    const minDuration = MIN_SESSION_DURATION[sessionType] ?? 10;
    if (durationSeconds > 0 && durationSeconds < minDuration) {
      logSecurityEvent({
        type:    'xp_anomaly',
        userId:  req.userId,
        ip:      req.ip,
        cid:     req.correlationId,
        details: { sessionType, durationSeconds, minDuration, requestedXp },
      });
      res.status(400).json({ error: 'Session duration is too short.' });
      return;
    }

    // Flag (but don't reject) sessions claiming more XP than humanly possible for the duration.
    // 20 XP/second is an extreme upper bound; genuine users never approach this.
    const xpPerSecond = durationSeconds > 0 ? requestedXp / durationSeconds : 0;
    if (xpPerSecond > 20) {
      logSecurityEvent({
        type:    'xp_anomaly',
        userId:  req.userId,
        ip:      req.ip,
        cid:     req.correlationId,
        details: { sessionType, durationSeconds, requestedXp, xpPerSecond: xpPerSecond.toFixed(2) },
      });
    }

    const today     = todayUTC();
    const yesterday = yesterdayUTC();

    // Fetch profile + premium status in parallel
    const [[p], premium] = await Promise.all([
      db.select().from(profile).where(eq(profile.id, req.userId)).limit(1),
      isPremium(req.userId),
    ]);

    if (!p) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    const cap          = premium ? DAILY_XP_CAP_PREMIUM : DAILY_XP_CAP_FREE;
    const storedDate   = p.dailyXpDate ?? '';
    const storedAmount = storedDate === today ? (p.dailyXpEarned ?? 0) : 0;
    const remaining    = Math.max(0, cap - storedAmount);

    if (remaining <= 0) {
      res.json({ xpAwarded: 0, newStreak: p.streak, dailyXpTotal: storedAmount, dailyCap: cap, message: 'Daily XP cap reached.' });
      return;
    }

    const xpToAward = Math.min(requestedXp, MAX_XP_PER_SESSION, remaining);

    // Streak logic (server timestamp — no localStorage dependency)
    const isNewDay  = p.lastStudyDate !== today;
    let nextStreak  = p.streak;
    if (isNewDay) {
      nextStreak = p.lastStudyDate === yesterday ? p.streak + 1 : 1;
    } else if (nextStreak <= 0) {
      nextStreak = 1;
    }

    const profilePatch: Partial<typeof p> = {
      xp:            p.xp + xpToAward,
      lastActive:    new Date(),
      dailyXpDate:   today,
      dailyXpEarned: storedAmount + xpToAward,
      updatedAt:     new Date(),
    };
    if (isNewDay) profilePatch.lastStudyDate = today;
    if (nextStreak !== p.streak) profilePatch.streak = nextStreak;

    if (sessionWords && sessionWords.length > 0) {
      const existing = Array.isArray(p.todayWords) ? p.todayWords : [];
      const merged   = isNewDay
        ? sessionWords.slice(0, 50)
        : [...existing, ...sessionWords].slice(-50);
      profilePatch.todayWords = merged as Array<{ word: string; translation: string }>;
    }

    // Parallel: update profile + create session + audit log + upsert streak
    await Promise.all([
      db.update(profile).set(profilePatch).where(eq(profile.id, req.userId)),
      db.insert(userStreak)
        .values({
          userId:          req.userId,
          currentStreak:   nextStreak,
          longestStreak:   nextStreak,
          lastStudyDate:   today,
          streakStartDate: today,
          updatedAt:       new Date(),
        })
        .onConflictDoUpdate({
          target: userStreak.userId,
          set: {
            currentStreak:   nextStreak,
            longestStreak:   sql`GREATEST(user_streak.longest_streak, ${nextStreak})`,
            lastStudyDate:   today,
            // Only move start date forward when streak resets to 1
            streakStartDate: sql`CASE WHEN ${nextStreak} = 1 THEN ${today} ELSE COALESCE(user_streak.streak_start_date, ${today}) END`,
            updatedAt:       new Date(),
          },
        }),
      db.insert(studySession).values({
        userId:        req.userId,
        sessionType,
        theme:         theme.slice(0, 255),
        xpEarned:      xpToAward,
        totalWords,
        forgotCount,
        masteredCount,
        date:          today,
      }),
      db.insert(auditLog).values({
        userId:    req.userId,
        action:    'xp_award',
        xpAwarded: xpToAward,
        meta:      { sessionType, theme, requestedXp, durationSeconds, dailyCapHit: xpToAward < requestedXp },
      }),
    ]);

    logger.info('session:record', {
      userId: req.userId, sessionType, xpAwarded: xpToAward, durationSeconds, cid: req.correlationId,
    });

    res.json({
      xpAwarded:    xpToAward,
      newStreak:    nextStreak,
      dailyXpTotal: storedAmount + xpToAward,
      dailyCap:     cap,
    });
  } catch (err) {
    logger.error('sessions:record failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to record session.' });
  }
});

// ── GET /api/sessions — recent study sessions ─────────────────────────────────

router.get('/', requireAuth, async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit ?? 30), 90);
    const rows  = await db.select()
      .from(studySession)
      .where(eq(studySession.userId, req.userId))
      .orderBy(desc(studySession.createdAt))
      .limit(limit);
    res.json(rows);
  } catch (err) {
    logger.error('sessions:list failed', { cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to load sessions.' });
  }
});

// ── GET /api/sessions/today ───────────────────────────────────────────────────

router.get('/today', requireAuth, async (req, res) => {
  try {
    const today = todayUTC();
    const rows  = await db.select()
      .from(studySession)
      .where(and(eq(studySession.userId, req.userId), eq(studySession.date, today)));
    const totalXp = rows.reduce((sum, r) => sum + r.xpEarned, 0);
    res.json({ sessions: rows, totalXp, date: today });
  } catch (err) {
    logger.error('sessions:today failed', { cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to load today sessions.' });
  }
});

export default router;

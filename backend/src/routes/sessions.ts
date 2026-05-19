import { Router } from 'express';
import { and, desc, eq, gte, sql } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { profile, studySession, subscription, auditLog } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { DAILY_XP_CAP_FREE, DAILY_XP_CAP_PREMIUM, MAX_XP_PER_SESSION } from '../lib/xp.js';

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

const RecordSchema = z.object({
  sessionType:  z.enum(['flashcard', 'grammar_quiz', 'grammar_read', 'story', 'game', 'pronunciation', 'vocab']),
  theme:        z.string().max(255).default(''),
  xpEarned:     z.number().int().min(0),
  totalWords:   z.number().int().min(0).default(0),
  forgotCount:  z.number().int().min(0).default(0),
  masteredCount:z.number().int().min(0).default(0),
  sessionWords: z.array(z.object({ word: z.string(), translation: z.string() })).optional(),
});

router.post('/record', requireAuth, async (req, res) => {
  try {
    const parsed = RecordSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { sessionType, theme, xpEarned: requestedXp, totalWords, forgotCount, masteredCount, sessionWords } = parsed.data;
    if (requestedXp <= 0) {
      res.json({ xpAwarded: 0, newStreak: 0, dailyXpTotal: 0, dailyCap: DAILY_XP_CAP_FREE });
      return;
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

    // Parallel: update profile + create session + audit log
    await Promise.all([
      db.update(profile).set(profilePatch).where(eq(profile.id, req.userId)),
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
        meta:      { sessionType, theme, requestedXp, dailyCapHit: xpToAward < requestedXp },
      }),
    ]);

    res.json({
      xpAwarded:    xpToAward,
      newStreak:    nextStreak,
      dailyXpTotal: storedAmount + xpToAward,
      dailyCap:     cap,
    });
  } catch (err) {
    console.error('[POST /sessions/record]', err);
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
    console.error('[GET /sessions]', err);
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
    console.error('[GET /sessions/today]', err);
    res.status(500).json({ error: 'Failed to load today sessions.' });
  }
});

export default router;

import { Router } from 'express';
import { eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { profile, srsItem, studySession, credits } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// ── GET /api/user/me — full profile + stats ───────────────────────────────────

router.get('/me', requireAuth, async (req, res) => {
  try {
    const [p] = await db.select().from(profile).where(eq(profile.id, req.userId)).limit(1);

    if (!p) {
      // First time — create profile
      const [created] = await db.insert(profile).values({ id: req.userId }).returning();
      res.json(created);
      return;
    }

    res.json(p);
  } catch (err) {
    console.error('[GET /user/me]', err);
    res.status(500).json({ error: 'Failed to load profile.' });
  }
});

// ── PATCH /api/user/me — update profile settings ─────────────────────────────

const UpdateSchema = z.object({
  displayName: z.string().min(1).max(50).optional(),
  username:    z.string().min(2).max(32).regex(/^[a-z0-9_]+$/).optional(),
  photoURL:    z.string().url().optional(),
  level:       z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
  dailyGoal:   z.number().int().min(5).max(100).optional(),
  theme:       z.enum(['system', 'light', 'dark']).optional(),
  uiLang:      z.enum(['en', 'de']).optional(),
});

router.patch('/me', requireAuth, async (req, res) => {
  try {
    const parsed = UpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const data = { ...parsed.data, updatedAt: new Date() };
    const [updated] = await db.update(profile)
      .set(data)
      .where(eq(profile.id, req.userId))
      .returning();

    res.json(updated);
  } catch (err: unknown) {
    // Postgres unique violation on username
    const code = (err as { code?: string })?.code;
    if (code === '23505') {
      res.status(409).json({ error: 'Username is already taken.' });
      return;
    }
    console.error('[PATCH /user/me]', err);
    res.status(500).json({ error: 'Failed to update profile.' });
  }
});

// ── GET /api/user/stats — XP, streak, SRS summary, credits ───────────────────

router.get('/stats', requireAuth, async (req, res) => {
  try {
    const [p, creditDoc] = await Promise.all([
      db.select({ xp: profile.xp, streak: profile.streak, lastStudyDate: profile.lastStudyDate,
                  dailyXpDate: profile.dailyXpDate, dailyXpEarned: profile.dailyXpEarned })
        .from(profile).where(eq(profile.id, req.userId)).limit(1),
      db.select({ balance: credits.balance, totalPurchased: credits.totalPurchased })
        .from(credits).where(eq(credits.userId, req.userId)).limit(1),
    ]);

    const today = new Date().toISOString().slice(0, 10);
    const todayXp = p[0]?.dailyXpDate === today ? (p[0]?.dailyXpEarned ?? 0) : 0;

    res.json({
      xp:             p[0]?.xp ?? 0,
      streak:         p[0]?.streak ?? 0,
      lastStudyDate:  p[0]?.lastStudyDate ?? null,
      todayXp,
      creditBalance:  creditDoc[0]?.balance ?? 0,
      totalPurchased: creditDoc[0]?.totalPurchased ?? 0,
    });
  } catch (err) {
    console.error('[GET /user/stats]', err);
    res.status(500).json({ error: 'Failed to load stats.' });
  }
});

// ── GET /api/user/leaderboard — top users by XP ───────────────────────────────

router.get('/leaderboard', requireAuth, async (req, res) => {
  try {
    const rows = await db.select({
      id:          profile.id,
      displayName: profile.displayName,
      username:    profile.username,
      photoURL:    profile.photoURL,
      xp:          profile.xp,
      streak:      profile.streak,
      level:       profile.level,
    }).from(profile).orderBy(profile.xp).limit(50);

    res.json(rows.reverse()); // highest first
  } catch (err) {
    console.error('[GET /user/leaderboard]', err);
    res.status(500).json({ error: 'Failed to load leaderboard.' });
  }
});

// ── GET /api/user/search?q= — search users by username/name ──────────────────

router.get('/search', requireAuth, async (req, res) => {
  try {
    const q = String(req.query.q ?? '').trim().toLowerCase();
    if (q.length < 2) { res.json([]); return; }

    const rows = await db.select({
      id:          profile.id,
      displayName: profile.displayName,
      username:    profile.username,
      photoURL:    profile.photoURL,
      level:       profile.level,
      xp:          profile.xp,
    }).from(profile).limit(20);

    // Simple in-memory filter (replace with pg_trgm for large scale)
    const matched = rows.filter((r) =>
      r.username?.includes(q) || r.displayName?.toLowerCase().includes(q),
    );

    res.json(matched);
  } catch (err) {
    console.error('[GET /user/search]', err);
    res.status(500).json({ error: 'Failed to search users.' });
  }
});

export default router;

import { Router } from 'express';
import { and, count, desc, eq, ilike, inArray, ne, or } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { auditLog, profile, session, srsItem, studySession, credits, user, userFollowing, grammarProgress, userStreak } from '../db/schema.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { logger } from '../lib/logger.js';
import { effectiveStreak, isStreakStale } from '../lib/streak.js';
import { cacheGet, cacheSet, cacheDel, CacheKeys, CacheTTL } from '../lib/cache.js';
import { endSession } from '../lib/session-cookies.js';

const router = Router();

// ── GET /api/user/me — full profile + credit balance ─────────────────────────

router.get('/me', requireAuth, async (req, res) => {
  try {
    const [p, creditRow, streakRow] = await Promise.all([
      db.select().from(profile).where(eq(profile.id, req.userId)).limit(1),
      db.select({ balance: credits.balance, totalPurchased: credits.totalPurchased })
        .from(credits).where(eq(credits.userId, req.userId)).limit(1),
      db.select({
        currentStreak:   userStreak.currentStreak,
        longestStreak:   userStreak.longestStreak,
        lastStudyDate:   userStreak.lastStudyDate,
        streakStartDate: userStreak.streakStartDate,
      }).from(userStreak).where(eq(userStreak.userId, req.userId)).limit(1),
    ]);

    const creditBalance  = creditRow[0]?.balance        ?? 0;
    const totalPurchased = creditRow[0]?.totalPurchased  ?? 0;

    if (!p[0]) {
      // First time — seed profile from Google session data.
      // onConflictDoNothing + re-select: the client can fire two concurrent /me
      // requests on first load (React StrictMode double-invokes effects in dev),
      // and a bare insert would then fail the primary key and 500 the very first
      // request a new user ever makes.
      await db.insert(profile).values({
        id:          req.userId,
        displayName: req.user.name || null,
        photoURL:    req.user.image || null,
      }).onConflictDoNothing();

      const [created] = await db.select().from(profile).where(eq(profile.id, req.userId)).limit(1);
      res.json({ ...created, creditBalance, totalPurchased });
      return;
    }

    const sr = streakRow[0];
    const streak = effectiveStreak(sr?.currentStreak ?? p[0].streak, sr?.lastStudyDate ?? p[0].lastStudyDate);
    // Auto-correct stale streak in DB (non-blocking)
    if (sr && streak === 0 && sr.currentStreak > 0) {
      void db.update(userStreak).set({ currentStreak: 0, updatedAt: new Date() }).where(eq(userStreak.userId, req.userId));
    }

    res.json({
      ...p[0],
      streak,
      longestStreak:   sr?.longestStreak ?? p[0].streak,
      streakStartDate: sr?.streakStartDate ?? null,
      creditBalance,
      totalPurchased,
    });
  } catch (err) {
    console.error('[GET /user/me]', err);
    res.status(500).json({ error: 'Failed to load profile.' });
  }
});

// ── PATCH /api/user/me — update profile settings ─────────────────────────────

const UpdateSchema = z.object({
  displayName:       z.string().min(1).max(50).optional(),
  username:          z.string().min(2).max(32).regex(/^[a-z0-9_]+$/).optional(),
  photoURL:          z.string().url().optional(),
  level:             z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']).optional(),
  dailyGoal:         z.number().int().min(5).max(100).optional(),
  theme:             z.enum(['system', 'light', 'dark']).optional(),
  uiLang:            z.enum(['en', 'de']).optional(),
  showOnLeaderboard:  z.boolean().optional(),
  onboardingCompleted: z.boolean().optional(),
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

    // No row means the profile was never seeded (GET /me creates it). Say so
    // instead of replying with an empty body, which the client can't act on.
    if (!updated) {
      res.status(404).json({ error: 'Profile not found.' });
      return;
    }

    // Invalidate cached public profile so followers see updated data promptly.
    // Only this viewer's own leaderboard is dropped — followers' cached views age
    // out on their own 60 s TTL, which is well inside the tolerance for XP lag.
    void cacheDel(CacheKeys.publicProfile(req.userId), CacheKeys.leaderboard(req.userId));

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

// ── POST /api/user/accept-tos — record ToS + Privacy Policy acceptance ────────

router.post('/accept-tos', requireAuth, async (req, res) => {
  try {
    const version = req.body?.version;
    if (typeof version !== 'string' || !version) {
      res.status(400).json({ error: 'version is required.' });
      return;
    }

    // Upsert, don't update: a brand-new user's profile row is created lazily by
    // GET /me, so if that call hasn't landed (or failed) there is no row yet. A
    // plain update would match zero rows and then throw on `updated.tosAcceptedAt`,
    // 500-ing consent — which dead-ends the new user on the consent gate forever,
    // since the gate only clears once tosVersion matches.
    const now = new Date();
    const [updated] = await db.insert(profile)
      .values({
        id:            req.userId,
        displayName:   req.user.name || null,
        photoURL:      req.user.image || null,
        tosAcceptedAt: now,
        tosVersion:    version,
      })
      .onConflictDoUpdate({
        target: profile.id,
        set: { tosAcceptedAt: now, tosVersion: version, updatedAt: now },
      })
      .returning({ tosAcceptedAt: profile.tosAcceptedAt, tosVersion: profile.tosVersion });

    res.json({ ok: true, tosAcceptedAt: updated.tosAcceptedAt, tosVersion: updated.tosVersion });
  } catch (err) {
    console.error('[POST /user/accept-tos]', err);
    res.status(500).json({ error: 'Failed to record acceptance.' });
  }
});

// ── GET /api/user/stats — XP, streak, SRS summary, credits ───────────────────

router.get('/stats', requireAuth, async (req, res) => {
  try {
    const [p, creditDoc, streakRow] = await Promise.all([
      db.select({ xp: profile.xp, lastStudyDate: profile.lastStudyDate,
                  dailyXpDate: profile.dailyXpDate, dailyXpEarned: profile.dailyXpEarned })
        .from(profile).where(eq(profile.id, req.userId)).limit(1),
      db.select({ balance: credits.balance, totalPurchased: credits.totalPurchased })
        .from(credits).where(eq(credits.userId, req.userId)).limit(1),
      db.select({
        currentStreak:   userStreak.currentStreak,
        longestStreak:   userStreak.longestStreak,
        lastStudyDate:   userStreak.lastStudyDate,
        streakStartDate: userStreak.streakStartDate,
      }).from(userStreak).where(eq(userStreak.userId, req.userId)).limit(1),
    ]);

    const today = new Date().toISOString().slice(0, 10);
    const todayXp = p[0]?.dailyXpDate === today ? (p[0]?.dailyXpEarned ?? 0) : 0;

    const sr = streakRow[0];
    const lastStudyDate = sr?.lastStudyDate ?? p[0]?.lastStudyDate ?? null;
    const streak = effectiveStreak(sr?.currentStreak ?? 0, lastStudyDate);
    // Auto-correct stale streak in DB (non-blocking)
    if (sr && streak === 0 && sr.currentStreak > 0) {
      void db.update(userStreak).set({ currentStreak: 0, updatedAt: new Date() }).where(eq(userStreak.userId, req.userId));
    }

    res.json({
      xp:              p[0]?.xp ?? 0,
      streak,
      longestStreak:   sr?.longestStreak ?? 0,
      streakStartDate: sr?.streakStartDate ?? null,
      lastStudyDate,
      todayXp,
      creditBalance:   creditDoc[0]?.balance ?? 0,
      totalPurchased:  creditDoc[0]?.totalPurchased ?? 0,
    });
  } catch (err) {
    console.error('[GET /user/stats]', err);
    res.status(500).json({ error: 'Failed to load stats.' });
  }
});

// ── GET /api/user/leaderboard — friends-only ranking ─────────────────────────
// Scoped to people the viewer follows, plus the viewer. There is deliberately no
// global/public ranking (settled product decision + the "no public leaderboard"
// principle): being ranked in front of strangers is not something a learner opted
// into. Friends must also have showOnLeaderboard enabled to appear; the viewer
// always sees their own row, since it is their own screen.

router.get('/leaderboard', requireAuth, async (req, res) => {
  try {
    // Per-viewer key — contents differ by viewer, so a shared key would leak.
    const cacheKey = CacheKeys.leaderboard(req.userId);
    const cached   = await cacheGet<unknown[]>(cacheKey);
    if (cached) {
      res.setHeader('X-Cache', 'HIT');
      res.json(cached);
      return;
    }

    const followingIds = db
      .select({ id: userFollowing.followingId })
      .from(userFollowing)
      .where(eq(userFollowing.followerId, req.userId));

    const rows = await db.select({
      id:            profile.id,
      displayName:   profile.displayName,
      username:      profile.username,
      photoURL:      profile.photoURL,
      xp:            profile.xp,
      streak:        userStreak.currentStreak,
      lastStudyDate: userStreak.lastStudyDate,
      level:         profile.level,
    })
      .from(profile)
      .leftJoin(userStreak, eq(userStreak.userId, profile.id))
      .where(or(
        eq(profile.id, req.userId),
        and(eq(profile.showOnLeaderboard, true), inArray(profile.id, followingIds)),
      ))
      .orderBy(desc(profile.xp))
      .limit(50);

    const result = rows.map(({ lastStudyDate, streak, ...r }) => ({
      ...r,
      streak: effectiveStreak(streak ?? 0, lastStudyDate),
    }));

    await cacheSet(cacheKey, result, CacheTTL.leaderboard);

    res.setHeader('X-Cache', 'MISS');
    res.json(result);
  } catch (err) {
    console.error('[GET /user/leaderboard]', err);
    res.status(500).json({ error: 'Failed to load leaderboard.' });
  }
});

// ── GET /api/user/search?q= — search users by username/name ──────────────────

router.get('/search', requireAuth, async (req, res) => {
  try {
    const q = String(req.query.q ?? '').trim();
    if (q.length < 2) { res.json([]); return; }

    const pattern = `%${q}%`;
    const rows = await db.select({
      id:          profile.id,
      displayName: profile.displayName,
      username:    profile.username,
      photoURL:    profile.photoURL,
      level:       profile.level,
      xp:          profile.xp,
    })
      .from(profile)
      .where(or(
        ilike(profile.username,    pattern),
        ilike(profile.displayName, pattern),
      ))
      .limit(20);

    res.json(rows);
  } catch (err) {
    console.error('[GET /user/search]', err);
    res.status(500).json({ error: 'Failed to search users.' });
  }
});

// ── GET /api/user/sessions — list all active sessions for the current user ────

router.get('/sessions', requireAuth, async (req, res) => {
  try {
    const rows = await db
      .select({
        id:        session.id,
        createdAt: session.createdAt,
        expiresAt: session.expiresAt,
        ipAddress: session.ipAddress,
        userAgent: session.userAgent,
        token:     session.token,
      })
      .from(session)
      .where(eq(session.userId, req.userId))
      .orderBy(desc(session.createdAt));

    res.json(
      rows.map((s) => ({
        id:         s.id,
        createdAt:  s.createdAt,
        expiresAt:  s.expiresAt,
        ipAddress:  s.ipAddress,
        // Truncate UA to avoid leaking full browser fingerprint string
        userAgent:  s.userAgent ? s.userAgent.slice(0, 120) : null,
        isCurrent:  s.token === req.sessionToken,
      })),
    );
  } catch (err) {
    logger.error('user:sessions:list failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to list sessions.' });
  }
});

// ── DELETE /api/user/sessions/others — revoke all sessions except current ─────
// "Sign out everywhere else" — invalidates all other active sessions immediately.
// The caller's current session is kept so they stay logged in.

router.delete('/sessions/others', requireAuth, async (req, res) => {
  try {
    const { rowCount } = await db
      .delete(session)
      .where(
        and(
          eq(session.userId,  req.userId),
          ne(session.token,   req.sessionToken),
        ),
      );

    logger.info('user:sessions:revoked-others', {
      userId: req.userId, revokedCount: rowCount ?? 0, cid: req.correlationId,
    });
    res.json({ revokedCount: rowCount ?? 0 });
  } catch (err) {
    logger.error('user:sessions:revoke-others failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to revoke sessions.' });
  }
});

// ── GET /api/user/admin/audit-log — admin-only audit trail ───────────────────

router.get('/admin/audit-log', requireAuth, requireAdmin, async (req, res) => {
  try {
    const limit  = Math.min(Number(req.query.limit  ?? 100), 500);
    const offset = Math.max(Number(req.query.offset ?? 0),   0);
    const rows = await db.select().from(auditLog)
      .orderBy(desc(auditLog.createdAt))
      .limit(limit)
      .offset(offset);
    res.json(rows);
  } catch (err) {
    console.error('[GET /user/admin/audit-log]', err);
    res.status(500).json({ error: 'Failed to load audit log.' });
  }
});

// ── GET /api/user/:id — public profile for any user ──────────────────────────

router.get('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const isSelf = req.userId === id;

    // ── Public profile (cached, same for all callers) ─────────────────────
    const cacheKey = CacheKeys.publicProfile(id);
    let publicProfile = await cacheGet<Record<string, unknown>>(cacheKey);
    let cacheHit = true;

    if (!publicProfile) {
      cacheHit = false;
      const [p, followersRow, followingRow, streakRow] = await Promise.all([
        db.select({
          id:          profile.id,
          displayName: profile.displayName,
          username:    profile.username,
          photoURL:    profile.photoURL,
          level:       profile.level,
          xp:          profile.xp,
          lastActive:  profile.lastActive,
        }).from(profile).where(eq(profile.id, id)).limit(1),
        db.select({ n: count() }).from(userFollowing).where(eq(userFollowing.followingId, id)),
        db.select({ n: count() }).from(userFollowing).where(eq(userFollowing.followerId, id)),
        db.select({ currentStreak: userStreak.currentStreak, longestStreak: userStreak.longestStreak, lastStudyDate: userStreak.lastStudyDate })
          .from(userStreak).where(eq(userStreak.userId, id)).limit(1),
      ]);

      if (!p[0]) { res.status(404).json({ error: 'User not found.' }); return; }

      const sr = streakRow[0];
      publicProfile = {
        ...p[0],
        streak:        effectiveStreak(sr?.currentStreak ?? 0, sr?.lastStudyDate ?? null),
        longestStreak: sr?.longestStreak ?? 0,
        followersCount: followersRow[0]?.n ?? 0,
        followingCount: followingRow[0]?.n ?? 0,
      };

      await cacheSet(cacheKey, publicProfile, CacheTTL.publicProfile);
    }

    res.setHeader('X-Cache', cacheHit ? 'HIT' : 'MISS');

    // ── Grammar progress — only visible to the user themselves or their followers ──
    // Gated per-caller: never stored in the shared cache.
    let completedGrammarTopics: string[] = [];

    if (isSelf) {
      const grammarRows = await db.select({ topicId: grammarProgress.topicId })
        .from(grammarProgress).where(eq(grammarProgress.userId, id));
      completedGrammarTopics = grammarRows.map((r) => r.topicId);
    } else {
      const [followRow] = await db.select({ followerId: userFollowing.followerId })
        .from(userFollowing)
        .where(and(eq(userFollowing.followerId, req.userId), eq(userFollowing.followingId, id)))
        .limit(1);

      if (followRow) {
        const grammarRows = await db.select({ topicId: grammarProgress.topicId })
          .from(grammarProgress).where(eq(grammarProgress.userId, id));
        completedGrammarTopics = grammarRows.map((r) => r.topicId);
      }
    }

    res.json({ ...publicProfile, completedGrammarTopics });
  } catch (err) {
    console.error('[GET /user/:id]', err);
    res.status(500).json({ error: 'Failed to load user profile.' });
  }
});

// ── DELETE /api/user/me — delete account + all data (cascades) ────────────────

router.delete('/me', requireAuth, async (req, res) => {
  try {
    await db.delete(user).where(eq(user.id, req.userId));

    // Deleting the row cascades the sessions, but the caller's browser still
    // holds a valid cookie-cache cookie and would keep passing requireAuth
    // until it expires — every write in that window hitting a foreign-key error
    // instead of a clean "signed out". Expire the cookies on the way out.
    await endSession(req, res);

    res.json({ deleted: true });
  } catch (err) {
    console.error('[DELETE /user/me]', err);
    res.status(500).json({ error: 'Failed to delete account.' });
  }
});

export default router;

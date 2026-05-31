import { Router } from 'express';
import { and, desc, eq } from 'drizzle-orm';
import { db } from '../db/client.js';
import { notification, profile, user, userFollowing, userStreak } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { effectiveStreak } from '../lib/streak.js';
import { enqueueNotification } from '../lib/queue.js';

const router = Router();

// ── GET /api/social/notifications ────────────────────────────────────────────

router.get('/notifications', requireAuth, async (req, res) => {
  try {
    const rows = await db.select()
      .from(notification)
      .where(eq(notification.userId, req.userId))
      .orderBy(desc(notification.createdAt))
      .limit(50);
    res.json(rows);
  } catch (err) {
    console.error('[GET /social/notifications]', err);
    res.status(500).json({ error: 'Failed to load notifications.' });
  }
});

// ── PATCH /api/social/notifications/read-all ─────────────────────────────────

router.patch('/notifications/read-all', requireAuth, async (req, res) => {
  try {
    await db.update(notification)
      .set({ read: true })
      .where(and(eq(notification.userId, req.userId), eq(notification.read, false)));
    res.json({ ok: true });
  } catch (err) {
    console.error('[PATCH /social/notifications/read-all]', err);
    res.status(500).json({ error: 'Failed to mark notifications read.' });
  }
});

// ── PATCH /api/social/notifications/:id/read ─────────────────────────────────

router.patch('/notifications/:id/read', requireAuth, async (req, res) => {
  try {
    await db.update(notification)
      .set({ read: true })
      .where(and(eq(notification.id, Number(req.params.id)), eq(notification.userId, req.userId)));
    res.json({ ok: true });
  } catch (err) {
    console.error('[PATCH /social/notifications/:id/read]', err);
    res.status(500).json({ error: 'Failed to mark notification read.' });
  }
});

// ── GET /api/social/follows/:targetId — check follow relationship ─────────────

router.get('/follows/:targetId', requireAuth, async (req, res) => {
  try {
    const { targetId } = req.params as { targetId: string };
    const [iFollow] = await db.select({ id: userFollowing.followerId })
      .from(userFollowing)
      .where(and(eq(userFollowing.followerId, req.userId), eq(userFollowing.followingId, targetId)))
      .limit(1);
    const [followsMe] = await db.select({ id: userFollowing.followerId })
      .from(userFollowing)
      .where(and(eq(userFollowing.followerId, targetId), eq(userFollowing.followingId, req.userId)))
      .limit(1);
    res.json({ following: Boolean(iFollow), followsMe: Boolean(followsMe) });
  } catch (err) {
    console.error('[GET /social/follows/:targetId]', err);
    res.status(500).json({ error: 'Failed to check follow state.' });
  }
});

// ── GET /api/social/following — people I follow ───────────────────────────────

router.get('/following', requireAuth, async (req, res) => {
  try {
    const rows = await db
      .select({
        uid:           userFollowing.followingId,
        displayName:   profile.displayName,
        photoURL:      profile.photoURL,
        level:         profile.level,
        username:      profile.username,
        xp:            profile.xp,
        streak:        userStreak.currentStreak,
        lastStudyDate: userStreak.lastStudyDate,
        followedAt:    userFollowing.createdAt,
      })
      .from(userFollowing)
      .leftJoin(profile, eq(profile.id, userFollowing.followingId))
      .leftJoin(userStreak, eq(userStreak.userId, userFollowing.followingId))
      .where(eq(userFollowing.followerId, req.userId));
    res.json(rows.map(({ lastStudyDate, streak, ...r }) => ({
      ...r,
      streak: effectiveStreak(streak ?? 0, lastStudyDate),
    })));
  } catch (err) {
    console.error('[GET /social/following]', err);
    res.status(500).json({ error: 'Failed to load following list.' });
  }
});

// ── GET /api/social/followers ─────────────────────────────────────────────────

router.get('/followers', requireAuth, async (req, res) => {
  try {
    const rows = await db
      .select({
        uid:           userFollowing.followerId,
        displayName:   profile.displayName,
        photoURL:      profile.photoURL,
        level:         profile.level,
        username:      profile.username,
        xp:            profile.xp,
        streak:        userStreak.currentStreak,
        lastStudyDate: userStreak.lastStudyDate,
        followedAt:    userFollowing.createdAt,
      })
      .from(userFollowing)
      .leftJoin(profile, eq(profile.id, userFollowing.followerId))
      .leftJoin(userStreak, eq(userStreak.userId, userFollowing.followerId))
      .where(eq(userFollowing.followingId, req.userId));
    res.json(rows.map(({ lastStudyDate, streak, ...r }) => ({
      ...r,
      streak: effectiveStreak(streak ?? 0, lastStudyDate),
    })));
  } catch (err) {
    console.error('[GET /social/followers]', err);
    res.status(500).json({ error: 'Failed to load followers.' });
  }
});

// ── GET /api/social/:userId/following — target user's following list ─────────

router.get('/:userId/following', requireAuth, async (req, res) => {
  const { userId } = req.params as { userId: string };
  try {
    const [exists] = await db.select({ id: profile.id }).from(profile).where(eq(profile.id, userId)).limit(1);
    if (!exists) { res.status(404).json({ error: 'User not found.' }); return; }

    const rows = await db
      .select({
        uid:           userFollowing.followingId,
        displayName:   profile.displayName,
        photoURL:      profile.photoURL,
        level:         profile.level,
        username:      profile.username,
        xp:            profile.xp,
        streak:        userStreak.currentStreak,
        lastStudyDate: userStreak.lastStudyDate,
        followedAt:    userFollowing.createdAt,
      })
      .from(userFollowing)
      .leftJoin(profile, eq(profile.id, userFollowing.followingId))
      .leftJoin(userStreak, eq(userStreak.userId, userFollowing.followingId))
      .where(eq(userFollowing.followerId, userId));
    res.json(rows.map(({ lastStudyDate, streak, ...r }) => ({
      ...r,
      streak: effectiveStreak(streak ?? 0, lastStudyDate),
    })));
  } catch (err) {
    console.error('[GET /social/:userId/following]', err);
    res.status(500).json({ error: 'Failed to load following list.' });
  }
});

// ── GET /api/social/:userId/followers — target user's followers list ──────────

router.get('/:userId/followers', requireAuth, async (req, res) => {
  const { userId } = req.params as { userId: string };
  try {
    const [exists] = await db.select({ id: profile.id }).from(profile).where(eq(profile.id, userId)).limit(1);
    if (!exists) { res.status(404).json({ error: 'User not found.' }); return; }

    const rows = await db
      .select({
        uid:           userFollowing.followerId,
        displayName:   profile.displayName,
        photoURL:      profile.photoURL,
        level:         profile.level,
        username:      profile.username,
        xp:            profile.xp,
        streak:        userStreak.currentStreak,
        lastStudyDate: userStreak.lastStudyDate,
        followedAt:    userFollowing.createdAt,
      })
      .from(userFollowing)
      .leftJoin(profile, eq(profile.id, userFollowing.followerId))
      .leftJoin(userStreak, eq(userStreak.userId, userFollowing.followerId))
      .where(eq(userFollowing.followingId, userId));
    res.json(rows.map(({ lastStudyDate, streak, ...r }) => ({
      ...r,
      streak: effectiveStreak(streak ?? 0, lastStudyDate),
    })));
  } catch (err) {
    console.error('[GET /social/:userId/followers]', err);
    res.status(500).json({ error: 'Failed to load followers.' });
  }
});

// ── POST /api/social/follow/:targetId ────────────────────────────────────────

router.post('/follow/:targetId', requireAuth, async (req, res) => {
  try {
    const { targetId } = req.params as { targetId: string };

    if (targetId === req.userId) {
      res.status(400).json({ error: 'You cannot follow yourself.' });
      return;
    }

    // Check if already following before inserting (so we only notify on new follows)
    const [existing] = await db.select({ id: userFollowing.id })
      .from(userFollowing)
      .where(and(eq(userFollowing.followerId, req.userId), eq(userFollowing.followingId, targetId)))
      .limit(1);

    if (existing) {
      res.json({ following: true });
      return;
    }

    await db.insert(userFollowing)
      .values({ followerId: req.userId, followingId: targetId })
      .onConflictDoNothing();

    // Get follower profile for notification (only sent when actually new)
    const [follower] = await db.select({ displayName: profile.displayName, photoURL: profile.photoURL })
      .from(profile).where(eq(profile.id, req.userId)).limit(1);

    const displayName = (follower?.displayName ?? 'Someone').slice(0, 50);

    // Enqueue notification — non-blocking, worker delivers asynchronously.
    // Falls back to direct insert if Redis/queue is unavailable.
    const queued = await enqueueNotification({
      targetUserId:     targetId,
      type:             'follow',
      actorId:          req.userId,
      actorDisplayName: displayName,
      actorPhotoURL:    follower?.photoURL ?? '',
      message:          `${displayName} started following you!`,
    });

    if (!queued) {
      // Queue unavailable — deliver inline as fallback
      await db.insert(notification).values({
        userId:           targetId,
        type:             'follow',
        actorId:          req.userId,
        actorDisplayName: displayName,
        actorPhotoURL:    follower?.photoURL ?? '',
        message:          `${displayName} started following you!`,
      }).catch(() => { /* best-effort */ });
    }

    res.json({ following: true });
  } catch (err) {
    console.error('[POST /social/follow]', err);
    res.status(500).json({ error: 'Failed to follow user.' });
  }
});

// ── DELETE /api/social/follow/:targetId ──────────────────────────────────────

router.delete('/follow/:targetId', requireAuth, async (req, res) => {
  try {
    const { targetId } = req.params as { targetId: string };
    await db.delete(userFollowing)
      .where(and(eq(userFollowing.followerId, req.userId), eq(userFollowing.followingId, targetId)));
    res.json({ following: false });
  } catch (err) {
    console.error('[DELETE /social/follow]', err);
    res.status(500).json({ error: 'Failed to unfollow user.' });
  }
});

export default router;

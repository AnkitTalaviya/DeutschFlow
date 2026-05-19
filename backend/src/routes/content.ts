import { Router } from 'express';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { appConfig, chapterProgress, phrasebookStar, savedStory } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// ── GET /api/content/version-config — app version for force-update ────────────

router.get('/version-config', async (_req, res) => {
  try {
    const [row] = await db.select({ value: appConfig.value })
      .from(appConfig)
      .where(eq(appConfig.key, 'mobile_version_config'))
      .limit(1);
    res.json(row?.value ?? {});
  } catch (err) {
    console.error('[GET /content/version-config]', err);
    res.status(500).json({ error: 'Failed to load version config.' });
  }
});

// ── GET /api/content/chapter-progress — learning path progress ────────────────

router.get('/chapter-progress', requireAuth, async (req, res) => {
  try {
    const rows = await db.select()
      .from(chapterProgress)
      .where(eq(chapterProgress.userId, req.userId));
    res.json(rows);
  } catch (err) {
    console.error('[GET /content/chapter-progress]', err);
    res.status(500).json({ error: 'Failed to load chapter progress.' });
  }
});

// ── POST /api/content/chapter-progress — upsert chapter completion ─────────────

const ChapterSchema = z.object({
  chapterId:         z.string().min(1),
  status:            z.enum(['not_started', 'in_progress', 'completed']).optional(),
  completionPercent: z.number().int().min(0).max(100).optional(),
  quizBestScore:     z.number().int().min(0).max(100).optional(),
});

router.post('/chapter-progress', requireAuth, async (req, res) => {
  try {
    const parsed = ChapterSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { chapterId, ...rest } = parsed.data;

    const [existing] = await db.select({ id: chapterProgress.id, quizBestScore: chapterProgress.quizBestScore })
      .from(chapterProgress)
      .where(and(eq(chapterProgress.userId, req.userId), eq(chapterProgress.chapterId, chapterId)))
      .limit(1);

    if (existing) {
      const safePatch = {
        ...rest,
        quizBestScore: rest.quizBestScore !== undefined
          ? Math.max(rest.quizBestScore, existing.quizBestScore)
          : undefined,
        updatedAt: new Date(),
      };
      const [updated] = await db.update(chapterProgress).set(safePatch)
        .where(eq(chapterProgress.id, existing.id)).returning();
      res.json(updated);
    } else {
      const [created] = await db.insert(chapterProgress)
        .values({ userId: req.userId, chapterId, ...rest }).returning();
      res.json(created);
    }
  } catch (err) {
    console.error('[POST /content/chapter-progress]', err);
    res.status(500).json({ error: 'Failed to update chapter progress.' });
  }
});

// ── Saved stories ─────────────────────────────────────────────────────────────

router.get('/saved-stories', requireAuth, async (req, res) => {
  try {
    const rows = await db.select().from(savedStory).where(eq(savedStory.userId, req.userId));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load saved stories.' });
  }
});

router.post('/saved-stories', requireAuth, async (req, res) => {
  try {
    const { storyId } = z.object({ storyId: z.string().min(1) }).parse(req.body);
    await db.insert(savedStory).values({ userId: req.userId, storyId }).onConflictDoNothing();
    res.json({ saved: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save story.' });
  }
});

router.delete('/saved-stories/:storyId', requireAuth, async (req, res) => {
  try {
    const { storyId } = req.params as { storyId: string };
    await db.delete(savedStory)
      .where(and(eq(savedStory.userId, req.userId), eq(savedStory.storyId, storyId)));
    res.json({ saved: false });
  } catch (err) {
    res.status(500).json({ error: 'Failed to unsave story.' });
  }
});

// ── Phrasebook stars ──────────────────────────────────────────────────────────

router.get('/phrasebook-stars', requireAuth, async (req, res) => {
  try {
    const rows = await db.select().from(phrasebookStar).where(eq(phrasebookStar.userId, req.userId));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load phrasebook stars.' });
  }
});

router.post('/phrasebook-stars/:phraseId', requireAuth, async (req, res) => {
  try {
    const { phraseId } = req.params as { phraseId: string };
    await db.insert(phrasebookStar)
      .values({ userId: req.userId, phraseId })
      .onConflictDoNothing();
    res.json({ starred: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to star phrase.' });
  }
});

router.delete('/phrasebook-stars/:phraseId', requireAuth, async (req, res) => {
  try {
    const { phraseId } = req.params as { phraseId: string };
    await db.delete(phrasebookStar)
      .where(and(eq(phrasebookStar.userId, req.userId), eq(phrasebookStar.phraseId, phraseId)));
    res.json({ starred: false });
  } catch (err) {
    res.status(500).json({ error: 'Failed to unstar phrase.' });
  }
});

export default router;

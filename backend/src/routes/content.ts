import { Router } from 'express';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { appConfig, chapterProgress, phrasebookStar, savedStory } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { ALL_GRAMMAR_TOPICS, getGrammarTopicsByLevel, getGrammarTopicById } from '../content/grammar/index.js';
import { ALL_FLASHCARDS, getFlashcardsByLevel, getFlashcardsByTheme, getFlashcardThemes } from '../content/flashcards/index.js';
import { PHRASEBOOK_SCENARIOS } from '../content/phrasebook/index.js';
import { ALL_CHAPTERS, getChaptersByLevel, getChapterById } from '../content/learn/index.js';
import { ACHIEVEMENTS } from '../content/achievements/index.js';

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

// ── Static content endpoints — authenticated ──────────────────────────────────
// Course content (grammar, flashcards, phrasebook, chapters) is proprietary.
// Requiring auth prevents scrapers from bulk-downloading the entire corpus.
// /version-config stays public — it is needed before auth to show force-update prompts.

// GET /api/content/grammar?level=A1
router.get('/grammar', requireAuth, (_req, res) => {
  const level = _req.query.level as string | undefined;
  if (level) {
    const valid = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    if (!valid.includes(level)) {
      res.status(400).json({ error: 'Invalid level.' });
      return;
    }
    res.json(getGrammarTopicsByLevel(level as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'));
  } else {
    res.json(ALL_GRAMMAR_TOPICS);
  }
});

// GET /api/content/grammar/:id
router.get('/grammar/:id', requireAuth, (req, res) => {
  const topic = getGrammarTopicById(req.params['id'] as string);
  if (!topic) {
    res.status(404).json({ error: 'Grammar topic not found.' });
    return;
  }
  res.json(topic);
});

// GET /api/content/flashcards?level=A1&theme=Greetings
router.get('/flashcards', requireAuth, (_req, res) => {
  const level = _req.query.level as string | undefined;
  const theme = _req.query.theme as string | undefined;
  const valid = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  if (level && !valid.includes(level)) {
    res.status(400).json({ error: 'Invalid level.' });
    return;
  }

  let cards = level
    ? getFlashcardsByLevel(level as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2')
    : ALL_FLASHCARDS;

  if (theme) {
    cards = getFlashcardsByTheme(theme, level as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | undefined);
  }

  res.json(cards);
});

// GET /api/content/flashcard-themes?level=A1
router.get('/flashcard-themes', requireAuth, (_req, res) => {
  const level = _req.query.level as string | undefined;
  const valid = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  if (level && !valid.includes(level)) {
    res.status(400).json({ error: 'Invalid level.' });
    return;
  }
  res.json(getFlashcardThemes(level as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | undefined));
});

// GET /api/content/phrasebook
router.get('/phrasebook', requireAuth, (_req, res) => {
  res.json(PHRASEBOOK_SCENARIOS);
});

// GET /api/content/learn?level=A1
router.get('/learn', requireAuth, (_req, res) => {
  const level = _req.query.level as string | undefined;
  if (level) {
    const valid = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    if (!valid.includes(level)) {
      res.status(400).json({ error: 'Invalid level.' });
      return;
    }
    res.json(getChaptersByLevel(level as 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'));
  } else {
    res.json(ALL_CHAPTERS);
  }
});

// GET /api/content/learn/:id
router.get('/learn/:id', requireAuth, (req, res) => {
  const chapter = getChapterById(req.params['id'] as string);
  if (!chapter) {
    res.status(404).json({ error: 'Chapter not found.' });
    return;
  }
  res.json(chapter);
});

// GET /api/content/achievements
router.get('/achievements', requireAuth, (_req, res) => {
  res.json(ACHIEVEMENTS);
});

export default router;

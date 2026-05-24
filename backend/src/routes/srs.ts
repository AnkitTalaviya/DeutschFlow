import { Router } from 'express';
import { and, eq, lte, sql } from 'drizzle-orm';
import { z } from 'zod';
import { v4 as uuid } from 'uuid';
import { db } from '../db/client.js';
import { srsItem } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { applyRating, type SRSRating } from '../lib/sm2.js';

const router = Router();

// ── GET /api/srs — fetch user's cards (paginated) ────────────────────────────
// Default: 200 cards. Max: 500. Use ?limit=N&offset=M for pagination.
// Without pagination, a user with 5000 cards would send a 5 MB response
// on every app open — paginating also improves mobile cold-start time.

router.get('/', requireAuth, async (req, res) => {
  try {
    const limit  = Math.min(Number(req.query.limit  ?? 200), 500);
    const offset = Math.max(Number(req.query.offset ?? 0),   0);
    const items = await db.select().from(srsItem)
      .where(eq(srsItem.userId, req.userId))
      .limit(limit)
      .offset(offset);
    res.json(items);
  } catch (err) {
    console.error('[GET /srs]', err);
    res.status(500).json({ error: 'Failed to load SRS deck.' });
  }
});

// ── GET /api/srs/due — cards due for review ───────────────────────────────────

router.get('/due', requireAuth, async (req, res) => {
  try {
    const items = await db.select().from(srsItem).where(
      and(
        eq(srsItem.userId, req.userId),
        lte(srsItem.nextReview, new Date()),
      ),
    );
    res.json(items);
  } catch (err) {
    console.error('[GET /srs/due]', err);
    res.status(500).json({ error: 'Failed to load due cards.' });
  }
});

// ── POST /api/srs — create a card ────────────────────────────────────────────

const CreateSchema = z.object({
  word:          z.string().min(1).max(200),
  translation:   z.string().min(1).max(500),
  article:       z.string().max(4).optional(),
  gender:        z.string().optional(),
  partOfSpeech:  z.string().optional(),
  pronunciation: z.string().optional(),
  example:       z.string().optional(),
  examples:      z.array(z.object({ de: z.string(), en: z.string() })).optional(),
  level:         z.string().optional(),
  theme:         z.string().optional(),
  tags:          z.array(z.string()).optional(),
  notes:         z.string().optional(),
  source:        z.enum(['manual', 'ai', 'system']).optional(),
  staticId:      z.string().optional(),
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const parsed = CreateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { data } = parsed;
    const id = uuid();

    const [created] = await db.insert(srsItem).values({
      id,
      userId:        req.userId,
      word:          data.word,
      normalizedWord: data.word.toLowerCase().trim(),
      translation:   data.translation,
      article:       data.article,
      gender:        data.gender,
      partOfSpeech:  data.partOfSpeech,
      pronunciation: data.pronunciation,
      example:       data.example,
      examples:      (data.examples ?? []) as Array<{ de: string; en: string }>,
      level:         data.level ?? 'A1',
      theme:         data.theme ?? '',
      tags:          data.tags ?? [],
      notes:         data.notes ?? '',
      source:        data.source ?? 'manual',
      staticId:      data.staticId ?? '',
      nextReview:    new Date(),
    }).returning();

    res.status(201).json(created);
  } catch (err) {
    console.error('[POST /srs]', err);
    res.status(500).json({ error: 'Failed to create card.' });
  }
});

// ── POST /api/srs/bulk — create multiple cards ────────────────────────────────

const MAX_BULK_CARDS = 200;

router.post('/bulk', requireAuth, async (req, res) => {
  try {
    const cards = z.array(CreateSchema).max(MAX_BULK_CARDS, `Bulk import limited to ${MAX_BULK_CARDS} cards per request.`).safeParse(req.body);
    if (!cards.success) {
      res.status(400).json({ error: cards.error.flatten().fieldErrors });
      return;
    }

    const rows = cards.data.map((data) => ({
      id:            uuid(),
      userId:        req.userId,
      word:          data.word,
      normalizedWord: data.word.toLowerCase().trim(),
      translation:   data.translation,
      article:       data.article,
      gender:        data.gender,
      partOfSpeech:  data.partOfSpeech,
      pronunciation: data.pronunciation,
      example:       data.example,
      examples:      (data.examples ?? []) as Array<{ de: string; en: string }>,
      level:         data.level ?? 'A1',
      theme:         data.theme ?? '',
      tags:          data.tags ?? [],
      notes:         data.notes ?? '',
      source:        (data.source ?? 'manual') as 'manual' | 'ai' | 'system',
      staticId:      data.staticId ?? '',
      nextReview:    new Date(),
    }));

    const created = await db.insert(srsItem).values(rows)
      .onConflictDoNothing()
      .returning();

    res.status(201).json({ created: created.length, items: created });
  } catch (err) {
    console.error('[POST /srs/bulk]', err);
    res.status(500).json({ error: 'Failed to bulk-create cards.' });
  }
});

// ── PATCH /api/srs/:id — update card metadata ─────────────────────────────────

const UpdateSchema = CreateSchema.partial();

router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const [existing] = await db.select({ userId: srsItem.userId })
      .from(srsItem).where(eq(srsItem.id, id)).limit(1);

    if (!existing || existing.userId !== req.userId) {
      res.status(403).json({ error: 'Card not found or not yours.' });
      return;
    }

    const parsed = UpdateSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { examples, ...rest } = parsed.data;
    const [updated] = await db.update(srsItem)
      .set({
        ...rest,
        ...(examples !== undefined ? { examples: examples as Array<{ de: string; en: string }> } : {}),
        updatedAt: new Date(),
      })
      .where(eq(srsItem.id, id))
      .returning();

    res.json(updated);
  } catch (err) {
    console.error('[PATCH /srs/:id]', err);
    res.status(500).json({ error: 'Failed to update card.' });
  }
});

// ── DELETE /api/srs/:id ───────────────────────────────────────────────────────

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const [existing] = await db.select({ userId: srsItem.userId })
      .from(srsItem).where(eq(srsItem.id, id)).limit(1);

    if (!existing || existing.userId !== req.userId) {
      res.status(403).json({ error: 'Card not found or not yours.' });
      return;
    }

    await db.delete(srsItem).where(eq(srsItem.id, id));
    res.json({ deleted: true });
  } catch (err) {
    console.error('[DELETE /srs/:id]', err);
    res.status(500).json({ error: 'Failed to delete card.' });
  }
});

// ── POST /api/srs/:id/star — toggle star ──────────────────────────────────────

router.post('/:id/star', requireAuth, async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const [existing] = await db.select({ userId: srsItem.userId, isStarred: srsItem.isStarred })
      .from(srsItem).where(eq(srsItem.id, id)).limit(1);

    if (!existing || existing.userId !== req.userId) {
      res.status(403).json({ error: 'Card not found or not yours.' });
      return;
    }

    const next = typeof req.body.value === 'boolean' ? req.body.value : !existing.isStarred;
    const [updated] = await db.update(srsItem)
      .set({ isStarred: next, updatedAt: new Date() })
      .where(eq(srsItem.id, id))
      .returning({ isStarred: srsItem.isStarred });

    res.json({ isStarred: updated.isStarred });
  } catch (err) {
    console.error('[POST /srs/:id/star]', err);
    res.status(500).json({ error: 'Failed to toggle star.' });
  }
});

// ── POST /api/srs/:id/review — SM-2 review ───────────────────────────────────

const RatingSchema = z.object({
  rating: z.enum(['again', 'hard', 'good', 'easy']),
});

router.post('/:id/review', requireAuth, async (req, res) => {
  try {
    const { id } = req.params as { id: string };
    const parsed = RatingSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'rating must be again | hard | good | easy' });
      return;
    }

    const [card] = await db.select().from(srsItem)
      .where(eq(srsItem.id, id)).limit(1);

    if (!card || card.userId !== req.userId) {
      res.status(403).json({ error: 'Card not found or not yours.' });
      return;
    }

    const result = applyRating(
      {
        status:          card.status,
        interval:        card.interval,
        easeFactor:      card.easeFactor,
        repetitionCount: card.repetitionCount,
        correctCount:    card.correctCount,
        mistakeCount:    card.mistakeCount,
        lapseCount:      card.lapseCount,
        stability:       card.stability,
        difficulty:      card.difficulty,
        leech:           card.leech,
        reviewHistory:   (card.reviewHistory as never[]) ?? [],
      },
      parsed.data.rating as SRSRating,
    );

    if (result.mastered) {
      await db.delete(srsItem).where(eq(srsItem.id, id));
      res.json({ ...result, deleted: true });
      return;
    }

    const [updated] = await db.update(srsItem)
      .set({
        status:          result.status,
        interval:        result.interval,
        easeFactor:      result.easeFactor,
        repetitionCount: result.repetitionCount,
        correctCount:    result.correctCount,
        mistakeCount:    result.mistakeCount,
        lapseCount:      result.lapseCount,
        stability:       result.stability,
        difficulty:      result.difficulty,
        leech:           result.leech,
        nextReview:      result.nextReview,
        lastReviewedAt:  result.lastReviewedAt,
        lastSeenAt:      result.lastSeenAt,
        reviewHistory:   (result.reviewHistory ?? []).slice(-100),
        updatedAt:       new Date(),
      })
      .where(eq(srsItem.id, id))
      .returning();

    res.json({ ...result, card: updated });
  } catch (err) {
    console.error('[POST /srs/:id/review]', err);
    res.status(500).json({ error: 'Review failed.' });
  }
});

export default router;

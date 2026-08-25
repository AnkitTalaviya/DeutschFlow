import { Router } from 'express';
import { and, eq, lte, ne, sql } from 'drizzle-orm';
import { z } from 'zod';
import { v4 as uuid } from 'uuid';
import { db } from '../db/client.js';
import { srsItem } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { type SRSRating } from '../lib/sm2.js';
import { initCard, scheduleReview, FsrsRating, type FsrsScheduleResult } from '../lib/fsrs.js';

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
  plural:        z.string().optional(),
  forms:         z.object({
    present:   z.string().optional(),
    preterite: z.string().optional(),
    perfect:   z.string().optional(),
  }).nullable().optional(),
  example:       z.string().optional(),
  examples:      z.array(z.object({ de: z.string(), en: z.string() })).optional(),
  level:         z.string().optional(),
  theme:         z.string().optional(),
  tags:          z.array(z.string()).optional(),
  notes:         z.string().optional(),
  // Accept every source the frontend can emit (FlashcardSource) plus 'system'
  // for backend-generated cards. The DB column is free text, so this only
  // guards the shape — a too-narrow enum here 400s legitimate bulk imports
  // (e.g. static "pre-generated" decks send source: 'static').
  source:        z.enum(['manual', 'custom', 'ai', 'theme', 'dictionary', 'imported', 'static', 'system']).optional(),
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
      plural:        data.plural,
      forms:         data.forms ?? null,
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
      plural:        data.plural,
      forms:         data.forms ?? null,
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

// ── POST /api/srs/reset — clear one Quick-Practice bucket ────────────────────
// User-initiated (never automatic). Resets the SRS progress of every card in a
// bucket back to a pristine "new" card and clears its review history, so the
// bucket's count drops to zero:
//   due         → cards currently due (excl. new) go back to New
//   learn_again → cards marked "learn again" go back to New
//   starred     → starred cards are un-starred (and their history cleared)

router.post('/reset', requireAuth, async (req, res) => {
  try {
    const parsed = z.object({ scope: z.enum(['due', 'starred', 'learn_again']) }).safeParse(req.body ?? {});
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }
    const now = new Date();
    const base = {
      status:          'new' as const,
      interval:        1,
      easeFactor:      2.5,
      nextReview:      now,
      repetitionCount: 0,
      correctCount:    0,
      mistakeCount:    0,
      lapseCount:      0,
      stability:       0,
      difficulty:      5.0,
      leech:           false,
      lastReviewedAt:  null,
      lastSeenAt:      null,
      reviewHistory:   [] as never[],
      updatedAt:       now,
    };
    // Un-starring is what makes the Starred count reach zero.
    const resetValues = parsed.data.scope === 'starred' ? { ...base, isStarred: false } : base;

    const where =
      parsed.data.scope === 'due'
        ? and(eq(srsItem.userId, req.userId), lte(srsItem.nextReview, now), ne(srsItem.status, 'new'))
        : parsed.data.scope === 'starred'
        ? and(eq(srsItem.userId, req.userId), eq(srsItem.isStarred, true))
        : and(eq(srsItem.userId, req.userId), eq(srsItem.status, 'learn_again'));

    const updated = await db.update(srsItem).set(resetValues).where(where)
      .returning({ id: srsItem.id });

    res.json({ reset: updated.length, scope: parsed.data.scope });
  } catch (err) {
    console.error('[POST /srs/reset]', err);
    res.status(500).json({ error: 'Failed to reset cards.' });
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
      .where(and(eq(srsItem.id, id), eq(srsItem.userId, req.userId)))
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

    await db.delete(srsItem).where(and(eq(srsItem.id, id), eq(srsItem.userId, req.userId)));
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
      .where(and(eq(srsItem.id, id), eq(srsItem.userId, req.userId)))
      .returning({ isStarred: srsItem.isStarred });

    res.json({ isStarred: updated.isStarred });
  } catch (err) {
    console.error('[POST /srs/:id/star]', err);
    res.status(500).json({ error: 'Failed to toggle star.' });
  }
});

// ── POST /api/srs/:id/review — FSRS v4.5 review ──────────────────────────────

const FSRS_RATING_MAP: Record<SRSRating, typeof FsrsRating[keyof typeof FsrsRating]> = {
  again: FsrsRating.Again,
  hard:  FsrsRating.Hard,
  good:  FsrsRating.Good,
  easy:  FsrsRating.Easy,
};
const QUALITY_MAP: Record<SRSRating, number> = { again: 1, hard: 2, good: 4, easy: 5 };
const LEECH_THRESHOLD = 5;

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

    const rating  = parsed.data.rating as SRSRating;
    const fsrsRating = FSRS_RATING_MAP[rating];
    const now = new Date();

    // Route: new cards (S=0 sentinel) → initCard; all others → scheduleReview
    let fsrsResult: FsrsScheduleResult;
    if (card.status === 'new') {
      fsrsResult = initCard(fsrsRating);
    } else {
      // Guard: non-new cards that weren't migrated yet may still have stability=0
      const s = card.stability > 0 ? card.stability : Math.max(1, card.interval);
      const d = card.difficulty > 0 ? card.difficulty : 5.0;
      const elapsedDays = card.lastReviewedAt
        ? Math.max(0, (now.getTime() - (card.lastReviewedAt as Date).getTime()) / 86_400_000)
        : card.interval;
      fsrsResult = scheduleReview({ stability: s, difficulty: d }, fsrsRating, elapsedDays);
    }

    const isAgain = rating === 'again';
    const nextIntervalDays = fsrsResult.intervalDays;

    // Status transitions (FSRS computes S/D/interval; status logic is independent)
    let nextStatus: typeof card.status;
    if (card.status === 'new' || card.status === 'learning') {
      nextStatus = isAgain ? 'learning' : (nextIntervalDays >= 365 ? 'mastered' : 'review');
    } else if (isAgain) {
      nextStatus = 'learn_again';
    } else {
      nextStatus = nextIntervalDays >= 365 ? 'mastered' : 'review';
    }

    const nextLapses = isAgain ? card.lapseCount + 1 : card.lapseCount;
    const nextLeech  = nextLapses >= LEECH_THRESHOLD;
    if (nextLeech) nextStatus = 'leech';

    const isCorrect = !isAgain;
    const quality   = QUALITY_MAP[rating];
    const nextReps  = isAgain ? 0 : card.repetitionCount + 1;
    const nextReview = new Date(now.getTime() + nextIntervalDays * 86_400_000);

    const historyEntry = {
      reviewedAt:     now.toISOString(),
      rating,
      quality,
      intervalAfter:  nextIntervalDays,
      stabilityAfter: fsrsResult.stability,
    };
    const reviewHistory = [...((card.reviewHistory as never[]) ?? []), historyEntry].slice(-100);

    if (nextStatus === 'mastered') {
      await db.delete(srsItem).where(and(eq(srsItem.id, id), eq(srsItem.userId, req.userId)));
      res.json({
        status:         nextStatus,
        stability:      fsrsResult.stability,
        difficulty:     fsrsResult.difficulty,
        retrievability: fsrsResult.retrievability,
        interval:       nextIntervalDays,
        nextReview,
        quality,
        mastered:       true,
        deleted:        true,
      });
      return;
    }

    const [updated] = await db.update(srsItem)
      .set({
        status:          nextStatus,
        interval:        nextIntervalDays,
        stability:       fsrsResult.stability,
        difficulty:      fsrsResult.difficulty,
        repetitionCount: nextReps,
        correctCount:    (card.correctCount ?? 0) + (isCorrect ? 1 : 0),
        mistakeCount:    (card.mistakeCount  ?? 0) + (isCorrect ? 0 : 1),
        lapseCount:      nextLapses,
        leech:           nextLeech,
        nextReview,
        lastReviewedAt:  now,
        lastSeenAt:      now,
        reviewHistory,
        updatedAt:       now,
      })
      .where(and(eq(srsItem.id, id), eq(srsItem.userId, req.userId)))
      .returning();

    res.json({
      status:         nextStatus,
      stability:      fsrsResult.stability,
      difficulty:     fsrsResult.difficulty,
      retrievability: fsrsResult.retrievability,
      interval:       nextIntervalDays,
      nextReview,
      quality,
      mastered:       false,
      card:           updated,
    });
  } catch (err) {
    console.error('[POST /srs/:id/review]', err);
    res.status(500).json({ error: 'Review failed.' });
  }
});

export default router;

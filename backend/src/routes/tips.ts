import { Router } from 'express';
import { and, desc, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { dailyTip } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

function todayDate(): string {
  return new Date().toISOString().slice(0, 10);
}

// ── GET /api/tips/today — today's tip for authenticated user ──────────────────

router.get('/today', requireAuth, async (req, res) => {
  try {
    const [row] = await db.select()
      .from(dailyTip)
      .where(and(eq(dailyTip.userId, req.userId), eq(dailyTip.date, todayDate())))
      .limit(1);
    res.json(row ?? null);
  } catch (err) {
    console.error('[GET /tips/today]', err);
    res.status(500).json({ error: 'Failed to load daily tip.' });
  }
});

// ── GET /api/tips/history — user's tip history (saved only optional) ──────────

router.get('/history', requireAuth, async (req, res) => {
  try {
    const savedOnly = req.query.saved === 'true';
    const rows = await db.select()
      .from(dailyTip)
      .where(
        savedOnly
          ? and(eq(dailyTip.userId, req.userId), eq(dailyTip.saved, true))
          : eq(dailyTip.userId, req.userId),
      )
      .orderBy(desc(dailyTip.date))
      .limit(50);
    res.json(rows);
  } catch (err) {
    console.error('[GET /tips/history]', err);
    res.status(500).json({ error: 'Failed to load tip history.' });
  }
});

// ── POST /api/tips — save a newly generated tip ───────────────────────────────

const CreateTipSchema = z.object({
  date:        z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  level:       z.enum(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']),
  category:    z.string().min(1),
  title:       z.string().min(1),
  tip:         z.string().min(1),
  examples:    z.array(z.object({ german: z.string(), english: z.string() })).optional(),
  memoryTrick: z.string().optional(),
  proTip:      z.string().optional(),
});

router.post('/', requireAuth, async (req, res) => {
  try {
    const parsed = CreateTipSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { date, level, category, title, tip, examples, memoryTrick, proTip } = parsed.data;
    const [row] = await db.insert(dailyTip)
      .values({
        userId: req.userId, date, level, category, title, tip, memoryTrick, proTip,
        examples: (examples ?? []) as Array<{ german: string; english: string }>,
      })
      .returning();
    res.status(201).json(row);
  } catch (err) {
    console.error('[POST /tips]', err);
    res.status(500).json({ error: 'Failed to create tip.' });
  }
});

// ── PATCH /api/tips/:id — update helpful/saved fields ────────────────────────

const UpdateTipSchema = z.object({
  helpful: z.boolean().nullable().optional(),
  saved:   z.boolean().optional(),
});

router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid tip id.' });
      return;
    }

    const parsed = UpdateTipSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const [row] = await db.update(dailyTip)
      .set(parsed.data)
      .where(and(eq(dailyTip.id, id), eq(dailyTip.userId, req.userId)))
      .returning();

    if (!row) {
      res.status(404).json({ error: 'Tip not found.' });
      return;
    }

    res.json(row);
  } catch (err) {
    console.error('[PATCH /tips/:id]', err);
    res.status(500).json({ error: 'Failed to update tip.' });
  }
});

// ── DELETE /api/tips/:id — delete a tip (for regenerate flow) ────────────────

router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid tip id.' });
      return;
    }

    await db.delete(dailyTip)
      .where(and(eq(dailyTip.id, id), eq(dailyTip.userId, req.userId)));

    res.json({ deleted: true });
  } catch (err) {
    console.error('[DELETE /tips/:id]', err);
    res.status(500).json({ error: 'Failed to delete tip.' });
  }
});

export default router;

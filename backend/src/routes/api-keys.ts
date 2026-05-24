import { Router } from 'express';
import { and, eq } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../db/client.js';
import { userApiKey } from '../db/schema.js';
import { requireAuth } from '../middleware/auth.js';
import { encrypt, decrypt, maskApiKey } from '../lib/crypto.js';
import { callGemini, GeminiError } from '../lib/gemini.js';
import { logger } from '../lib/logger.js';

const router = Router();

// Gemini keys are ~39-char base64url strings, but accept up to 200 to be safe
const KEY_SCHEMA = z.string().min(20).max(200).regex(/^[A-Za-z0-9_\-]+$/, 'Invalid key format');

// ── GET /api/user/api-keys — return key status (never the raw key) ───────────

router.get('/', requireAuth, async (req, res) => {
  try {
    const row = await db.select({
      provider:   userApiKey.provider,
      keyPreview: userApiKey.keyPreview,
      isActive:   userApiKey.isActive,
      lastUsedAt: userApiKey.lastUsedAt,
      createdAt:  userApiKey.createdAt,
    })
      .from(userApiKey)
      .where(eq(userApiKey.userId, req.userId))
      .limit(1)
      .then((rows) => rows[0] ?? null);

    if (!row) {
      res.json({ hasKey: false, keyPreview: null, lastUsedAt: null });
      return;
    }

    res.json({
      hasKey:     true,
      provider:   row.provider,
      keyPreview: row.keyPreview,
      isActive:   row.isActive,
      lastUsedAt: row.lastUsedAt,
      createdAt:  row.createdAt,
    });
  } catch (err) {
    logger.error('api-keys:get failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to load API key status.' });
  }
});

// ── PUT /api/user/api-keys — save (or replace) a Gemini key ─────────────────
// Validates the key against Gemini before storing. Returns 400 on invalid key.

router.put('/', requireAuth, async (req, res) => {
  try {
    const parsed = z.object({ key: KEY_SCHEMA }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid key format.' });
      return;
    }

    const rawKey = parsed.data.key;

    // ── Validate the key is actually accepted by Gemini ──────────────────────
    try {
      await callGemini({
        apiKey: rawKey,
        prompt: "Reply with exactly the word: ok",
        model:  'gemini-2.0-flash-lite',
      });
    } catch (err) {
      if (err instanceof GeminiError && err.status === 400) {
        res.status(400).json({ error: 'Gemini rejected this key. Check the key is correct and has access to the Gemini API.' });
        return;
      }
      // 403 = key invalid / permission denied
      if (err instanceof GeminiError && err.status === 403) {
        res.status(400).json({ error: 'Gemini API key is invalid or lacks permission.' });
        return;
      }
      // Network/5xx errors — don't block saving; log and continue
      logger.warn('api-keys:validate-call-failed', { userId: req.userId, status: err instanceof GeminiError ? err.status : 'unknown' });
    }

    const encryptedKey = encrypt(rawKey);
    const keyPreview   = maskApiKey(rawKey);
    const now          = new Date();

    // Upsert: one key per user (unique index on userId+provider)
    const existing = await db.select({ id: userApiKey.id })
      .from(userApiKey)
      .where(eq(userApiKey.userId, req.userId))
      .limit(1)
      .then((rows) => rows[0] ?? null);

    if (existing) {
      await db.update(userApiKey)
        .set({ encryptedKey, keyPreview, isActive: true, updatedAt: now })
        .where(eq(userApiKey.id, existing.id));
    } else {
      await db.insert(userApiKey).values({
        userId:       req.userId,
        provider:     'gemini',
        encryptedKey,
        keyPreview,
        isActive:     true,
        updatedAt:    now,
      });
    }

    logger.info('api-keys:saved', { userId: req.userId, cid: req.correlationId });
    res.json({ ok: true, keyPreview });
  } catch (err) {
    logger.error('api-keys:put failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to save API key.' });
  }
});

// ── POST /api/user/api-keys/validate — test an unsaved key without storing it ─

router.post('/validate', requireAuth, async (req, res) => {
  try {
    const parsed = z.object({ key: KEY_SCHEMA }).safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid key format.' });
      return;
    }

    try {
      await callGemini({
        apiKey: parsed.data.key,
        prompt: "Reply with exactly the word: ok",
        model:  'gemini-2.0-flash-lite',
      });
    } catch (err) {
      res.json({ valid: false, reason: err instanceof GeminiError ? err.message : 'Validation failed.' });
      return;
    }

    res.json({ valid: true });
  } catch (err) {
    logger.error('api-keys:validate failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Validation request failed.' });
  }
});

// ── DELETE /api/user/api-keys — remove stored key ────────────────────────────

router.delete('/', requireAuth, async (req, res) => {
  try {
    await db.delete(userApiKey)
      .where(
        and(
          eq(userApiKey.userId, req.userId),
        ),
      );

    logger.info('api-keys:deleted', { userId: req.userId, cid: req.correlationId });
    res.json({ ok: true });
  } catch (err) {
    logger.error('api-keys:delete failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Failed to remove API key.' });
  }
});

export default router;

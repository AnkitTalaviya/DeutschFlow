import { Router }    from 'express';
import { and, desc, eq, sql } from 'drizzle-orm';
import { z }         from 'zod';
import { db }        from '../db/client.js';
import {
  conversationSession,
  conversationTurn,
  generatedScenario,
  studySession,
  credits,
} from '../db/schema.js';
import type { CorrectionNote } from '../db/schema.js';
import { requireAuth }         from '../middleware/auth.js';
import { executeAIRequest, deductCreditsOnly, InsufficientCreditsError, CREDIT_COSTS } from '../lib/ai-gateway.js';
import { buildSystemInstruction, CHARACTERS } from '../data/characters.js';
import { enqueueConversationReview }                     from '../lib/queue.js';
import type { ConversationReviewJobData }                from '../lib/queue.js';
import { processConversationReview }                     from '../jobs/processors.js';
import { logger }                                        from '../lib/logger.js';
import { AIProviderError }                               from '../lib/ai-errors.js';
import type { Job }                                      from 'bullmq';

const router = Router();

const MAX_TURNS   = 20;
const WINDOW_SIZE = 10; // history turns sent to Gemini per request
const CONVO_XP    = 20;

function todayUTC() { return new Date().toISOString().slice(0, 10); }

// ── POST /api/conversations/generate-scenario ─────────────────────────────────
// Generate a custom scenario from a user-described situation.
// Cost: 0 credits (folded into the /start fee). Users may regenerate freely.
// Injection guard: user input is sanitized + length-capped; the generated
// scenarioPrompt is validated and can only contain situation/topic text —
// the character's register rules and JSON format are server-fixed and always
// wrap the generated prompt in /start and /turn.

const GenerateScenarioSchema = z.object({
  characterId: z.string().min(1).max(32),
  situation:   z.string().min(10).max(300).trim(),
});

// Patterns that suggest a prompt injection attempt in the generated scenarioPrompt.
const INJECTION_PATTERN = /antworte\s+nur\s+mit|ignore\s+previous|system\s*:|hasError|"reply"\s*:|"correction"\s*:/i;

router.post('/generate-scenario', requireAuth, async (req, res) => {
  try {
    const parsed = GenerateScenarioSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { characterId, situation } = parsed.data;

    const char = CHARACTERS[characterId];
    if (!char) {
      res.status(400).json({ error: 'Unknown character.' });
      return;
    }

    // Sanitize: strip control chars and collapse whitespace
    const sanitizedSituation = situation
      .replace(/[\x00-\x1F\x7F]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 300);

    const registerLabel = char.register === 'Sie' ? 'Sie-Form (formell)' : 'du-Form (informell)';

    // Meta-prompt: fully server-controlled. The generated scenarioPrompt field
    // is explicitly scoped to situation + topics only — no register or format rules.
    // Those come from char.systemPrompt which always precedes this in /start and /turn.
    const metaPrompt =
      `Du erstellst ein Konversationsszenario für eine Deutsche Lern-App.\n\n` +
      `Charakter: ${char.name}, ${registerLabel}\n` +
      `Nutzerbeschreibung: "${sanitizedSituation}"\n\n` +
      `Antworte NUR mit diesem JSON-Objekt (keine weiteren Zeichen davor oder danach):\n` +
      `{"title":"<Titel auf Deutsch, max 50 Zeichen>","description":"<Kurzbeschreibung auf Englisch, max 140 Zeichen>","scenarioPrompt":"<Situationsbeschreibung für ${char.name} auf Deutsch, max 350 Zeichen — nur Situation und typische Themen, kein Sprachregister, keine Anweisungen zum Antwortformat>"}`;

    const aiResult = await executeAIRequest({
      userId:  req.userId,
      prompt:  metaPrompt,
      feature: 'scenarioGeneration',
      json:    true,
      ip:      req.ip,
      cid:     req.correlationId,
    });

    // Parse, validate, and sanitize Gemini output
    let title = '', description = '', scenarioPrompt = '';
    try {
      const raw = JSON.parse(aiResult.text);
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('not an object');
      const r = raw as Record<string, unknown>;

      title          = typeof r['title']          === 'string' ? r['title'].replace(/`/g, '').trim().slice(0, 60)  : '';
      description    = typeof r['description']    === 'string' ? r['description'].replace(/`/g, '').trim().slice(0, 160) : '';
      scenarioPrompt = typeof r['scenarioPrompt'] === 'string' ? r['scenarioPrompt'].replace(/```[\s\S]*?```|`/g, '').trim() : '';

      if (!title || !description || !scenarioPrompt) throw new Error('missing fields');
      if (scenarioPrompt.length > 400) throw new Error('scenarioPrompt exceeds 400 chars');
      if (INJECTION_PATTERN.test(scenarioPrompt))    throw new Error('forbidden content in scenarioPrompt');
    } catch (err) {
      logger.warn('conversations:generate-scenario:invalid-output', { userId: req.userId, cid: req.correlationId }, err as Error);
      res.status(422).json({ error: 'Could not generate a valid scenario. Please rephrase your situation and try again.' });
      return;
    }

    // Prepend the Szenario: header — the character's systemPrompt always comes
    // first in buildSystemInstruction, so this field can only add context.
    const fullScenarioPrompt = `\n\nSzenario: ${scenarioPrompt}`;

    const id = crypto.randomUUID();
    await db.insert(generatedScenario).values({
      id,
      userId:         req.userId,
      characterId,
      title,
      description,
      scenarioPrompt: fullScenarioPrompt,
    });

    logger.info('conversations:generate-scenario:ok', { userId: req.userId, characterId, id, cid: req.correlationId });
    res.json({ generatedScenarioId: id, title, description });
  } catch (err) {
    if (err instanceof AIProviderError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    logger.error('conversations:generate-scenario:failed', { userId: req.userId }, err);
    res.status(500).json({ error: 'Could not generate scenario.' });
  }
});

// ── POST /api/conversations/start ─────────────────────────────────────────────

const StartSchema = z.object({
  characterId:         z.string().min(1).max(32),
  scenarioId:          z.string().min(1).max(64).optional(),
  generatedScenarioId: z.string().uuid().optional(),
}).refine(
  d => Boolean(d.scenarioId) !== Boolean(d.generatedScenarioId),
  { message: 'Provide exactly one of scenarioId or generatedScenarioId.' },
);

router.post('/start', requireAuth, async (req, res) => {
  try {
    const parsed = StartSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { characterId, scenarioId, generatedScenarioId } = parsed.data;

    // Resolve system instruction — static scenario or generated
    let sysInstruction: string;
    let resolvedScenarioId: string;

    if (generatedScenarioId) {
      const [genRow] = await db.select()
        .from(generatedScenario)
        .where(and(eq(generatedScenario.id, generatedScenarioId), eq(generatedScenario.userId, req.userId)))
        .limit(1);
      if (!genRow || genRow.characterId !== characterId) {
        res.status(404).json({ error: 'Generated scenario not found.' });
        return;
      }
      const char = CHARACTERS[characterId];
      if (!char) {
        res.status(400).json({ error: 'Unknown character.' });
        return;
      }
      sysInstruction    = char.systemPrompt + genRow.scenarioPrompt;
      resolvedScenarioId = generatedScenarioId;
    } else {
      const instruction = buildSystemInstruction(characterId, scenarioId!);
      if (!instruction) {
        res.status(400).json({ error: 'Unknown character or scenario, or character/scenario mismatch.' });
        return;
      }
      sysInstruction    = instruction;
      resolvedScenarioId = scenarioId!;
    }

    // Deduct credits for this conversation session.
    // BYOK users pay 0; platform-key users pay 15 — no Gemini call needed.
    let creditsDeducted = 0;
    try {
      const result = await deductCreditsOnly({
        userId:  req.userId,
        feature: 'conversationStart',
        ip:      req.ip,
        cid:     req.correlationId,
      });
      creditsDeducted = result.creditsDeducted;
    } catch (err) {
      if (err instanceof InsufficientCreditsError) {
        res.status(402).json({
          error: `Insufficient credits. A conversation costs ${CREDIT_COSTS.conversationStart} credits but you have ${err.balance}. Add your own Gemini API key for free usage, or purchase more credits.`,
        });
        return;
      }
      // Gateway error — still allow conversation start but log it
      logger.warn('conversations:credit-deduction-failed', { userId: req.userId, cid: req.correlationId }, err as Error);
    }

    const sessionId = crypto.randomUUID();
    await db.insert(conversationSession).values({
      id:                  sessionId,
      userId:              req.userId,
      characterId,
      scenarioId:          resolvedScenarioId,
      generatedScenarioId: generatedScenarioId ?? null,
      status:              'active',
      creditsDeducted,
      turnCount:           0,
    });

    res.json({ sessionId, creditsDeducted, maxTurns: MAX_TURNS, windowSize: WINDOW_SIZE });
  } catch (err) {
    logger.error('conversations:start-failed', { userId: req.userId }, err);
    res.status(500).json({ error: 'Could not start conversation.' });
  }
});

// ── POST /api/conversations/turn ──────────────────────────────────────────────

const TurnSchema = z.object({
  sessionId: z.string().uuid(),
  userText:  z.string().min(1).max(1000),
});

router.post('/turn', requireAuth, async (req, res) => {
  try {
    const parsed = TurnSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { sessionId, userText } = parsed.data;

    // Load session — verify ownership + active status
    const [session] = await db.select()
      .from(conversationSession)
      .where(and(eq(conversationSession.id, sessionId), eq(conversationSession.userId, req.userId)))
      .limit(1);

    if (!session) {
      res.status(404).json({ error: 'Conversation session not found.' });
      return;
    }
    if (session.status !== 'active') {
      res.status(409).json({ error: 'Conversation has already ended.' });
      return;
    }
    if (session.turnCount >= MAX_TURNS) {
      res.status(429).json({ error: 'turn_limit_reached', maxTurns: MAX_TURNS });
      return;
    }

    const char = CHARACTERS[session.characterId];
    if (!char) {
      res.status(500).json({ error: 'Invalid session configuration.' });
      return;
    }

    // Resolve system instruction — generated scenario or static
    let sysInstruction: string;
    if (session.generatedScenarioId) {
      const [genRow] = await db.select({ scenarioPrompt: generatedScenario.scenarioPrompt })
        .from(generatedScenario)
        .where(eq(generatedScenario.id, session.generatedScenarioId))
        .limit(1);
      if (!genRow) {
        res.status(500).json({ error: 'Scenario data not found.' });
        return;
      }
      sysInstruction = char.systemPrompt + genRow.scenarioPrompt;
    } else {
      const instruction = buildSystemInstruction(session.characterId, session.scenarioId);
      if (!instruction) {
        res.status(500).json({ error: 'Invalid session configuration.' });
        return;
      }
      sysInstruction = instruction;
    }

    // Build history window — last WINDOW_SIZE turns, oldest-first
    const history = await db.select({ role: conversationTurn.role, text: conversationTurn.text })
      .from(conversationTurn)
      .where(eq(conversationTurn.sessionId, sessionId))
      .orderBy(desc(conversationTurn.createdAt))
      .limit(WINDOW_SIZE);
    history.reverse();

    // Assemble prompt
    const historyText = history.length > 0
      ? 'Bisherige Unterhaltung:\n' +
        history.map(t => `${t.role === 'user' ? 'Du' : char.name}: "${t.text}"`).join('\n') +
        '\n\n'
      : '';

    const prompt = `${historyText}Neue Nachricht:\nDu: "${userText}"`;

    // Call the AI provider — session already paid for, cost = 0
    // Wrapped in its own try/catch so session is in scope for the first-turn refund path.
    let aiResult: Awaited<ReturnType<typeof executeAIRequest>>;
    try {
      aiResult = await executeAIRequest({
        userId:            req.userId,
        prompt,
        systemInstruction: sysInstruction,
        feature:           'conversation_turn',
        json:              true,
        ip:                req.ip,
        cid:               req.correlationId,
      });
    } catch (err) {
      // Refund the session fee if the provider hard-fails before the user receives any reply.
      // Only on 5xx (infrastructure down), not 4xx (bad input we control).
      // Mark the session completed so the refunded slot can't be retried for free.
      if (err instanceof AIProviderError && err.status >= 500 && session.turnCount === 0 && session.creditsDeducted > 0) {
        await db.update(credits)
          .set({ balance: sql`${credits.balance} + ${session.creditsDeducted}`, updatedAt: new Date() })
          .where(eq(credits.userId, req.userId))
          .catch((refundErr) => logger.error('conversations:first-turn-refund-failed', { userId: req.userId, amount: session.creditsDeducted }, refundErr));
        await db.update(conversationSession)
          .set({ status: 'completed', endedAt: new Date() })
          .where(eq(conversationSession.id, sessionId))
          .catch(() => {});
        logger.info('conversations:first-turn-refund-issued', { userId: req.userId, sessionId, amount: session.creditsDeducted });
      }
      if (err instanceof AIProviderError) {
        res.status(err.status).json({ error: err.message });
        return;
      }
      throw err;
    }

    // Parse and validate the JSON response — hardened against any schema deviation
    let reply = '';
    let correction: CorrectionNote = null;

    try {
      const raw = JSON.parse(aiResult.text);
      if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
        throw new Error('response is not a plain object');
      }
      const parsed = raw as Record<string, unknown>;

      reply = typeof parsed['reply'] === 'string' ? parsed['reply'].trim() : '';

      const c = parsed['correction'];
      if (
        c !== null && typeof c === 'object' && !Array.isArray(c) &&
        (c as Record<string, unknown>)['hasError'] === true &&
        typeof (c as Record<string, unknown>)['original'] === 'string' &&
        typeof (c as Record<string, unknown>)['corrected'] === 'string'
      ) {
        const cv = c as Record<string, unknown>;
        correction = {
          hasError:    true,
          original:    cv['original'] as string,
          corrected:   cv['corrected'] as string,
          type:        (cv['type'] === 'vocabulary' || cv['type'] === 'register') ? cv['type'] : 'grammar',
          targetLemma: typeof cv['targetLemma'] === 'string' ? cv['targetLemma'] : '',
          conceptTag:  typeof cv['conceptTag']  === 'string' ? cv['conceptTag']  : '',
        };
      } else {
        correction = { hasError: false, original: '', corrected: '', type: 'grammar', targetLemma: '', conceptTag: '' };
      }
    } catch {
      // Gemini didn't return valid JSON or schema was wrong — use raw text as reply
      reply = aiResult.text.replace(/```json\n?|```/g, '').trim().slice(0, 500);
      correction = { hasError: false, original: '', corrected: '', type: 'grammar', targetLemma: '', conceptTag: '' };
    }

    if (!reply) {
      res.status(502).json({ error: 'Character did not respond. Please try again.' });
      return;
    }

    // Write user turn + character turn + increment turnCount atomically
    const userTurnId  = crypto.randomUUID();
    const charTurnId  = crypto.randomUUID();
    const now         = new Date();

    await db.transaction(async (tx) => {
      await tx.insert(conversationTurn).values([
        { id: userTurnId, sessionId, role: 'user',      text: userText, correctionNote: null, createdAt: now },
        { id: charTurnId, sessionId, role: 'character', text: reply,    correctionNote: correction, createdAt: new Date(now.getTime() + 1) },
      ]);
      await tx.update(conversationSession)
        .set({ turnCount: sql`${conversationSession.turnCount} + 1` })
        .where(eq(conversationSession.id, sessionId));
    });

    const newTurnCount = session.turnCount + 1;
    res.json({ reply, correction, turnCount: newTurnCount, maxTurns: MAX_TURNS });
  } catch (err) {
    if (err instanceof AIProviderError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    logger.error('conversations:turn-failed', { userId: req.userId }, err);
    res.status(500).json({ error: 'Turn failed. Please try again.' });
  }
});

// ── POST /api/conversations/end ───────────────────────────────────────────────

const EndSchema = z.object({
  sessionId:       z.string().uuid(),
  durationSeconds: z.number().int().min(0).max(7200).default(0),
});

router.post('/end', requireAuth, async (req, res) => {
  try {
    const parsed = EndSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.flatten().fieldErrors });
      return;
    }

    const { sessionId, durationSeconds } = parsed.data;

    const [session] = await db.select()
      .from(conversationSession)
      .where(and(eq(conversationSession.id, sessionId), eq(conversationSession.userId, req.userId)))
      .limit(1);

    if (!session) {
      res.status(404).json({ error: 'Conversation session not found.' });
      return;
    }
    if (session.status === 'completed') {
      // Idempotent — already ended
      res.json({ xpAwarded: 0, sessionId, alreadyEnded: true });
      return;
    }

    // Mark session complete
    await db.update(conversationSession)
      .set({ status: 'completed', endedAt: new Date() })
      .where(eq(conversationSession.id, sessionId));

    // Award XP via study session (only if at least 1 turn)
    let xpAwarded = 0;
    if (session.turnCount > 0 && durationSeconds >= 30) {
      try {
        await db.insert(studySession).values({
          userId:       req.userId,
          sessionType:  'conversation',
          theme:        `${session.characterId}:${session.scenarioId}`,
          xpEarned:     CONVO_XP,
          totalWords:   session.turnCount,
          forgotCount:  0,
          masteredCount: 0,
          date:         todayUTC(),
        });
        xpAwarded = CONVO_XP;
      } catch (err) {
        logger.warn('conversations:xp-record-failed', { sessionId }, err as Error);
      }
    }

    // Enqueue BullMQ job for srsItem extraction (best-effort). When the queue is
    // unavailable (no Redis/worker) run the same processor inline so conversation
    // mistakes still feed into srsItem/grammarProgress.
    const reviewData: ConversationReviewJobData = { sessionId, userId: req.userId, scenarioId: session.scenarioId };
    const queued = await enqueueConversationReview(reviewData);
    if (!queued) {
      try {
        await processConversationReview({ id: 'inline', data: reviewData } as Job<ConversationReviewJobData>);
      } catch (err) {
        logger.warn('conversations:inline-review-failed', { sessionId }, err as Error);
      }
    }

    // Count vocabulary mistakes for the response (for display in transcript screen)
    const allTurns = await db.select({ correctionNote: conversationTurn.correctionNote })
      .from(conversationTurn)
      .where(eq(conversationTurn.sessionId, sessionId));

    const mistakeCount = allTurns.filter(t => {
      const n = t.correctionNote as CorrectionNote;
      return n?.hasError === true;
    }).length;

    const vocabCount = allTurns.filter(t => {
      const n = t.correctionNote as CorrectionNote;
      return n?.hasError === true && n.type === 'vocabulary';
    }).length;

    res.json({ xpAwarded, sessionId, mistakeCount, vocabSavedToReview: vocabCount });
  } catch (err) {
    logger.error('conversations:end-failed', { userId: req.userId }, err);
    res.status(500).json({ error: 'Could not end conversation.' });
  }
});

// ── GET /api/conversations/:sessionId/turns ───────────────────────────────────
// Fetch the full transcript for the result screen.

router.get('/:sessionId/turns', requireAuth, async (req, res) => {
  try {
    const sessionId = String(req.params.sessionId);

    const [session] = await db.select({ userId: conversationSession.userId })
      .from(conversationSession)
      .where(eq(conversationSession.id, sessionId))
      .limit(1);

    if (!session || session.userId !== req.userId) {
      res.status(404).json({ error: 'Session not found.' });
      return;
    }

    const turns = await db.select()
      .from(conversationTurn)
      .where(eq(conversationTurn.sessionId, sessionId))
      .orderBy(conversationTurn.createdAt);

    res.json({ turns });
  } catch (err) {
    logger.error('conversations:turns-fetch-failed', { userId: req.userId }, err);
    res.status(500).json({ error: 'Could not fetch transcript.' });
  }
});

export default router;

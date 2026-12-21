import { Router, type Response } from 'express';
import { z } from 'zod';

import { requireAuth } from '../middleware/auth.js';
import { AIProviderError } from '../lib/ai-errors.js';
import { CREDIT_COSTS, InsufficientCreditsError } from '../lib/ai-gateway.js';
import { logger } from '../lib/logger.js';
import { recordMasterySignal } from '../lib/topic-mastery-store.js';
import { answerExercise, deleteThread, findThread, listMessages, listThreads, usesOwnKey } from '../lib/tutor/store.js';
import { toPublicPart, type AgentEvent } from '../lib/tutor/types.js';

const router = Router();

/**
 * LangChain loads with the first tutor request, not with the server. It is by far the
 * largest dependency here, and most requests to this process never need it.
 */
const loadService = () => import('../lib/tutor/service.js');

const IdSchema = z.string().uuid();

// ── GET /api/tutor/threads — past conversations, and what a question costs ────

router.get('/threads', requireAuth, async (req, res) => {
  try {
    const [threads, ownKey] = await Promise.all([listThreads(req.userId), usesOwnKey(req.userId)]);
    res.json({ threads, cost: ownKey ? 0 : CREDIT_COSTS['tutorMessage'] });
    // Someone who opens the tutor is about to ask it something: load the agent while they
    // type. Not awaited, and a failure here will surface on the question itself.
    loadService().catch(() => {});
  } catch (err) {
    logger.error('tutor:threads-failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Could not load your conversations.' });
  }
});

// ── GET /api/tutor/threads/:id — one conversation ─────────────────────────────

router.get('/threads/:id', requireAuth, async (req, res) => {
  try {
    const id = IdSchema.safeParse(req.params['id']);
    const thread = id.success ? await findThread(req.userId, id.data) : null;
    if (!thread) {
      res.status(404).json({ error: 'Conversation not found.' });
      return;
    }
    const messages = await listMessages(req.userId, thread.id);
    res.json({
      ...thread,
      messages: messages.map((m) => ({ id: m.id, role: m.role, text: m.text, parts: m.parts.map(toPublicPart) })),
    });
  } catch (err) {
    logger.error('tutor:thread-failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Could not load this conversation.' });
  }
});

// ── DELETE /api/tutor/threads/:id ─────────────────────────────────────────────

router.delete('/threads/:id', requireAuth, async (req, res) => {
  try {
    const id = IdSchema.safeParse(req.params['id']);
    const deleted = id.success && await deleteThread(req.userId, id.data);
    if (!deleted) {
      res.status(404).json({ error: 'Conversation not found.' });
      return;
    }
    res.json({ deleted: true });
  } catch (err) {
    logger.error('tutor:delete-failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Could not delete this conversation.' });
  }
});

// ── POST /api/tutor/messages — ask, and stream the answer ─────────────────────
// Server-sent events over a POST, read with fetch() on the client. Anything refused
// before the run starts is a normal JSON error; anything after is an `error` event,
// because by then the 200 has already been sent.

const AskSchema = z.object({
  text:     z.string().trim().min(1).max(1000),
  threadId: IdSchema.optional(),
});

/** Heroku closes a response that is silent for 55 s; a slow model call can approach that. */
const HEARTBEAT_MS = 15_000;

function openEventStream(res: Response) {
  res.status(200);
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, no-transform');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  const heartbeat = setInterval(() => { if (!res.writableEnded) res.write(': ping\n\n'); }, HEARTBEAT_MS);

  // If the learner closes the tab the turn still finishes and is saved: it has been paid
  // for, and the answer is waiting when they come back. Only the writing stops.
  return {
    send(event: Record<string, unknown>) {
      if (!res.writableEnded && !res.destroyed) res.write(`data: ${JSON.stringify(event)}\n\n`);
    },
    close() {
      clearInterval(heartbeat);
      if (!res.writableEnded) res.end();
    },
  };
}

router.post('/messages', requireAuth, async (req, res) => {
  const parsed = AskSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Write a question of up to 1000 characters.' });
    return;
  }

  let stream: ReturnType<typeof openEventStream> | null = null;
  try {
    const { prepareTurn } = await loadService();
    const turn = await prepareTurn({
      userId: req.userId, question: parsed.data.text, threadId: parsed.data.threadId,
      ip: req.ip, cid: req.correlationId,
    });

    stream = openEventStream(res);
    const events = stream;
    events.send({ type: 'start', threadId: turn.threadId });

    const result = await turn.run((event: AgentEvent) => {
      events.send(event.type === 'part' ? { type: 'part', part: toPublicPart(event.part) } : event);
    });
    events.send({ type: 'done', ...result });
  } catch (err) {
    const failure = describeFailure(err);
    if (failure.status >= 500) {
      logger.error('tutor:message-failed', { userId: req.userId, cid: req.correlationId }, err);
    }
    if (stream) stream.send({ type: 'error', status: failure.status, message: failure.message });
    else res.status(failure.status).json({ error: failure.message });
  } finally {
    stream?.close();
  }
});

function describeFailure(err: unknown): { status: number; message: string } {
  if (err instanceof InsufficientCreditsError) {
    return {
      status:  402,
      message: `A question to the tutor costs ${err.cost} credits and you have ${err.balance}.`,
    };
  }
  if (err instanceof AIProviderError) return { status: err.status, message: err.message };
  // By name, not instanceof: the class lives in the lazily loaded service module.
  if (err instanceof Error && err.name === 'ThreadNotFoundError') return { status: 404, message: err.message };
  return { status: 500, message: 'The tutor could not answer.' };
}

// ── POST /api/tutor/exercises/answer — grade one exercise ─────────────────────

const AnswerSchema = z.object({
  messageId:  IdSchema,
  exerciseId: IdSchema,
  choice:     z.number().int().min(0).max(3),
});

router.post('/exercises/answer', requireAuth, async (req, res) => {
  try {
    const parsed = AnswerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid answer.' });
      return;
    }
    const { messageId, exerciseId, choice } = parsed.data;
    const result = await answerExercise(req.userId, messageId, exerciseId, choice);
    if (result.status === 'not_found') {
      res.status(404).json({ error: 'Exercise not found.' });
      return;
    }
    if (result.status === 'invalid_choice') {
      res.status(400).json({ error: 'Invalid answer.' });
      return;
    }

    const { exercise, firstAnswer } = result;
    if (firstAnswer) {
      // Closes the loop: what the learner gets wrong here is what weak_topics reports
      // next time, and what the dashboard suggests they practise.
      const correct = exercise.chosenIndex === exercise.correctIndex;
      await recordMasterySignal({
        userId:    req.userId,
        rawTopic:  exercise.concept,
        errors:    correct ? 0 : 1,
        successes: correct ? 1 : 0,
        topicId:   exercise.lessonId,
      });
    }
    res.json(toPublicPart(exercise));
  } catch (err) {
    logger.error('tutor:answer-failed', { userId: req.userId, cid: req.correlationId }, err);
    res.status(500).json({ error: 'Could not check your answer.' });
  }
});

export default router;

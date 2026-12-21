/**
 * The tutor's reads and writes in Postgres. Every query is scoped by user id, including
 * the ones that already hold a thread or message id: an id in a URL proves nothing.
 */

import { and, asc, desc, eq, gt, ilike, inArray, lte, or, type SQL } from 'drizzle-orm';

import { db } from '../../db/client.js';
import { profile, srsItem, tutorMessage, tutorThread, userApiKey } from '../../db/schema.js';
import { decrypt } from '../crypto.js';
import { logger } from '../logger.js';
import { getPracticePriorities } from '../topic-mastery-store.js';
import type { HistoryMessage } from './agent.js';
import type { TutorDeps, VocabularyFilter } from './tools.js';
import type { CefrLevel, StoredExercise, StoredPart } from './types.js';

/** Turns sent back to the model. Enough for a thread of thought; older ones cost tokens. */
const HISTORY_MESSAGES = 10;
const VOCABULARY_ROWS  = 12;
const MAX_THREADS      = 50;

export async function getLevel(userId: string): Promise<CefrLevel> {
  const [row] = await db.select({ level: profile.level }).from(profile).where(eq(profile.id, userId)).limit(1);
  return row?.level ?? 'A1';
}

/** The Gemini key this learner has stored on the server, if it is active and readable. */
export async function loadOwnKey(userId: string, cid?: string): Promise<string | null> {
  const [row] = await db.select({ isActive: userApiKey.isActive, encryptedKey: userApiKey.encryptedKey })
    .from(userApiKey)
    .where(eq(userApiKey.userId, userId))
    .limit(1);
  if (!row?.isActive) return null;
  try {
    return decrypt(row.encryptedKey);
  } catch {
    logger.warn('tutor:decrypt-failed', { userId, cid });
    return null;
  }
}

/** Whether the next question costs this learner credits, for showing a price up front. */
export async function usesOwnKey(userId: string): Promise<boolean> {
  return (await loadOwnKey(userId)) !== null;
}

// ── What the tools can see ────────────────────────────────────────────────────

/** Escapes LIKE wildcards, so searching for "100%" does not match every word. */
const likePattern = (query: string) => `%${query.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

export function learnerDeps(userId: string): TutorDeps {
  return {
    weakTopics: () => getPracticePriorities(userId, 6),

    async searchVocabulary(filter: VocabularyFilter, query: string) {
      const where: SQL[] = [eq(srsItem.userId, userId)];
      if (filter === 'hard') where.push(gt(srsItem.mistakeCount, 0));
      if (filter === 'due')  where.push(lte(srsItem.nextReview, new Date()));
      if (query) where.push(or(ilike(srsItem.word, likePattern(query)), ilike(srsItem.translation, likePattern(query)))!);

      const order = filter === 'hard'
        ? desc(srsItem.mistakeCount)
        : filter === 'due' ? asc(srsItem.nextReview) : desc(srsItem.createdAt);

      return db.select({
        word:         srsItem.word,
        article:      srsItem.article,
        translation:  srsItem.translation,
        mistakeCount: srsItem.mistakeCount,
        correctCount: srsItem.correctCount,
      }).from(srsItem).where(and(...where)).orderBy(order).limit(VOCABULARY_ROWS);
    },

    async savedWords(words: string[]) {
      if (words.length === 0) return new Set<string>();
      // Most cards store the bare noun, but one typed in by hand may include its article.
      const spellings = words.flatMap((w) => [w, `der ${w}`, `die ${w}`, `das ${w}`]);
      const rows = await db.select({ word: srsItem.normalizedWord })
        .from(srsItem)
        .where(and(eq(srsItem.userId, userId), inArray(srsItem.normalizedWord, spellings)));
      return new Set(rows.flatMap((r) => (r.word ? [r.word.replace(/^(der|die|das) /, '')] : [])));
    },
  };
}

// ── Threads ───────────────────────────────────────────────────────────────────

export async function listThreads(userId: string) {
  return db.select({ id: tutorThread.id, title: tutorThread.title, updatedAt: tutorThread.updatedAt })
    .from(tutorThread)
    .where(eq(tutorThread.userId, userId))
    .orderBy(desc(tutorThread.updatedAt))
    .limit(MAX_THREADS);
}

export async function findThread(userId: string, threadId: string) {
  const [row] = await db.select({ id: tutorThread.id, title: tutorThread.title })
    .from(tutorThread)
    .where(and(eq(tutorThread.id, threadId), eq(tutorThread.userId, userId)))
    .limit(1);
  return row ?? null;
}

/**
 * One conversation in full. Whether a suggested word is in the deck is looked up again
 * here: what was stored is the answer from when it was suggested, and trusting it would
 * offer to save a word the learner has saved since.
 */
export async function listMessages(userId: string, threadId: string) {
  const rows = await db.select()
    .from(tutorMessage)
    .where(eq(tutorMessage.threadId, threadId))
    .orderBy(asc(tutorMessage.createdAt));

  const suggested = rows.flatMap((r) => r.parts).flatMap((p) => (p.kind === 'flashcards' ? p.cards : []));
  const saved = await learnerDeps(userId).savedWords(suggested.map((c) => c.word.toLowerCase()));
  return rows.map((row) => ({
    ...row,
    parts: row.parts.map((part): StoredPart => (part.kind !== 'flashcards' ? part : {
      ...part,
      cards: part.cards.map((card) => ({ ...card, alreadySaved: saved.has(card.word.toLowerCase()) })),
    })),
  }));
}

export async function recentHistory(threadId: string): Promise<HistoryMessage[]> {
  const rows = await db.select({ role: tutorMessage.role, text: tutorMessage.text, parts: tutorMessage.parts })
    .from(tutorMessage)
    .where(eq(tutorMessage.threadId, threadId))
    .orderBy(desc(tutorMessage.createdAt))
    .limit(HISTORY_MESSAGES);
  return rows.reverse().map((r) => ({ ...r, role: r.role === 'user' ? 'user' : 'assistant' }));
}

export async function deleteThread(userId: string, threadId: string): Promise<boolean> {
  const rows = await db.delete(tutorThread)
    .where(and(eq(tutorThread.id, threadId), eq(tutorThread.userId, userId)))
    .returning({ id: tutorThread.id });
  return rows.length > 0;
}

/**
 * Stores the question and its answer together, creating the thread on the first turn.
 *
 * Nothing is written before the answer exists. A failed turn therefore leaves no orphaned
 * question behind, and the learner simply still has it in the input box.
 */
export async function saveTurn(turn: {
  userId:      string;
  threadId:    string;
  isNewThread: boolean;
  title:       string;
  question:    string;
  answer:      string;
  parts:       StoredPart[];
}): Promise<{ messageId: string }> {
  const messageId = crypto.randomUUID();
  const now       = new Date();

  await db.transaction(async (tx) => {
    if (turn.isNewThread) {
      await tx.insert(tutorThread).values({
        id: turn.threadId, userId: turn.userId, title: turn.title, createdAt: now, updatedAt: now,
      });
    } else {
      await tx.update(tutorThread).set({ updatedAt: now }).where(eq(tutorThread.id, turn.threadId));
    }
    await tx.insert(tutorMessage).values([
      { id: crypto.randomUUID(), threadId: turn.threadId, role: 'user', text: turn.question, parts: [], createdAt: now },
      // One millisecond later, so ordering by time can never swap a pair.
      { id: messageId, threadId: turn.threadId, role: 'assistant', text: turn.answer, parts: turn.parts, createdAt: new Date(now.getTime() + 1) },
    ]);
  });

  return { messageId };
}

// ── Exercises ─────────────────────────────────────────────────────────────────

export type AnswerResult =
  | { status: 'not_found' }
  | { status: 'invalid_choice' }
  | { status: 'graded'; exercise: StoredExercise; firstAnswer: boolean };

/**
 * Records the learner's choice. The first answer is final: a second request returns the
 * stored result, so a double tap cannot count one mistake twice and nobody can improve
 * their record by clicking until it turns green.
 */
export async function answerExercise(userId: string, messageId: string, exerciseId: string, choice: number): Promise<AnswerResult> {
  return db.transaction(async (tx): Promise<AnswerResult> => {
    const [row] = await tx.select({ parts: tutorMessage.parts })
      .from(tutorMessage)
      .innerJoin(tutorThread, eq(tutorMessage.threadId, tutorThread.id))
      .where(and(eq(tutorMessage.id, messageId), eq(tutorThread.userId, userId)))
      .for('update', { of: tutorMessage })
      .limit(1);

    const exercise = row?.parts.find((p): p is StoredExercise => p.kind === 'exercise' && p.id === exerciseId);
    if (!row || !exercise) return { status: 'not_found' };
    if (exercise.chosenIndex !== null) return { status: 'graded', exercise, firstAnswer: false };
    if (choice < 0 || choice >= exercise.options.length) return { status: 'invalid_choice' };

    const answered: StoredExercise = { ...exercise, chosenIndex: choice };
    await tx.update(tutorMessage)
      .set({ parts: row.parts.map((p) => (p === exercise ? answered : p)) })
      .where(eq(tutorMessage.id, messageId));
    return { status: 'graded', exercise: answered, firstAnswer: true };
  });
}

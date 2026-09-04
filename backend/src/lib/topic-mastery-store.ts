/**
 * Persistence for the learner error memory. The maths lives in topic-mastery.ts and is
 * unit-tested there; this file only reads, decays, and writes.
 *
 * Every write is best-effort. A learner finishing a quiz must never see an error because
 * an analytics table was busy — the quiz result is the product, this is bookkeeping. So
 * failures are logged and swallowed, exactly as ai_usage_log does.
 */

import { and, desc, eq, sql } from 'drizzle-orm';

import { db } from '../db/client.js';
import { topicMastery } from '../db/schema.js';
import { logger } from './logger.js';
import {
  decayScores, practicePriority, toConcept, weakness,
  type Concept, type MasteryScores,
} from './topic-mastery.js';

export interface RecordSignalInput {
  userId: string;
  /** A content topic id or a model-invented conceptTag; normalised on the way in. */
  rawTopic: string | null | undefined;
  /** How many times the learner got it wrong and right in this one event. */
  errors:    number;
  successes: number;
  /** Concrete topic id to remember, so "practice next" can link to a real lesson. */
  topicId?: string | null;
}

/**
 * Folds one learning event into the decayed record for its concept.
 *
 * The row is locked for the read-modify-write because decay is multiplicative: two
 * concurrent reviews that each read the same pre-decay score would both write back a
 * score decayed from the same instant, and one increment would vanish. This mirrors how
 * ai-gateway.ts guards a credit deduction.
 */
export async function recordMasterySignal(input: RecordSignalInput): Promise<void> {
  const { userId, rawTopic, errors, successes, topicId } = input;
  if (errors <= 0 && successes <= 0) return;

  const concept = toConcept(rawTopic);
  const now = new Date();

  try {
    await db.transaction(async (tx) => {
      const [row] = await tx.select()
        .from(topicMastery)
        .where(and(eq(topicMastery.userId, userId), eq(topicMastery.concept, concept)))
        .for('update')
        .limit(1);

      if (!row) {
        await tx.insert(topicMastery).values({
          userId,
          concept,
          errorScore:   errors,
          successScore: successes,
          errorCount:   errors,
          successCount: successes,
          lastTopicId:  topicId ?? null,
          lastErrorAt:  errors > 0 ? now : null,
          decayedAt:    now,
          updatedAt:    now,
        }).onConflictDoNothing();
        return;
      }

      const decayed = decayScores(
        { errorScore: row.errorScore, successScore: row.successScore },
        row.decayedAt,
        now,
      );

      await tx.update(topicMastery).set({
        errorScore:   decayed.errorScore   + errors,
        successScore: decayed.successScore + successes,
        errorCount:   row.errorCount   + errors,
        successCount: row.successCount + successes,
        // Only overwrite the lesson pointer when we have a concrete one to offer.
        lastTopicId:  topicId ?? row.lastTopicId,
        lastErrorAt:  errors > 0 ? now : row.lastErrorAt,
        decayedAt:    now,
        updatedAt:    now,
      }).where(eq(topicMastery.id, row.id));
    });
  } catch (err) {
    logger.warn('topic-mastery:record-failed', { userId, concept }, err as Error);
  }
}

export interface MasteryView {
  concept:      Concept;
  priority:     number;
  weakness:     number;
  errorScore:   number;
  successScore: number;
  errorCount:   number;
  successCount: number;
  lastTopicId:  string | null;
  lastErrorAt:  Date | null;
}

/**
 * What should this learner practise next?
 *
 * Rows are decayed to NOW before ranking rather than trusting the stored score, so a
 * concept nobody has touched in two months ranks on what it is worth today, not on what
 * it was worth when it was last written. Nothing is persisted by a read.
 */
export async function getPracticePriorities(userId: string, limit = 5): Promise<MasteryView[]> {
  const now = new Date();

  let rows;
  try {
    rows = await db.select()
      .from(topicMastery)
      .where(eq(topicMastery.userId, userId))
      // Cheap pre-filter: decay only ever shrinks a score, so anything at zero now was
      // zero before. Ordering is still done in JS, on the decayed values.
      .orderBy(desc(topicMastery.errorScore))
      .limit(50);
  } catch (err) {
    // "Nothing to suggest" is a correct answer for a dashboard hint, and this table
    // arrives in a migration that lands on the next release — a 500 per dashboard load
    // during that window would be noise, not signal.
    logger.warn('topic-mastery:read-failed', { userId }, err as Error);
    return [];
  }

  return rows
    .map((row): MasteryView => {
      const scores: MasteryScores = decayScores(
        { errorScore: row.errorScore, successScore: row.successScore },
        row.decayedAt,
        now,
      );

      return {
        concept:      row.concept as Concept,
        priority:     practicePriority(scores),
        weakness:     weakness(scores),
        errorScore:   scores.errorScore,
        successScore: scores.successScore,
        errorCount:   row.errorCount,
        successCount: row.successCount,
        lastTopicId:  row.lastTopicId,
        lastErrorAt:  row.lastErrorAt,
      };
    })
    .filter((view) => view.priority > 0)
    .sort((a, b) => b.priority - a.priority)
    .slice(0, limit);
}

/** Total signals recorded, so a caller can tell "nothing to say yet" from "all clear". */
export async function countMasterySignals(userId: string): Promise<number> {
  const [row] = await db.select({
    total: sql<number>`COALESCE(SUM(${topicMastery.errorCount} + ${topicMastery.successCount}), 0)`,
  }).from(topicMastery).where(eq(topicMastery.userId, userId));

  return Number(row?.total ?? 0);
}

/**
 * One tutor turn from question to saved answer: who pays, what happens when it fails,
 * and what gets logged. The agent knows about none of this.
 *
 * Payment follows ai-gateway.ts exactly:
 *   1. The learner has their own Gemini key → use it, free. If it fails before saying
 *      anything, fall through to 2.
 *   2. Otherwise charge credits, call DeepSeek, and refund if there is no answer.
 */

import { db } from '../../db/client.js';
import { aiUsageLog } from '../../db/schema.js';
import { AIProviderError } from '../ai-errors.js';
import { chargeCredits, refundCharge, type CreditCharge } from '../ai-gateway.js';
import { estimateCostMicroUsd } from '../ai-pricing.js';
import { logger } from '../logger.js';
import { TUTOR_FEATURE, ownKeyModel, platformModel, runTutor, type TutorAnswer } from './agent.js';
import { findThread, getLevel, learnerDeps, loadOwnKey, recentHistory, saveTurn } from './store.js';
import type { AgentEvent } from './types.js';

/** The whole turn, all model calls included. Under Heroku's patience and the learner's. */
const TURN_TIMEOUT_MS = 75_000;
const TITLE_LENGTH    = 60;

export class ThreadNotFoundError extends Error {
  constructor() {
    super('Conversation not found.');
    this.name = 'ThreadNotFoundError';
  }
}

export interface TurnRequest {
  userId:    string;
  question:  string;
  threadId?: string;
  ip?:       string;
  cid?:      string;
}

export interface TurnResult {
  threadId:        string;
  title:           string;
  messageId:       string;
  creditsDeducted: number;
}

export interface PreparedTurn {
  threadId: string;
  run(emit: (event: AgentEvent) => void): Promise<TurnResult>;
}

function titleFrom(question: string): string {
  const line = question.replace(/\s+/g, ' ').trim();
  return line.length <= TITLE_LENGTH ? line : `${line.slice(0, TITLE_LENGTH - 1).trimEnd()}…`;
}

/**
 * Everything that can be refused is refused here, before a byte of the stream is sent.
 * That way "not enough credits" reaches the client as an ordinary 402, which the app
 * already knows how to turn into the buy-credits sheet.
 */
export async function prepareTurn(req: TurnRequest): Promise<PreparedTurn> {
  const { userId, question, ip, cid } = req;

  const existing = req.threadId ? await findThread(userId, req.threadId) : null;
  if (req.threadId && !existing) throw new ThreadNotFoundError();

  const [level, history, ownKey] = await Promise.all([
    getLevel(userId),
    existing ? recentHistory(existing.id) : Promise.resolve([]),
    loadOwnKey(userId, cid),
  ]);

  const platformKey = process.env.DEEPSEEK_API_KEY;
  if (!ownKey && !platformKey) throw new AIProviderError('The tutor is not available right now.', 503);

  let charge: CreditCharge | null = ownKey ? null : await chargeCredits({ userId, feature: TUTOR_FEATURE, ip, cid });

  const threadId = existing?.id ?? crypto.randomUUID();
  const title    = existing?.title ?? titleFrom(question);

  return {
    threadId,
    async run(emit) {
      const signal = AbortSignal.timeout(TURN_TIMEOUT_MS);
      let spoke = false;
      const relay = (event: AgentEvent) => { spoke = true; emit(event); };

      const attempt = async (provider: 'user_key' | 'platform_key', apiKey: string): Promise<TutorAnswer> => {
        const { name, model, checker } = provider === 'user_key' ? ownKeyModel(apiKey) : platformModel(apiKey);
        const startedAt = Date.now();
        try {
          const answer = await runTutor({ model, checker, level, deps: learnerDeps(userId), history, question, signal }, relay);
          logUsage({ userId, provider, model: name, startedAt, creditsDeducted: charge?.cost ?? 0, answer });
          logger.info('tutor:answered', { userId, provider, calls: answer.calls, ms: Date.now() - startedAt, cid });
          return answer;
        } catch (err) {
          logUsage({ userId, provider, model: name, startedAt, creditsDeducted: 0, error: err });
          const cause = err instanceof Error ? err.cause : undefined;
          logger.warn('tutor:run-failed', { userId, provider, cid }, cause ?? err);
          throw err;
        }
      };

      try {
        let answer: TutorAnswer;
        if (ownKey) {
          try {
            answer = await attempt('user_key', ownKey);
          } catch (err) {
            // Once part of an answer is on screen, starting over would show two.
            if (spoke || !platformKey) throw err;
            charge = await chargeCredits({ userId, feature: TUTOR_FEATURE, ip, cid });
            answer = await attempt('platform_key', platformKey);
          }
        } else {
          answer = await attempt('platform_key', platformKey!);
        }

        const { messageId } = await saveTurn({
          userId, threadId, title, question,
          isNewThread: !existing,
          answer:      answer.text,
          parts:       answer.parts,
        });
        return { threadId, title, messageId, creditsDeducted: charge?.cost ?? 0 };
      } catch (err) {
        if (charge) await refundCharge(charge);
        throw err;
      }
    },
  };
}

/** One row per turn, whatever it took. Best-effort, like every other write to this table. */
function logUsage(row: {
  userId: string; provider: 'user_key' | 'platform_key'; model: string; startedAt: number;
  creditsDeducted: number; answer?: TutorAnswer; error?: unknown;
}): void {
  const { answer, error } = row;
  db.insert(aiUsageLog).values({
    userId:          row.userId,
    provider:        row.provider,
    feature:         TUTOR_FEATURE,
    model:           row.model,
    creditsDeducted: row.creditsDeducted,
    success:         Boolean(answer),
    errorCode:       answer ? null : error instanceof AIProviderError ? String(error.status) : 'error',
    durationMs:      Date.now() - row.startedAt,
    ...(answer ? {
      inputTokens:           answer.usage.inputTokens,
      outputTokens:          answer.usage.outputTokens,
      cachedInputTokens:     answer.usage.cachedInputTokens,
      estimatedCostMicroUsd: estimateCostMicroUsd(row.provider, row.model, answer.usage),
    } : {}),
  }).catch(() => {});
}

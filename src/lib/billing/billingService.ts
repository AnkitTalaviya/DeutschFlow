import { aiApi, billingApi, gamesApi, sessionsApi, srsApi } from '../api/index.js';
import { ApiError } from '../api/client.js';
import { extractJsonFromText } from '../ai/geminiClient';
import { announceCreditsExhausted, announceCreditsSpent, InsufficientCreditsError } from './creditEvents';
import type { AIGenerateJsonInput, AIGenerateTextInput } from '../ai/types';
import type { SRSRating, SRSStatus, SRSReviewHistoryEntry } from '../../types';

// ─── Credit checkout ───────────────────────────────────────────────────────────

export async function createCreditCheckout(
  packId: string,
  _provider: 'stripe' | 'razorpay',
  returnUrl: string,
): Promise<{ provider: 'stripe'; url: string }> {
  const result = await billingApi.checkout(packId, returnUrl);
  return { provider: 'stripe', url: result.url };
}

// ─── AI proxy ─────────────────────────────────────────────────────────────────

/**
 * Both proxy calls go through here, which is why the out-of-credits case can be
 * handled once. A 402 is not really an error the calling screen can act on — it
 * is a billing state — so it is announced globally (App.tsx shows the prompt)
 * and rethrown as a recognisable type rather than a bare ApiError.
 */
async function withCreditGuard<T>(feature: string, run: () => Promise<T>): Promise<T> {
  try {
    const result = await run();
    // The balance is only fetched on mount, so say so and let it refresh —
    // otherwise the number in the top bar never moves and means nothing.
    announceCreditsSpent();
    return result;
  } catch (error) {
    if (error instanceof ApiError && error.status === 402) {
      announceCreditsExhausted({ feature, message: error.message });
      throw new InsufficientCreditsError(error.message, feature);
    }
    throw error;
  }
}

export async function aiProxyGenerateText(
  input: AIGenerateTextInput & { feature?: string },
): Promise<string> {
  const feature = input.feature ?? 'default';
  const result = await withCreditGuard(feature, () =>
    aiApi.generate({
      prompt: input.prompt,
      systemInstruction: input.systemInstruction,
      model: input.model,
      json: false,
      feature,
    }),
  );
  return result.text;
}

export async function aiProxyGenerateJSON<T>(
  input: AIGenerateJsonInput & { feature?: string },
): Promise<T> {
  const feature = input.feature ?? 'default';
  const result = await withCreditGuard(feature, () =>
    aiApi.generate({
      prompt: input.prompt,
      systemInstruction: input.systemInstruction,
      model: input.model,
      json: true,
      responseSchema: input.responseSchema as Record<string, unknown> | undefined,
      feature,
    }),
  );
  return extractJsonFromText<T>(result.text);
}

// ─── Session recording ─────────────────────────────────────────────────────────

export interface RecordSessionPayload {
  sessionType: 'flashcard' | 'grammar_quiz' | 'grammar_read' | 'story' | 'game' | 'pronunciation' | 'vocab';
  theme: string;
  xpEarned: number;
  totalWords?: number;
  forgotCount?: number;
  masteredCount?: number;
  /** The learner's calendar day (yyyy-mm-dd); the server falls back to UTC. */
  localDate?: string;
  sessionWords?: Array<{ word: string; translation: string }>;
}

export interface RecordSessionResult {
  xpAwarded: number;
  newStreak: number;
  dailyXpTotal: number;
  dailyCap: number;
}

export async function recordSessionOnBackend(payload: RecordSessionPayload): Promise<RecordSessionResult> {
  return sessionsApi.record(payload);
}

// ─── SRS card review ───────────────────────────────────────────────────────────

export interface SRSReviewResult {
  quality: number;
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitionCount: number;
  status: SRSStatus;
  correctCount: number;
  mistakeCount: number;
  lastReviewedAt: string;
  reviewHistory: SRSReviewHistoryEntry[];
  dueDate: string;
  intervalDays: number;
  lapseCount: number;
  stability: number;
  difficulty: number;
  leech: boolean;
  lastSeenAt: string;
  mastered: boolean;
}

export async function reviewSRSCardOnBackend(cardId: string, rating: SRSRating): Promise<SRSReviewResult> {
  const result = await srsApi.review(cardId, rating);
  return result as unknown as SRSReviewResult;
}

// ─── Game score submission ──────────────────────────────────────────────────────

export interface SubmitGameScorePayload {
  gameType: 'word-duel' | 'spelling-bee' | 'word-scramble';
  difficulty: 'easy' | 'medium' | 'hard';
  seed: number;
  score: number;
  wordCount?: number;
  challengeId?: string | number;
}

export interface SubmitGameScoreResult {
  xpAwarded: number;
  won?: boolean;
  tied?: boolean;
}

export async function submitGameScoreOnBackend(payload: SubmitGameScorePayload): Promise<SubmitGameScoreResult> {
  const result = await gamesApi.submitScore(payload);
  return { xpAwarded: 0, won: result.won, tied: result.tied };
}

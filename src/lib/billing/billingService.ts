import { aiApi, billingApi, gamesApi, sessionsApi, srsApi } from '../api/index.js';
import { extractJsonFromText } from '../ai/geminiClient';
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

export async function aiProxyGenerateText(
  input: AIGenerateTextInput & { feature?: string },
): Promise<string> {
  const result = await aiApi.generate({
    prompt: input.prompt,
    systemInstruction: input.systemInstruction,
    model: input.model,
    json: false,
    feature: input.feature ?? 'default',
  });
  return result.text;
}

export async function aiProxyGenerateJSON<T>(
  input: AIGenerateJsonInput & { feature?: string },
): Promise<T> {
  const result = await aiApi.generate({
    prompt: input.prompt,
    systemInstruction: input.systemInstruction,
    model: input.model,
    json: true,
    responseSchema: input.responseSchema as Record<string, unknown> | undefined,
    feature: input.feature ?? 'default',
  });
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

import { ExecutionMethod, functions } from '../appwrite';
import type { AIGenerateJsonInput, AIGenerateTextInput, JSONSchema } from '../ai/types';
import type { SRSRating, SRSStatus, SRSReviewHistoryEntry } from '../../types';
import { extractJsonFromText } from '../ai/geminiClient';

export const FUNCTION_IDS = {
  createCreditCheckout: import.meta.env.VITE_APPWRITE_CHECKOUT_FN_ID?.trim() || '',
  aiProxyGenerate:      import.meta.env.VITE_APPWRITE_AI_PROXY_FN_ID?.trim() || '',
  recordSession:        import.meta.env.VITE_APPWRITE_RECORD_SESSION_FN_ID?.trim() || '',
  reviewSRSCard:        import.meta.env.VITE_APPWRITE_REVIEW_SRS_CARD_FN_ID?.trim() || '',
  submitGameScore:      import.meta.env.VITE_APPWRITE_SUBMIT_GAME_SCORE_FN_ID?.trim() || '',
} as const;

async function callFunction<T>(
  functionId: string,
  body: Record<string, unknown>,
): Promise<T> {
  if (!functionId) {
    throw new Error('Payment is not configured on this server yet. Check back soon!');
  }

  const execution = await functions.createExecution(
    functionId,
    JSON.stringify(body),
    false,
    '/',
    ExecutionMethod.POST,
    { 'Content-Type': 'application/json' },
  );

  const status = execution.responseStatusCode;
  const raw = execution.responseBody;

  if (status >= 400 || execution.status === 'failed') {
    let message = `Backend error (${status})`;
    try {
      const parsed = JSON.parse(raw) as { error?: string; message?: string };
      message = parsed.error ?? parsed.message ?? message;
    } catch { /* keep default */ }
    throw new Error(message);
  }

  return JSON.parse(raw) as T;
}

// ─── Credit checkout ───────────────────────────────────────────────────────────

export async function createCreditCheckout(
  packId: string,
  provider: 'stripe' | 'razorpay',
  returnUrl: string,
): Promise<{ provider: 'stripe'; url: string } | { provider: 'razorpay'; orderId: string; amount: number; currency: string; key: string; name: string }> {
  return callFunction(FUNCTION_IDS.createCreditCheckout, { packId, provider, returnUrl });
}

// ─── AI proxy ─────────────────────────────────────────────────────────────────

export async function aiProxyGenerateText(
  input: AIGenerateTextInput & { feature?: string },
): Promise<string> {
  const result = await callFunction<{ text: string }>(
    FUNCTION_IDS.aiProxyGenerate,
    {
      prompt: input.prompt,
      systemInstruction: input.systemInstruction,
      model: input.model,
      json: false,
      feature: input.feature ?? 'default',
    },
  );
  return result.text;
}

export async function aiProxyGenerateJSON<T>(
  input: AIGenerateJsonInput & { feature?: string },
): Promise<T> {
  const result = await callFunction<{ text: string }>(
    FUNCTION_IDS.aiProxyGenerate,
    {
      prompt: input.prompt,
      systemInstruction: input.systemInstruction,
      model: input.model,
      json: true,
      responseSchema: input.responseSchema as JSONSchema | undefined,
      feature: input.feature ?? 'default',
    },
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
  sessionWords?: Array<{ word: string; translation: string }>;
}

export interface RecordSessionResult {
  xpAwarded: number;
  newStreak: number;
  dailyXpTotal: number;
  dailyCap: number;
}

export async function recordSessionOnBackend(payload: RecordSessionPayload): Promise<RecordSessionResult> {
  if (!FUNCTION_IDS.recordSession) {
    throw new Error('recordSession function is not configured. Add VITE_APPWRITE_RECORD_SESSION_FN_ID to your .env.');
  }
  return callFunction<RecordSessionResult>(FUNCTION_IDS.recordSession, payload as unknown as Record<string, unknown>);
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
  if (!FUNCTION_IDS.reviewSRSCard) {
    throw new Error('reviewSRSCard function is not configured. Add VITE_APPWRITE_REVIEW_SRS_CARD_FN_ID to your .env.');
  }
  return callFunction<SRSReviewResult>(FUNCTION_IDS.reviewSRSCard, { cardId, rating });
}

// ─── Game score submission ──────────────────────────────────────────────────────

export interface SubmitGameScorePayload {
  gameType: 'word-duel' | 'spelling-bee' | 'word-scramble';
  difficulty: 'easy' | 'medium' | 'hard';
  seed: number;
  score: number;
  wordCount?: number;
  challengeId?: string;
}

export interface SubmitGameScoreResult {
  xpAwarded: number;
  won?: boolean;
  tied?: boolean;
}

export async function submitGameScoreOnBackend(payload: SubmitGameScorePayload): Promise<SubmitGameScoreResult> {
  if (!FUNCTION_IDS.submitGameScore) {
    throw new Error('submitGameScore function is not configured. Add VITE_APPWRITE_SUBMIT_GAME_SCORE_FN_ID to your .env.');
  }
  return callFunction<SubmitGameScoreResult>(FUNCTION_IDS.submitGameScore, payload as unknown as Record<string, unknown>);
}

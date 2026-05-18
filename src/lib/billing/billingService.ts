import { ExecutionMethod, functions } from '../appwrite';
import type { AIGenerateJsonInput, AIGenerateTextInput, JSONSchema } from '../ai/types';
import { extractJsonFromText } from '../ai/geminiClient';

export const FUNCTION_IDS = {
  createCreditCheckout: import.meta.env.VITE_APPWRITE_CHECKOUT_FN_ID?.trim() || '',
  aiProxyGenerate: import.meta.env.VITE_APPWRITE_AI_PROXY_FN_ID?.trim() || '',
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

import { ExecutionMethod, functions } from '../appwrite';
import type { AIGenerateJsonInput, AIGenerateTextInput, JSONSchema } from '../ai/types';
import { extractJsonFromText } from '../ai/geminiClient';

// Appwrite Function IDs — set these env vars once you deploy the backend functions.
// Leave them empty (default) and the app will show a "not configured" message instead
// of making a failing Appwrite call.
export const FUNCTION_IDS = {
  createCheckoutSession: import.meta.env.VITE_APPWRITE_CHECKOUT_FN_ID?.trim() || '',
  createPortalSession: import.meta.env.VITE_APPWRITE_PORTAL_FN_ID?.trim() || '',
  aiProxyGenerate: import.meta.env.VITE_APPWRITE_AI_PROXY_FN_ID?.trim() || '',
} as const;

async function callFunction<T>(
  functionId: string,
  body: Record<string, unknown>,
): Promise<T> {
  if (!functionId) {
    throw new Error('Billing is not configured on this server yet. Check back soon!');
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
    let message = `Backend function '${functionId}' returned ${status}`;
    try {
      const parsed = JSON.parse(raw) as { error?: string; message?: string };
      message = parsed.error ?? parsed.message ?? message;
    } catch { /* keep default */ }
    throw new Error(message);
  }

  return JSON.parse(raw) as T;
}

// ─── Billing actions ──────────────────────────────────────────────────────────

export async function createCheckoutSession(
  planId: string,
  returnUrl: string,
): Promise<{ url: string }> {
  return callFunction(FUNCTION_IDS.createCheckoutSession, { planId, returnUrl });
}

export async function createPortalSession(
  returnUrl: string,
): Promise<{ url: string }> {
  return callFunction(FUNCTION_IDS.createPortalSession, { returnUrl });
}

// ─── AI proxy ─────────────────────────────────────────────────────────────────

export async function aiProxyGenerateText(
  input: AIGenerateTextInput,
): Promise<string> {
  const result = await callFunction<{ text: string }>(
    FUNCTION_IDS.aiProxyGenerate,
    { prompt: input.prompt, systemInstruction: input.systemInstruction, model: input.model, json: false },
  );
  return result.text;
}

export async function aiProxyGenerateJSON<T>(
  input: AIGenerateJsonInput,
): Promise<T> {
  const result = await callFunction<{ text: string }>(
    FUNCTION_IDS.aiProxyGenerate,
    {
      prompt: input.prompt,
      systemInstruction: input.systemInstruction,
      model: input.model,
      json: true,
      responseSchema: input.responseSchema as JSONSchema | undefined,
    },
  );
  return extractJsonFromText<T>(result.text);
}

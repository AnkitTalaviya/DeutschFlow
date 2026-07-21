// Loaded on first use — see the note in geminiClient.ts. Only BYOK users ever
// reach key validation, so the SDK stays out of the entry chunk.
async function loadGenAI() {
  return import('@google/genai');
}

import { classifyGeminiConnectionError } from './geminiErrors';
import type { AIConnectionCheckResult, AIKeyValidationResult, AIValidationState } from './types';

export function validateGeminiApiKeyFormat(apiKey: string): AIKeyValidationResult {
  const normalizedValue = apiKey.trim();

  if (!normalizedValue) {
    return {
      state: 'invalid',
      message: 'Enter a Gemini API key to continue.',
      normalizedValue,
    };
  }

  return { state: 'valid', normalizedValue };
}

export async function validateGeminiApiKey({
  apiKey,
  model,
}: {
  apiKey: string;
  model: string;
}): Promise<AIConnectionCheckResult> {
  const { GoogleGenAI } = await loadGenAI();
  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model,
      contents: 'Reply with exactly: OK',
    });

    if (!response.text) {
      return {
        state: 'warning',
        message: 'Gemini accepted the key but returned an empty validation response. The key was saved locally.',
        isBlocking: false,
      };
    }

    return {
      state: 'success',
      message: 'Connected to Google Gemini. AI features are ready on this device.',
      isBlocking: false,
    };
  } catch (error) {
    return classifyGeminiConnectionError(error);
  }
}

export function mergeValidationState(
  primary?: AIValidationState,
  fallback?: AIValidationState,
): AIValidationState {
  return primary ?? fallback ?? 'untested';
}

export function validateProviderApiKeyFormat(_providerId: 'gemini', apiKey: string) {
  return validateGeminiApiKeyFormat(apiKey);
}

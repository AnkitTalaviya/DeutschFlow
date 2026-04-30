import { GoogleGenAI } from '@google/genai';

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

  if (/^AIza[0-9A-Za-z\-_]{20,}$/.test(normalizedValue)) {
    return { state: 'valid', normalizedValue };
  }

  if (normalizedValue.length >= 24) {
    return {
      state: 'warning',
      message: 'This does not look like a typical Gemini key, but you can still validate it.',
      normalizedValue,
    };
  }

  return {
    state: 'invalid',
    message: 'Gemini keys are usually longer and often start with AIza.',
    normalizedValue,
  };
}

export async function validateGeminiApiKey({
  apiKey,
  model,
}: {
  apiKey: string;
  model: string;
}): Promise<AIConnectionCheckResult> {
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

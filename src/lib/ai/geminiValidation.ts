import { GoogleGenAI } from '@google/genai';

import { classifyGeminiConnectionError } from './geminiErrors';
import type { AIConnectionCheckResult, AIKeyValidationResult, AIValidationState } from './types';

export function validateGeminiApiKeyFormat(apiKey: string): AIKeyValidationResult {
  const normalizedValue = apiKey.trim();
  const googleApiKeyPattern = /^AIza[0-9A-Za-z_-]{35}$/;

  if (!normalizedValue) {
    return {
      state: 'invalid',
      message: 'Enter a Gemini API key to continue.',
      normalizedValue,
    };
  }

  if (googleApiKeyPattern.test(normalizedValue)) {
    return { state: 'valid', normalizedValue };
  }

  if (normalizedValue.length >= 24) {
    return {
      state: 'warning',
      message: 'Check this key before saving. Gemini keys usually start with AIza and are 39 characters long.',
      normalizedValue,
    };
  }

  return {
    state: 'invalid',
    message: 'Gemini keys usually start with AIza and are 39 characters long.',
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

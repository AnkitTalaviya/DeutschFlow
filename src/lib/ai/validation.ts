import type { AIKeyValidationResult, AIProviderId, AIValidationState } from './types';

export function validateProviderApiKeyFormat(
  providerId: AIProviderId,
  apiKey: string,
): AIKeyValidationResult {
  const normalizedValue = apiKey.trim();

  if (!normalizedValue) {
    return {
      state: 'invalid',
      message: 'Enter an API key to continue.',
      normalizedValue,
    };
  }

  switch (providerId) {
    case 'gemini': {
      if (/^AIza[0-9A-Za-z\-_]{20,}$/.test(normalizedValue)) {
        return { state: 'valid', normalizedValue };
      }

      if (normalizedValue.length >= 24) {
        return {
          state: 'warning',
          message: 'This does not look like a typical Gemini key, but you can still try validating it.',
          normalizedValue,
        };
      }

      return {
        state: 'invalid',
        message: 'Gemini keys are usually longer and often start with AIza.',
        normalizedValue,
      };
    }
    case 'openai': {
      if (/^sk-[A-Za-z0-9][A-Za-z0-9_-]{18,}$/.test(normalizedValue)) {
        return { state: 'valid', normalizedValue };
      }

      if (normalizedValue.startsWith('sk-') && normalizedValue.length >= 20) {
        return {
          state: 'warning',
          message: 'This resembles an OpenAI key, but we should still validate it live.',
          normalizedValue,
        };
      }

      return {
        state: 'invalid',
        message: 'OpenAI keys usually start with sk-.',
        normalizedValue,
      };
    }
    case 'anthropic': {
      if (/^sk-ant-[A-Za-z0-9][A-Za-z0-9_-]{18,}$/.test(normalizedValue)) {
        return { state: 'valid', normalizedValue };
      }

      if (normalizedValue.startsWith('sk-ant-') && normalizedValue.length >= 20) {
        return {
          state: 'warning',
          message: 'This resembles an Anthropic key, but we should still validate it live.',
          normalizedValue,
        };
      }

      return {
        state: 'invalid',
        message: 'Anthropic keys usually start with sk-ant-.',
        normalizedValue,
      };
    }
    default:
      return { state: 'warning', normalizedValue };
  }
}

export function mergeValidationState(
  primary?: AIValidationState,
  fallback?: AIValidationState,
): AIValidationState {
  return primary ?? fallback ?? 'untested';
}

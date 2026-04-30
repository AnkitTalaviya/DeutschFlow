import type { AIConnectionCheckResult, AIProviderErrorKind, AIProviderId } from './types';

export class GeminiRequestError extends Error {
  providerId: AIProviderId = 'gemini';
  statusCode?: number;
  code?: string;
  kind?: AIProviderErrorKind;

  constructor({
    message,
    statusCode,
    code,
    kind,
  }: {
    message: string;
    statusCode?: number;
    code?: string;
    kind?: AIProviderErrorKind;
  }) {
    super(message);
    this.name = 'GeminiRequestError';
    this.statusCode = statusCode;
    this.code = code;
    this.kind = kind;
  }
}

export const AIProviderRequestError = GeminiRequestError;

function lowerCaseValue(value: unknown) {
  if (value instanceof Error) {
    return value.message.toLowerCase();
  }

  if (typeof value === 'string') {
    return value.toLowerCase();
  }

  try {
    return JSON.stringify(value).toLowerCase();
  } catch {
    return '';
  }
}

function extractStatusCode(error: unknown) {
  if (typeof error === 'object' && error !== null) {
    const maybeStatus = (error as { status?: unknown; statusCode?: unknown }).status ?? (error as { statusCode?: unknown }).statusCode;
    if (typeof maybeStatus === 'number') {
      return maybeStatus;
    }
  }

  return undefined;
}

export function normalizeGeminiError(error: unknown) {
  if (error instanceof GeminiRequestError) {
    return error;
  }

  const message = lowerCaseValue(error);
  const statusCode = extractStatusCode(error);

  if (
    statusCode === 401 ||
    statusCode === 403 ||
    message.includes('invalid api key') ||
    message.includes('api key not valid') ||
    message.includes('permission denied') ||
    message.includes('unauthorized') ||
    message.includes('authentication')
  ) {
    return new GeminiRequestError({
      message: 'The Gemini API key was rejected.',
      statusCode,
      kind: 'invalid_credentials',
    });
  }

  if (message.includes('quota') || message.includes('billing') || message.includes('exceeded')) {
    return new GeminiRequestError({
      message: 'Gemini reported a quota or billing issue for this key.',
      statusCode,
      kind: 'quota_exceeded',
    });
  }

  if (
    statusCode === 429 ||
    message.includes('rate limit') ||
    message.includes('too many requests') ||
    message.includes('resource exhausted')
  ) {
    return new GeminiRequestError({
      message: 'Gemini is rate limiting this key right now.',
      statusCode,
      kind: 'rate_limited',
    });
  }

  if (
    statusCode === 503 ||
    message.includes('high demand') ||
    message.includes('temporarily unavailable') ||
    message.includes('service unavailable') ||
    message.includes('server overloaded') ||
    message.includes('overloaded') ||
    message.includes('try again later')
  ) {
    return new GeminiRequestError({
      message: 'Gemini is temporarily busy and could not serve the request.',
      statusCode,
      kind: 'provider_unavailable',
    });
  }

  if (
    message.includes('model') &&
    (message.includes('not found') || message.includes('unknown') || message.includes('unsupported') || message.includes('unavailable'))
  ) {
    return new GeminiRequestError({
      message: 'The selected Gemini model is unavailable for this key.',
      statusCode,
      kind: 'model_unavailable',
    });
  }

  if (
    message.includes('safety') ||
    message.includes('blocked') ||
    message.includes('finishreason') ||
    message.includes('finish reason')
  ) {
    return new GeminiRequestError({
      message: 'Gemini blocked this response because of safety settings.',
      statusCode,
      kind: 'safety_blocked',
    });
  }

  if (
    message.includes('fetch') ||
    message.includes('network') ||
    message.includes('failed to fetch') ||
    message.includes('timeout') ||
    message.includes('offline') ||
    message.includes('cors')
  ) {
    return new GeminiRequestError({
      message: 'A network issue blocked the Gemini request.',
      statusCode,
      kind: 'network_issue',
    });
  }

  return new GeminiRequestError({
    message: error instanceof Error ? error.message : 'The Gemini request failed.',
    statusCode,
    kind: 'unknown',
  });
}

export function isGeminiFallbackError(error: unknown) {
  const normalized = normalizeGeminiError(error);
  return (
    normalized.kind === 'rate_limited' ||
    normalized.kind === 'quota_exceeded' ||
    normalized.kind === 'invalid_credentials'
  );
}

export function classifyGeminiConnectionError(error: unknown): AIConnectionCheckResult {
  const normalized = normalizeGeminiError(error);

  switch (normalized.kind) {
    case 'invalid_credentials':
      return {
        state: 'failed',
        message: 'The Gemini key was rejected. Check that it is correct and still active.',
        isBlocking: true,
        errorKind: normalized.kind,
      };
    case 'model_unavailable':
      return {
        state: 'warning',
        message: 'The key works, but the selected Gemini model is unavailable. Choose another model and try again.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'quota_exceeded':
      return {
        state: 'warning',
        message: 'The key looks real, but Gemini reported a quota or billing issue. It was saved locally and may work again later.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'rate_limited':
      return {
        state: 'warning',
        message: 'The key looks real, but Gemini is rate limiting it right now. It was saved locally.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'network_issue':
      return {
        state: 'warning',
        message: 'Live validation failed because of a network issue. The key was still saved locally on this device.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'provider_unavailable':
      return {
        state: 'warning',
        message: 'Gemini is temporarily busy right now. The key was still saved locally.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    default:
      return {
        state: 'warning',
        message: 'Gemini did not return a clean validation result. The key was saved locally, but you may need to validate again later.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
  }
}

export function getGeminiErrorMessage(error: unknown) {
  const normalized = normalizeGeminiError(error);

  switch (normalized.kind) {
    case 'all_keys_unavailable':
      return 'All saved Gemini API keys are currently unavailable or rate limited.';
    case 'invalid_credentials':
      return 'A saved Gemini API key was rejected. Update or remove the key in Gemini API Keys.';
    case 'quota_exceeded':
      return 'Gemini reported a quota or billing issue for the available keys. Check Google AI Studio and try again later.';
    case 'rate_limited':
      return 'Gemini is rate limiting the available keys right now. Please wait a little and try again.';
    case 'provider_unavailable':
      return 'Gemini is temporarily busy right now. Please wait a little and try again.';
    case 'model_unavailable':
      return 'The selected Gemini model is unavailable for this key. Choose another model in Gemini API Keys.';
    case 'network_issue':
      return 'The Gemini request could not reach Google GenAI. Check your connection and try again.';
    case 'safety_blocked':
      return 'Gemini blocked this response because of safety settings. Try a different prompt.';
    default:
      return normalized.message || 'The Gemini request could not be completed. Please try again.';
  }
}

export function createAllGeminiKeysUnavailableError() {
  return new GeminiRequestError({
    message: 'All saved Gemini API keys are currently unavailable or rate limited.',
    kind: 'all_keys_unavailable',
  });
}

export function normalizeProviderError(_providerId: AIProviderId, error: unknown) {
  return normalizeGeminiError(error);
}

export function classifyProviderConnectionError(_providerId: AIProviderId, error: unknown) {
  return classifyGeminiConnectionError(error);
}

export function getProviderErrorMessage(_providerId: AIProviderId, error: unknown) {
  return getGeminiErrorMessage(error);
}

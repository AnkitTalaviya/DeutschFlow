import type {
  AIConnectionCheckResult,
  AIProviderErrorKind,
  AIProviderId,
} from './types';

export class AIProviderRequestError extends Error {
  providerId: AIProviderId;
  statusCode?: number;
  code?: string;
  kind?: AIProviderErrorKind;

  constructor({
    providerId,
    message,
    statusCode,
    code,
    kind,
  }: {
    providerId: AIProviderId;
    message: string;
    statusCode?: number;
    code?: string;
    kind?: AIProviderErrorKind;
  }) {
    super(message);
    this.name = 'AIProviderRequestError';
    this.providerId = providerId;
    this.statusCode = statusCode;
    this.code = code;
    this.kind = kind;
  }
}

function lowerCaseValue(value: unknown) {
  if (value instanceof Error) {
    return value.message.toLowerCase();
  }

  if (typeof value === 'string') {
    return value.toLowerCase();
  }

  return '';
}

export function normalizeProviderError(providerId: AIProviderId, error: unknown) {
  if (error instanceof AIProviderRequestError) {
    return error;
  }

  const message = lowerCaseValue(error);

  if (
    message.includes('invalid api key') ||
    message.includes('api key not valid') ||
    message.includes('permission denied') ||
    message.includes('unauthorized') ||
    message.includes('authentication')
  ) {
    return new AIProviderRequestError({
      providerId,
      message: 'The provider rejected these credentials.',
      kind: 'invalid_credentials',
    });
  }

  if (message.includes('rate limit') || message.includes('429')) {
    return new AIProviderRequestError({
      providerId,
      message: 'The provider is rate limiting requests right now.',
      kind: 'rate_limited',
    });
  }

  if (
    message.includes('503') ||
    message.includes('high demand') ||
    message.includes('temporarily unavailable') ||
    message.includes('service unavailable') ||
    message.includes('server overloaded') ||
    message.includes('overloaded') ||
    message.includes('try again later')
  ) {
    return new AIProviderRequestError({
      providerId,
      message: 'The provider is temporarily busy and could not serve the request.',
      kind: 'provider_unavailable',
    });
  }

  if (message.includes('quota') || message.includes('resource exhausted') || message.includes('billing')) {
    return new AIProviderRequestError({
      providerId,
      message: 'The provider reported a quota or billing issue.',
      kind: 'quota_exceeded',
    });
  }

  if (
    message.includes('model') &&
    (message.includes('not found') || message.includes('unknown') || message.includes('unsupported'))
  ) {
    return new AIProviderRequestError({
      providerId,
      message: 'The selected model is unavailable for this account.',
      kind: 'model_unavailable',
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
    return new AIProviderRequestError({
      providerId,
      message: 'A network issue blocked the provider request.',
      kind: 'network_issue',
    });
  }

  return new AIProviderRequestError({
    providerId,
    message: error instanceof Error ? error.message : 'The provider request failed.',
    kind: 'unknown',
  });
}

export function classifyProviderConnectionError(
  providerId: AIProviderId,
  error: unknown,
): AIConnectionCheckResult {
  const normalized = normalizeProviderError(providerId, error);

  switch (normalized.kind) {
    case 'invalid_credentials':
      return {
        state: 'failed',
        message:
          providerId === 'gemini'
            ? 'The Gemini key was rejected. Check that it is correct and still active.'
            : `The ${providerId === 'openai' ? 'OpenAI' : 'Anthropic'} key was rejected. Check that it is correct and still active.`,
        isBlocking: true,
        errorKind: normalized.kind,
      };
    case 'model_unavailable':
      return {
        state: 'warning',
        message: 'The credentials worked, but the selected model is unavailable. Choose another model and try again.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'quota_exceeded':
      return {
        state: 'warning',
        message:
          'The key looks real, but the provider reported a quota or billing issue. It was saved locally and may work again later.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    case 'rate_limited':
      return {
        state: 'warning',
        message: 'The key looks real, but the provider is rate limiting requests right now. It was saved locally.',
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
        message:
          'The provider is temporarily busy right now. The key was still saved locally and should work again when demand drops.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
    default:
      return {
        state: 'warning',
        message:
          'The provider did not return a clean validation result. The credentials were saved locally, but you may need to reconnect if requests fail.',
        isBlocking: false,
        errorKind: normalized.kind,
      };
  }
}

export function getProviderErrorMessage(providerId: AIProviderId, error: unknown) {
  const normalized = normalizeProviderError(providerId, error);

  switch (normalized.kind) {
    case 'invalid_credentials':
      return `Your ${providerId === 'gemini' ? 'Gemini' : providerId === 'openai' ? 'OpenAI' : 'Anthropic'} credentials were rejected. Update them in Settings to continue.`;
    case 'quota_exceeded':
      return 'Your AI provider reported a quota or billing issue. Check your provider account and try again.';
    case 'rate_limited':
      return 'Your AI provider is rate limiting requests. The app retried automatically. Please wait 30 seconds and try again.';
    case 'provider_unavailable':
      return 'Your AI provider is temporarily busy right now. Please wait a little and try again.';
    case 'model_unavailable':
      return 'The selected model is unavailable for this account. Choose another model in AI Provider settings.';
    case 'network_issue':
      return 'The AI request could not reach the provider. Check your connection and try again.';
    case 'unsupported_login':
      return 'Direct provider sign-in is not currently supported here. Connect your API key instead.';
    default:
      return normalized.message || 'The AI request could not be completed. Please try again.';
  }
}

import { normalizeGeminiConfig } from './geminiStorage';
import type { GeminiKeyStatus, StoredAIProviderConfig, StoredGeminiApiKeyEntry } from './types';

export const GEMINI_KEY_COOLDOWN_MS = 5 * 60 * 1000;

function nowMs() {
  return Date.now();
}

export function getGeminiDefaultKey(config: StoredAIProviderConfig) {
  return config.keys.find((entry) => entry.isDefault) ?? config.keys[0] ?? null;
}

export function isGeminiKeyTemporarilyLimited(entry: StoredGeminiApiKeyEntry, now = nowMs()) {
  if (entry.status !== 'rate_limited' && entry.status !== 'quota_exceeded') {
    return false;
  }

  if (!entry.cooldownUntil) {
    return false;
  }

  return new Date(entry.cooldownUntil).getTime() > now;
}

export function isGeminiKeyAvailable(entry: StoredGeminiApiKeyEntry, now = nowMs()) {
  if (entry.status === 'invalid') {
    return false;
  }

  return !isGeminiKeyTemporarilyLimited(entry, now);
}

function pushUnique(entries: StoredGeminiApiKeyEntry[], entry?: StoredGeminiApiKeyEntry | null) {
  if (!entry || entries.some((existing) => existing.id === entry.id)) {
    return;
  }

  entries.push(entry);
}

export function getGeminiKeyAttemptOrder(config: StoredAIProviderConfig) {
  const normalized = normalizeGeminiConfig(config);
  const ordered: StoredGeminiApiKeyEntry[] = [];

  pushUnique(ordered, normalized.keys.find((entry) => entry.id === normalized.lastSuccessfulKeyId));
  pushUnique(ordered, getGeminiDefaultKey(normalized));

  for (const entry of normalized.keys) {
    pushUnique(ordered, entry);
  }

  const available = ordered.filter((entry) => isGeminiKeyAvailable(entry));

  if (!normalized.fallbackEnabled) {
    return available.slice(0, 1);
  }

  return available;
}

export function getGeminiPublicStatusLabel(status: GeminiKeyStatus) {
  switch (status) {
    case 'valid':
      return 'Valid';
    case 'invalid':
      return 'Invalid';
    case 'rate_limited':
      return 'Rate limited';
    case 'quota_exceeded':
      return 'Quota limited';
    case 'error':
      return 'Failed';
    default:
      return 'Untested';
  }
}

export function getGeminiStatusAfterErrorKind(kind: string | undefined): GeminiKeyStatus {
  switch (kind) {
    case 'invalid_credentials':
      return 'invalid';
    case 'rate_limited':
      return 'rate_limited';
    case 'quota_exceeded':
      return 'quota_exceeded';
    default:
      return 'error';
  }
}

export function applyGeminiKeySuccess(config: StoredAIProviderConfig, keyId: string) {
  const timestamp = new Date().toISOString();

  return normalizeGeminiConfig({
    ...config,
    lastSuccessfulKeyId: keyId,
    updatedAt: timestamp,
    lastValidationState: 'success',
    lastValidationMessage: 'A Gemini key completed the last request successfully.',
    lastValidatedAt: timestamp,
    keys: config.keys.map((entry) =>
      entry.id === keyId
        ? {
            ...entry,
            status: 'valid',
            lastUsedAt: timestamp,
            cooldownUntil: undefined,
          }
        : entry,
    ),
  });
}

export function applyGeminiKeyFailure({
  config,
  keyId,
  status,
  message,
}: {
  config: StoredAIProviderConfig;
  keyId: string;
  status: GeminiKeyStatus;
  message: string;
}) {
  const timestamp = new Date().toISOString();
  const shouldCooldown = status === 'rate_limited' || status === 'quota_exceeded';
  const cooldownUntil = shouldCooldown
    ? new Date(Date.now() + GEMINI_KEY_COOLDOWN_MS).toISOString()
    : undefined;

  return normalizeGeminiConfig({
    ...config,
    updatedAt: timestamp,
    lastValidationState: status === 'invalid' ? 'failed' : 'warning',
    lastValidationMessage: message,
    lastValidatedAt: timestamp,
    keys: config.keys.map((entry) =>
      entry.id === keyId
        ? {
            ...entry,
            status,
            lastValidatedAt: timestamp,
            cooldownUntil,
          }
        : entry,
    ),
  });
}

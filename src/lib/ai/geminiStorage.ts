import { Capacitor } from '@capacitor/core';

import { getDefaultProviderModel, resolveProviderModel } from './capabilities';
import type { GeminiApiKeyEntry, GeminiKeyStatus, StoredAIProviderConfig, StoredGeminiApiKeyEntry } from './types';

const STORAGE_KEY_PREFIX = 'deutschflow.ai.gemini';
const LEGACY_STORAGE_KEY_PREFIX = 'deutschflow.ai.provider';

function getStorageKey(userId: string) {
  return `${STORAGE_KEY_PREFIX}.${userId}`;
}

function getLegacyStorageKey(userId: string) {
  return `${LEGACY_STORAGE_KEY_PREFIX}.${userId}`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function randomId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function isNativePlatform() {
  return Capacitor.isNativePlatform();
}

export function getAIStorageMediumLabel() {
  return isNativePlatform()
    ? 'Capacitor Preferences on this device'
    : 'browser local storage on this device';
}

export function getGeminiStorageSecurityNote() {
  return `Gemini API keys are saved in ${getAIStorageMediumLabel()}. They stay on this device only and are never stored in Firestore. This is local persistence, not a secure backend vault.`;
}

export function maskGeminiApiKey(apiKey: string) {
  const normalized = apiKey.trim();

  if (normalized.length <= 10) {
    return `${normalized.slice(0, 3)}...`;
  }

  return `${normalized.slice(0, 6)}...${normalized.slice(-4)}`;
}

export function createGeminiKeyEntry({
  apiKey,
  label,
  status = 'untested',
  isDefault = false,
}: {
  apiKey: string;
  label?: string;
  status?: GeminiKeyStatus;
  isDefault?: boolean;
}): StoredGeminiApiKeyEntry {
  const id = randomId();
  const normalizedKey = apiKey.trim();

  return {
    id,
    label: label?.trim() || 'Main key',
    apiKey: normalizedKey,
    maskedKey: maskGeminiApiKey(normalizedKey),
    encryptedOrStoredKeyRef: id,
    status,
    isDefault,
  };
}

export function toPublicGeminiKeyEntry(entry: StoredGeminiApiKeyEntry): GeminiApiKeyEntry {
  const { apiKey: _apiKey, ...publicEntry } = entry;
  return publicEntry;
}

export function normalizeGeminiConfig(rawConfig: StoredAIProviderConfig): StoredAIProviderConfig {
  const timestamp = new Date().toISOString();
  const keys = rawConfig.keys.map((entry, index) => ({
    ...entry,
    label: entry.label?.trim() || `Gemini key ${index + 1}`,
    maskedKey: entry.maskedKey || maskGeminiApiKey(entry.apiKey),
    encryptedOrStoredKeyRef: entry.encryptedOrStoredKeyRef ?? entry.id,
    status: entry.status ?? 'untested',
    isDefault: Boolean(entry.isDefault),
  }));

  if (keys.length > 0 && !keys.some((entry) => entry.isDefault)) {
    keys[0] = { ...keys[0], isDefault: true };
  }

  if (keys.filter((entry) => entry.isDefault).length > 1) {
    let defaultSeen = false;
    for (let index = 0; index < keys.length; index += 1) {
      if (keys[index].isDefault && defaultSeen) {
        keys[index] = { ...keys[index], isDefault: false };
      }

      if (keys[index].isDefault) {
        defaultSeen = true;
      }
    }
  }

  return {
    providerId: 'gemini',
    connectionMode: 'api_key',
    selectedModel: resolveProviderModel('gemini', rawConfig.selectedModel),
    keys,
    fallbackEnabled: rawConfig.fallbackEnabled ?? true,
    lastSuccessfulKeyId: rawConfig.lastSuccessfulKeyId,
    hasApiKey: keys.length > 0,
    createdAt: rawConfig.createdAt || timestamp,
    updatedAt: rawConfig.updatedAt || timestamp,
    lastValidationState: rawConfig.lastValidationState ?? 'untested',
    lastValidationMessage: rawConfig.lastValidationMessage,
    lastValidatedAt: rawConfig.lastValidatedAt,
  };
}

function migrateStoredConfig(rawValue: unknown): StoredAIProviderConfig | null {
  if (!isObject(rawValue)) {
    return null;
  }

  const timestamp = new Date().toISOString();

  if (Array.isArray(rawValue.keys)) {
    const keys: StoredGeminiApiKeyEntry[] = rawValue.keys
      .filter((entry): entry is Record<string, unknown> => isObject(entry) && typeof entry.apiKey === 'string')
      .map((entry, index) => {
        const id = typeof entry.id === 'string' ? entry.id : randomId();
        const apiKey = entry.apiKey as string;
        const status: GeminiKeyStatus =
          entry.status === 'valid' ||
          entry.status === 'invalid' ||
          entry.status === 'rate_limited' ||
          entry.status === 'quota_exceeded' ||
          entry.status === 'error'
            ? entry.status
            : 'untested';

        return {
          id,
          label: typeof entry.label === 'string' && entry.label.trim() ? entry.label : `Gemini key ${index + 1}`,
          apiKey,
          maskedKey: typeof entry.maskedKey === 'string' ? entry.maskedKey : maskGeminiApiKey(apiKey),
          encryptedOrStoredKeyRef:
            typeof entry.encryptedOrStoredKeyRef === 'string'
              ? entry.encryptedOrStoredKeyRef
              : id,
          status,
          lastValidatedAt: typeof entry.lastValidatedAt === 'string' ? entry.lastValidatedAt : undefined,
          lastUsedAt: typeof entry.lastUsedAt === 'string' ? entry.lastUsedAt : undefined,
          cooldownUntil: typeof entry.cooldownUntil === 'string' ? entry.cooldownUntil : undefined,
          isDefault: Boolean(entry.isDefault),
        };
      });

    return normalizeGeminiConfig({
      providerId: 'gemini',
      connectionMode: 'api_key',
      selectedModel:
        typeof rawValue.selectedModel === 'string'
          ? rawValue.selectedModel
          : getDefaultProviderModel('gemini'),
      keys,
      fallbackEnabled: typeof rawValue.fallbackEnabled === 'boolean' ? rawValue.fallbackEnabled : true,
      lastSuccessfulKeyId:
        typeof rawValue.lastSuccessfulKeyId === 'string' ? rawValue.lastSuccessfulKeyId : undefined,
      hasApiKey: keys.length > 0,
      createdAt: typeof rawValue.createdAt === 'string' ? rawValue.createdAt : timestamp,
      updatedAt: typeof rawValue.updatedAt === 'string' ? rawValue.updatedAt : timestamp,
      lastValidationState:
        rawValue.lastValidationState === 'success' ||
        rawValue.lastValidationState === 'warning' ||
        rawValue.lastValidationState === 'failed'
          ? rawValue.lastValidationState
          : 'untested',
      lastValidationMessage:
        typeof rawValue.lastValidationMessage === 'string' ? rawValue.lastValidationMessage : undefined,
      lastValidatedAt: typeof rawValue.lastValidatedAt === 'string' ? rawValue.lastValidatedAt : undefined,
    });
  }

  if (rawValue.providerId === 'gemini' && typeof rawValue.apiKey === 'string') {
    const key = createGeminiKeyEntry({
      apiKey: rawValue.apiKey,
      label: 'Main key',
      status: rawValue.lastValidationState === 'failed' ? 'invalid' : 'untested',
      isDefault: true,
    });

    return normalizeGeminiConfig({
      providerId: 'gemini',
      connectionMode: 'api_key',
      selectedModel:
        typeof rawValue.selectedModel === 'string'
          ? rawValue.selectedModel
          : getDefaultProviderModel('gemini'),
      keys: [key],
      fallbackEnabled: true,
      lastSuccessfulKeyId: key.id,
      hasApiKey: true,
      createdAt: typeof rawValue.createdAt === 'string' ? rawValue.createdAt : timestamp,
      updatedAt: timestamp,
      lastValidationState:
        rawValue.lastValidationState === 'success' ||
        rawValue.lastValidationState === 'warning' ||
        rawValue.lastValidationState === 'failed'
          ? rawValue.lastValidationState
          : 'untested',
      lastValidationMessage:
        typeof rawValue.lastValidationMessage === 'string' ? rawValue.lastValidationMessage : undefined,
      lastValidatedAt: typeof rawValue.lastValidatedAt === 'string' ? rawValue.lastValidatedAt : undefined,
    });
  }

  return null;
}

async function readStorageValue(storageKey: string) {
  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    const { value } = await Preferences.get({ key: storageKey });
    return value;
  }

  return window.localStorage.getItem(storageKey);
}

async function writeStorageValue(storageKey: string, value: string) {
  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    await Preferences.set({ key: storageKey, value });
    return;
  }

  window.localStorage.setItem(storageKey, value);
}

async function removeStorageValue(storageKey: string) {
  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    await Preferences.remove({ key: storageKey });
    return;
  }

  window.localStorage.removeItem(storageKey);
}

export async function loadStoredGeminiConfig(userId: string) {
  const storageKey = getStorageKey(userId);
  const raw = await readStorageValue(storageKey);

  if (raw) {
    return migrateStoredConfig(JSON.parse(raw));
  }

  const legacyRaw = await readStorageValue(getLegacyStorageKey(userId));
  if (!legacyRaw) {
    return null;
  }

  const migrated = migrateStoredConfig(JSON.parse(legacyRaw));
  if (migrated) {
    await saveStoredGeminiConfig(userId, migrated);
    await removeStorageValue(getLegacyStorageKey(userId));
  }

  return migrated;
}

export async function saveStoredGeminiConfig(userId: string, config: StoredAIProviderConfig) {
  const normalized = normalizeGeminiConfig(config);
  await writeStorageValue(getStorageKey(userId), JSON.stringify(normalized));
}

export async function clearStoredGeminiConfig(userId: string) {
  await removeStorageValue(getStorageKey(userId));
  await removeStorageValue(getLegacyStorageKey(userId));
}

export const loadStoredAIProviderConfig = loadStoredGeminiConfig;
export const saveStoredAIProviderConfig = saveStoredGeminiConfig;
export const clearStoredAIProviderConfig = clearStoredGeminiConfig;

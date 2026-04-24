import { Capacitor } from '@capacitor/core';

import { getDefaultProviderModel } from './capabilities';
import type { AIConnectionMode, AIProviderId, StoredAIProviderConfig } from './types';

const STORAGE_KEY_PREFIX = 'deutschflow.ai.provider';

function getStorageKey(userId: string) {
  return `${STORAGE_KEY_PREFIX}.${userId}`;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function normalizeConnectionMode(value: unknown): Exclude<AIConnectionMode, 'none'> {
  return value === 'provider_login' || value === 'oauth' ? 'provider_login' : 'api_key';
}

function migrateStoredConfig(rawValue: unknown): StoredAIProviderConfig | null {
  if (!isObject(rawValue) || typeof rawValue.providerId !== 'string') {
    return null;
  }

  const providerId = rawValue.providerId as AIProviderId;
  const apiKey = typeof rawValue.apiKey === 'string' ? rawValue.apiKey : undefined;
  const connectionMode = normalizeConnectionMode(
    isObject(rawValue) && 'connectionMode' in rawValue ? rawValue.connectionMode : rawValue.authMethod,
  );

  const selectedModel =
    typeof rawValue.selectedModel === 'string'
      ? rawValue.selectedModel
      : typeof rawValue.defaultModel === 'string'
        ? rawValue.defaultModel
        : getDefaultProviderModel(providerId);

  return {
    providerId,
    connectionMode,
    apiKey,
    selectedModel,
    hasApiKey: typeof rawValue.hasApiKey === 'boolean' ? rawValue.hasApiKey : Boolean(apiKey),
    createdAt: typeof rawValue.createdAt === 'string' ? rawValue.createdAt : new Date().toISOString(),
    updatedAt: typeof rawValue.updatedAt === 'string' ? rawValue.updatedAt : new Date().toISOString(),
    lastValidationState:
      rawValue.lastValidationState === 'success' ||
      rawValue.lastValidationState === 'warning' ||
      rawValue.lastValidationState === 'failed'
        ? rawValue.lastValidationState
        : 'untested',
    lastValidationMessage:
      typeof rawValue.lastValidationMessage === 'string' ? rawValue.lastValidationMessage : undefined,
    lastValidatedAt: typeof rawValue.lastValidatedAt === 'string' ? rawValue.lastValidatedAt : undefined,
  };
}

export function isNativePlatform() {
  return Capacitor.isNativePlatform();
}

export function getAIStorageMediumLabel() {
  return isNativePlatform() ? 'Capacitor Preferences on this device' : 'browser local storage on this device';
}

// This app is still client-only. Credentials stored here remain accessible to the
// current browser profile or app runtime on this device. This abstraction keeps
// secrets out of Firestore, but it is not a substitute for server-side secret storage.
export async function loadStoredAIProviderConfig(userId: string) {
  const storageKey = getStorageKey(userId);
  let raw: string | null = null;

  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    const { value } = await Preferences.get({ key: storageKey });
    raw = value;
  } else {
    raw = window.localStorage.getItem(storageKey);
  }

  if (!raw) {
    return null;
  }

  return migrateStoredConfig(JSON.parse(raw));
}

export async function saveStoredAIProviderConfig(userId: string, config: StoredAIProviderConfig) {
  const storageKey = getStorageKey(userId);
  const value = JSON.stringify(config);

  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    await Preferences.set({ key: storageKey, value });
    return;
  }

  window.localStorage.setItem(storageKey, value);
}

export async function clearStoredAIProviderConfig(userId: string) {
  const storageKey = getStorageKey(userId);

  if (isNativePlatform()) {
    const { Preferences } = await import('@capacitor/preferences');
    await Preferences.remove({ key: storageKey });
    return;
  }

  window.localStorage.removeItem(storageKey);
}

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { useAuth } from './useAuth';
import { useCredits } from './useCredits';
import { createProxyAIClient } from '../lib/billing/proxyAIClient';
import { createAIClient } from '../lib/ai/clientFactory';
import { getProviderErrorMessage } from '../lib/ai/errors';
import { getGeminiStatusAfterErrorKind } from '../lib/ai/geminiKeyManager';
import { AI_FEATURE_DETAILS, AI_PROVIDERS, getProviderName, resolveProviderModel } from '../lib/ai/providers';
import {
  clearStoredAIProviderConfig,
  createGeminiKeyEntry,
  getAIStorageMediumLabel,
  loadStoredAIProviderConfig,
  normalizeGeminiConfig,
  saveStoredAIProviderConfig,
  toPublicGeminiKeyEntry,
} from '../lib/ai/storage';
import {
  mergeValidationState,
  validateGeminiApiKey,
  validateProviderApiKeyFormat,
} from '../lib/ai/validation';
import type {
  AIAvailability,
  AIClient,
  AIConnectionMode,
  AIConnectionStatus,
  AIProviderActionResult,
  AIProviderDefinition,
  AIProviderId,
  AIProviderProfileMetadata,
  AISetupFlowMode,
  AISetupState,
  GeminiApiKeyEntry,
  GeminiKeyStatus,
  StoredAIProviderConfig,
  StoredGeminiApiKeyEntry,
} from '../lib/ai/types';

interface ConnectWithApiKeyInput {
  providerId?: AIProviderId;
  apiKey: string;
  selectedModel?: string;
  label?: string;
}

interface AddGeminiKeyInput {
  apiKey: string;
  label?: string;
  selectedModel?: string;
  validate?: boolean;
}

interface UpdateGeminiKeyInput {
  keyId: string;
  label?: string;
  isDefault?: boolean;
}

interface AIProviderContextValue {
  loading: boolean;
  client: AIClient | null;
  storedConfig: StoredAIProviderConfig | null;
  geminiKeys: GeminiApiKeyEntry[];
  fallbackEnabled: boolean;
  connectionStatus: AIConnectionStatus;
  profileMetadata: AIProviderProfileMetadata;
  providerId: AIProviderId | null;
  providerName: string;
  selectedModel: string | null;
  storageLocationLabel: string;
  setupState: AISetupState;
  providers: AIProviderDefinition[];
  openSetup: (mode?: AISetupFlowMode) => void;
  closeSetup: () => void;
  connectWithApiKey: (input: ConnectWithApiKeyInput) => Promise<AIProviderActionResult>;
  addGeminiKey: (input: AddGeminiKeyInput) => Promise<AIProviderActionResult>;
  updateGeminiKey: (input: UpdateGeminiKeyInput) => Promise<void>;
  removeGeminiKey: (keyId: string) => Promise<void>;
  setDefaultGeminiKey: (keyId: string) => Promise<void>;
  validateGeminiKey: (keyId: string) => Promise<AIProviderActionResult>;
  validateAllGeminiKeys: () => Promise<AIProviderActionResult>;
  setGeminiFallbackEnabled: (enabled: boolean) => Promise<void>;
  setGeminiSelectedModel: (modelId: string) => Promise<void>;
  requestProviderLogin: (providerId: AIProviderId) => Promise<AIProviderActionResult>;
  removeProvider: () => Promise<void>;
  skipAISetup: () => Promise<void>;
  getFeatureAvailability: (feature: keyof typeof AI_FEATURE_DETAILS) => AIAvailability;
  formatProviderError: (error: unknown) => string;
}

const AIProviderContext = createContext<AIProviderContextValue | null>(null);

function createEmptyGeminiConfig(selectedModel?: string | null): StoredAIProviderConfig {
  const timestamp = new Date().toISOString();

  return normalizeGeminiConfig({
    providerId: 'gemini',
    connectionMode: 'api_key',
    selectedModel: resolveProviderModel('gemini', selectedModel),
    keys: [],
    fallbackEnabled: true,
    hasApiKey: false,
    createdAt: timestamp,
    updatedAt: timestamp,
    lastValidationState: 'untested',
  });
}

function profileHasGeminiMetadata(profile: {
  selectedAIProvider?: AIProviderId | null;
  hasAIConfigured?: boolean;
  hasGeminiConfigured?: boolean;
} | null | undefined) {
  return Boolean(profile?.hasGeminiConfigured || profile?.hasAIConfigured || profile?.selectedAIProvider === 'gemini');
}

function deriveConnectionStatus({
  storageLoading,
  storedConfig,
  profile,
}: {
  storageLoading: boolean;
  storedConfig: StoredAIProviderConfig | null;
  profile:
    | {
        selectedAIProvider?: AIProviderId | null;
        hasAIConfigured?: boolean;
        hasGeminiConfigured?: boolean;
      }
    | null
    | undefined;
}): AIConnectionStatus {
  if (storageLoading) {
    return 'loading';
  }

  if (storedConfig && storedConfig.keys.length > 0) {
    return storedConfig.keys.some((entry) => entry.status !== 'invalid') ? 'connected' : 'invalid';
  }

  if (profileHasGeminiMetadata(profile)) {
    return 'missing_local_credentials';
  }

  return 'disconnected';
}

function getKeyStatusFromValidation(
  state: 'success' | 'warning' | 'failed' | 'untested',
  errorKind?: string,
): GeminiKeyStatus {
  if (state === 'success') {
    return 'valid';
  }

  if (state === 'failed') {
    return 'invalid';
  }

  return getGeminiStatusAfterErrorKind(errorKind);
}

function buildProfileMetadataFromConfig({
  config,
  skippedAISetup,
}: {
  config: StoredAIProviderConfig | null;
  skippedAISetup: boolean;
}): AIProviderProfileMetadata {
  const keyCount = config?.keys.length ?? 0;
  const hasKeys = keyCount > 0;

  return {
    selectedAIProvider: hasKeys ? 'gemini' : null,
    selectedAIModel: hasKeys ? config?.selectedModel ?? null : null,
    aiConnectionMode: hasKeys ? 'api_key' : 'none',
    hasAIConfigured: hasKeys,
    hasGeminiConfigured: hasKeys,
    numberOfKeys: keyCount,
    defaultProvider: hasKeys ? 'gemini' : null,
    fallbackEnabled: config?.fallbackEnabled ?? true,
    skippedAISetup,
    aiValidationState: config?.lastValidationState ?? 'untested',
    aiValidationMessage: config?.lastValidationMessage ?? null,
    aiLastValidatedAt: config?.lastValidatedAt ?? null,
  };
}

// Stored alongside the Gemini key (same medium) so the "already seen the setup
// prompt" flag survives reloads for this user in this browser.
async function isSetupSeen(userId: string): Promise<boolean> {
  return window.localStorage.getItem(`ai_setup_seen_${userId}`) === '1';
}

async function markSetupSeen(userId: string): Promise<void> {
  window.localStorage.setItem(`ai_setup_seen_${userId}`, '1');
}

export function AIProviderProvider({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth();
  const { hasCredits } = useCredits();
  const [storedConfig, setStoredConfig] = useState<StoredAIProviderConfig | null>(null);
  const [storageLoading, setStorageLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<AIConnectionStatus>('loading');
  const [setupState, setSetupState] = useState<AISetupState>('hidden');
  const autoPromptedRef = useRef(false);

  const persistConfig = useCallback(
    async (nextConfig: StoredAIProviderConfig | null, _skippedAISetup = false) => {
      if (!user) {
        setStoredConfig(nextConfig);
        setConnectionStatus('disconnected');
        return;
      }

      if (nextConfig) {
        const normalized = normalizeGeminiConfig(nextConfig);
        await saveStoredAIProviderConfig(user.uid, normalized);
        setStoredConfig(normalized);
        setConnectionStatus(
          deriveConnectionStatus({
            storageLoading: false,
            storedConfig: normalized,
            profile,
          }),
        );
        return;
      }

      await clearStoredAIProviderConfig(user.uid);
      setStoredConfig(null);
      setConnectionStatus('disconnected');
    },
    [profile, user],
  );

  useEffect(() => {
    let cancelled = false;

    async function loadConfig() {
      if (!user) {
        setStoredConfig(null);
        setStorageLoading(false);
        setConnectionStatus('disconnected');
        setSetupState('hidden');
        autoPromptedRef.current = false;
        return;
      }

      setStorageLoading(true);

      try {
        const nextConfig = await loadStoredAIProviderConfig(user.uid);

        if (!cancelled) {
          setStoredConfig(nextConfig);
        }
      } catch (error) {
        console.error('Error loading Gemini API key config:', error);

        if (!cancelled) {
          setStoredConfig(null);
          setConnectionStatus('error');
        }
      } finally {
        if (!cancelled) {
          setStorageLoading(false);
        }
      }
    }

    void loadConfig();

    return () => {
      cancelled = true;
    };
  }, [user]);

  const byoClient = useMemo(() => {
    if (!storedConfig || storedConfig.keys.length === 0) {
      return null;
    }

    try {
      return createAIClient(storedConfig, (nextConfig) => persistConfig(nextConfig, false));
    } catch (error) {
      console.error('Error creating Gemini client:', error);
      return null;
    }
  }, [persistConfig, storedConfig]);

  // Always create the proxy client when the user is logged in — don't gate on balance.
  // New users have 0 balance but get FREE_STARTER credits on first backend call.
  // Actual credit enforcement happens server-side; a 402 response shows the "buy credits" prompt.
  const proxyClient = useMemo(() => (user ? createProxyAIClient() : null), [user]);

  const safeClient = byoClient ?? proxyClient;

  const profileMetadata = useMemo<AIProviderProfileMetadata>(() => {
    const localMetadata = buildProfileMetadataFromConfig({
      config: storedConfig,
      skippedAISetup: Boolean(profile?.skippedAISetup),
    });
    const hasGeminiMetadata = profileHasGeminiMetadata(profile);

    if (storedConfig) {
      return localMetadata;
    }

    return {
      selectedAIProvider: hasGeminiMetadata ? 'gemini' : null,
      selectedAIModel: profile?.selectedAIModel ?? null,
      aiConnectionMode: hasGeminiMetadata ? profile?.aiConnectionMode ?? 'api_key' : 'none',
      hasAIConfigured: hasGeminiMetadata,
      hasGeminiConfigured: Boolean(profile?.hasGeminiConfigured ?? hasGeminiMetadata),
      numberOfKeys: typeof profile?.numberOfKeys === 'number' ? profile.numberOfKeys : 0,
      defaultProvider: hasGeminiMetadata ? 'gemini' : null,
      fallbackEnabled: profile?.fallbackEnabled ?? true,
      skippedAISetup: Boolean(profile?.skippedAISetup),
      aiValidationState: mergeValidationState(undefined, profile?.aiValidationState),
      aiValidationMessage: profile?.aiValidationMessage ?? null,
      aiLastValidatedAt: profile?.aiLastValidatedAt ?? null,
    };
  }, [profile, storedConfig]);

  useEffect(() => {
    setConnectionStatus(
      deriveConnectionStatus({
        storageLoading,
        storedConfig,
        profile,
      }),
    );
  }, [profile, storageLoading, storedConfig]);

  const providerId = profileMetadata.selectedAIProvider;
  const providerName = getProviderName(providerId);
  const selectedModel = profileMetadata.selectedAIModel;

  useEffect(() => {
    if (!user || !profile || storageLoading || autoPromptedRef.current) {
      return;
    }

    if (storedConfig && storedConfig.keys.length > 0) {
      autoPromptedRef.current = true;
      return;
    }

    let cancelled = false;

    // Only surfaces when something the user themselves configured is broken.
    //
    // It used to open full-screen and unclosable for anyone without a local
    // key — most often the same user on a second browser, since the "seen"
    // flag is per-device. That demanded a Google API key for features that
    // already worked for them: proxyClient is created for every signed-in user
    // and the backend grants 50 free credits. Asking for a key in that state
    // was simply wrong, so the 'required' branch is gone.
    async function maybePrompt() {
      autoPromptedRef.current = true;

      // Keys were set up on another device and have not synced here — that is
      // a real broken state, and reconnecting is a closable prompt.
      if (!profileHasGeminiMetadata(profile)) return;

      const seen = await isSetupSeen(user!.uid);
      if (cancelled || seen) return;

      // Persist before showing so the next load is quiet even if the tab closes
      await markSetupSeen(user!.uid);
      if (cancelled) return;

      setSetupState('reconnect');
    }

    void maybePrompt();

    return () => { cancelled = true; };
  }, [profile, storageLoading, storedConfig, user]);

  const openSetup = useCallback((mode: AISetupFlowMode = 'manual') => {
    setSetupState(mode);
  }, []);

  const closeSetup = useCallback(() => {
    setSetupState('hidden');
  }, []);

  const addGeminiKey = useCallback(
    async ({
      apiKey,
      label,
      selectedModel: requestedModel,
      validate = true,
    }: AddGeminiKeyInput): Promise<AIProviderActionResult> => {
      if (!user) {
        return {
          ok: false,
          message: 'You need to be signed in before adding a Gemini API key.',
        };
      }

      const formatValidation = validateProviderApiKeyFormat('gemini', apiKey);
      if (formatValidation.state === 'invalid') {
        return {
          ok: false,
          message: formatValidation.message ?? 'That Gemini API key format does not look right.',
        };
      }

      const baseConfig = storedConfig ?? createEmptyGeminiConfig(profile?.selectedAIModel);
      const resolvedModel = resolveProviderModel('gemini', requestedModel ?? baseConfig.selectedModel);
      const timestamp = new Date().toISOString();
      const keyCount = baseConfig.keys.length;
      const entry = createGeminiKeyEntry({
        apiKey: formatValidation.normalizedValue,
        label: label || (keyCount === 0 ? 'Main key' : `Backup key ${keyCount}`),
        status: 'untested',
        isDefault: keyCount === 0,
      });
      let nextEntry: StoredGeminiApiKeyEntry = entry;
      let lastValidationState: StoredAIProviderConfig['lastValidationState'] =
        formatValidation.state === 'warning' ? 'warning' : 'untested';
      let lastValidationMessage = formatValidation.message;
      let lastValidatedAt = baseConfig.lastValidatedAt;
      let actionOk = true;

      setConnectionStatus(validate ? 'checking' : 'connected');

      if (validate) {
        const liveValidation = await validateGeminiApiKey({
          apiKey: entry.apiKey,
          model: resolvedModel,
        });
        const status = getKeyStatusFromValidation(liveValidation.state, liveValidation.errorKind);
        nextEntry = {
          ...entry,
          status,
          lastValidatedAt: timestamp,
          cooldownUntil:
            status === 'rate_limited' || status === 'quota_exceeded'
              ? new Date(Date.now() + 5 * 60 * 1000).toISOString()
              : undefined,
        };
        lastValidationState = liveValidation.state;
        lastValidationMessage = liveValidation.message;
        lastValidatedAt = timestamp;
        actionOk = !liveValidation.isBlocking;
      }

      const nextConfig = normalizeGeminiConfig({
        ...baseConfig,
        selectedModel: resolvedModel,
        keys: [...baseConfig.keys, nextEntry],
        fallbackEnabled: baseConfig.fallbackEnabled ?? true,
        lastSuccessfulKeyId: actionOk ? nextEntry.id : baseConfig.lastSuccessfulKeyId,
        hasApiKey: true,
        updatedAt: timestamp,
        lastValidationState,
        lastValidationMessage,
        lastValidatedAt,
      });

      await persistConfig(nextConfig, false);
      setSetupState('hidden');
      autoPromptedRef.current = true;

      return {
        ok: actionOk,
        warning: lastValidationState === 'warning',
        message:
          lastValidationMessage ??
          (validate
            ? 'Gemini API key saved and validated on this device.'
            : 'Gemini API key saved locally on this device.'),
      };
    },
    [persistConfig, profile?.selectedAIModel, storedConfig, user],
  );

  const validateGeminiKey = useCallback(
    async (keyId: string): Promise<AIProviderActionResult> => {
      if (!storedConfig) {
        return {
          ok: false,
          message: 'Add a Gemini API key first.',
        };
      }

      const entry = storedConfig.keys.find((key) => key.id === keyId);
      if (!entry) {
        return {
          ok: false,
          message: 'That Gemini API key was not found on this device.',
        };
      }

      setConnectionStatus('checking');
      const timestamp = new Date().toISOString();
      const liveValidation = await validateGeminiApiKey({
        apiKey: entry.apiKey,
        model: storedConfig.selectedModel,
      });
      const status = getKeyStatusFromValidation(liveValidation.state, liveValidation.errorKind);
      const nextConfig = normalizeGeminiConfig({
        ...storedConfig,
        updatedAt: timestamp,
        lastSuccessfulKeyId: liveValidation.isBlocking ? storedConfig.lastSuccessfulKeyId : entry.id,
        lastValidationState: liveValidation.state,
        lastValidationMessage: liveValidation.message,
        lastValidatedAt: timestamp,
        keys: storedConfig.keys.map((key) =>
          key.id === keyId
            ? {
                ...key,
                status,
                lastValidatedAt: timestamp,
                cooldownUntil:
                  status === 'rate_limited' || status === 'quota_exceeded'
                    ? new Date(Date.now() + 5 * 60 * 1000).toISOString()
                    : undefined,
              }
            : key,
        ),
      });

      await persistConfig(nextConfig, false);

      return {
        ok: !liveValidation.isBlocking,
        warning: liveValidation.state === 'warning',
        message: liveValidation.message,
      };
    },
    [persistConfig, storedConfig],
  );

  const validateAllGeminiKeys = useCallback(async (): Promise<AIProviderActionResult> => {
    if (!storedConfig || storedConfig.keys.length === 0) {
      return {
        ok: false,
        message: 'Add a Gemini API key first.',
      };
    }

    setConnectionStatus('checking');
    let nextConfig = storedConfig;
    let validCount = 0;
    let warningCount = 0;

    for (const entry of storedConfig.keys) {
      const timestamp = new Date().toISOString();
      const liveValidation = await validateGeminiApiKey({
        apiKey: entry.apiKey,
        model: storedConfig.selectedModel,
      });
      const status = getKeyStatusFromValidation(liveValidation.state, liveValidation.errorKind);

      if (liveValidation.state === 'success') {
        validCount += 1;
      } else if (liveValidation.state === 'warning') {
        warningCount += 1;
      }

      nextConfig = normalizeGeminiConfig({
        ...nextConfig,
        updatedAt: timestamp,
        lastSuccessfulKeyId: liveValidation.isBlocking ? nextConfig.lastSuccessfulKeyId : entry.id,
        lastValidationState: liveValidation.state,
        lastValidationMessage: liveValidation.message,
        lastValidatedAt: timestamp,
        keys: nextConfig.keys.map((key) =>
          key.id === entry.id
            ? {
                ...key,
                status,
                lastValidatedAt: timestamp,
                cooldownUntil:
                  status === 'rate_limited' || status === 'quota_exceeded'
                    ? new Date(Date.now() + 5 * 60 * 1000).toISOString()
                    : undefined,
              }
            : key,
        ),
      });
    }

    await persistConfig(nextConfig, false);

    return {
      ok: validCount > 0 || warningCount > 0,
      warning: warningCount > 0,
      message:
        validCount > 0
          ? `${validCount} Gemini key${validCount === 1 ? '' : 's'} validated successfully.`
          : 'No Gemini keys validated successfully. Check the saved keys and try again.',
    };
  }, [persistConfig, storedConfig]);

  const updateGeminiKey = useCallback(
    async ({ keyId, label, isDefault }: UpdateGeminiKeyInput) => {
      if (!storedConfig) {
        return;
      }

      const timestamp = new Date().toISOString();
      const nextConfig = normalizeGeminiConfig({
        ...storedConfig,
        updatedAt: timestamp,
        keys: storedConfig.keys.map((entry) => ({
          ...entry,
          label: entry.id === keyId && typeof label === 'string' ? label : entry.label,
          isDefault: typeof isDefault === 'boolean' ? entry.id === keyId && isDefault : entry.isDefault,
        })),
      });

      await persistConfig(nextConfig, false);
    },
    [persistConfig, storedConfig],
  );

  const removeGeminiKey = useCallback(
    async (keyId: string) => {
      if (!storedConfig) {
        return;
      }

      const timestamp = new Date().toISOString();
      const remainingKeys = storedConfig.keys.filter((entry) => entry.id !== keyId);
      const nextConfig = normalizeGeminiConfig({
        ...storedConfig,
        updatedAt: timestamp,
        keys: remainingKeys,
        lastSuccessfulKeyId:
          storedConfig.lastSuccessfulKeyId === keyId ? undefined : storedConfig.lastSuccessfulKeyId,
        hasApiKey: remainingKeys.length > 0,
      });

      await persistConfig(remainingKeys.length > 0 ? nextConfig : null, remainingKeys.length === 0);
    },
    [persistConfig, storedConfig],
  );

  const setDefaultGeminiKey = useCallback(
    async (keyId: string) => {
      await updateGeminiKey({ keyId, isDefault: true });
    },
    [updateGeminiKey],
  );

  const setGeminiFallbackEnabled = useCallback(
    async (enabled: boolean) => {
      const baseConfig = storedConfig ?? createEmptyGeminiConfig(profile?.selectedAIModel);
      const nextConfig = normalizeGeminiConfig({
        ...baseConfig,
        fallbackEnabled: enabled,
        updatedAt: new Date().toISOString(),
      });

      await persistConfig(nextConfig.keys.length > 0 ? nextConfig : null, Boolean(profile?.skippedAISetup));
    },
    [persistConfig, profile?.selectedAIModel, profile?.skippedAISetup, storedConfig],
  );

  const setGeminiSelectedModel = useCallback(
    async (modelId: string) => {
      const baseConfig = storedConfig ?? createEmptyGeminiConfig(profile?.selectedAIModel);
      const nextConfig = normalizeGeminiConfig({
        ...baseConfig,
        selectedModel: resolveProviderModel('gemini', modelId),
        updatedAt: new Date().toISOString(),
      });

      await persistConfig(nextConfig.keys.length > 0 ? nextConfig : null, Boolean(profile?.skippedAISetup));
    },
    [persistConfig, profile?.selectedAIModel, profile?.skippedAISetup, storedConfig],
  );

  const connectWithApiKey = useCallback(
    async ({ apiKey, selectedModel: nextModel, label }: ConnectWithApiKeyInput): Promise<AIProviderActionResult> =>
      addGeminiKey({
        apiKey,
        selectedModel: nextModel,
        label,
        validate: true,
      }),
    [addGeminiKey],
  );

  const requestProviderLogin = useCallback(async (): Promise<AIProviderActionResult> => {
    return {
      ok: false,
      unsupported: true,
      message: 'Direct Google account sign-in is not available here. Add a Gemini API key instead.',
    };
  }, []);

  const removeProvider = useCallback(async () => {
    await persistConfig(null, true);
    setSetupState('hidden');
    autoPromptedRef.current = true;
  }, [persistConfig]);

  const skipAISetup = useCallback(async () => {
    await persistConfig(null, true);
    setSetupState('hidden');
    autoPromptedRef.current = true;
  }, [persistConfig]);

  const getFeatureAvailability = useCallback(
    (feature: keyof typeof AI_FEATURE_DETAILS): AIAvailability => {
      if (safeClient) {
        return {
          feature,
          enabled: true,
          reason: '',
          ctaLabel: 'Connected',
          setupMode: 'manual',
          blockedBy: 'no_provider',
        };
      }

      if (connectionStatus === 'missing_local_credentials') {
        return {
          feature,
          enabled: false,
          reason:
            'This account has Gemini metadata, but this device does not have the saved Gemini API keys. Add a key locally to continue.',
          ctaLabel: 'Add Gemini key',
          setupMode: 'reconnect',
          blockedBy: 'missing_local_credentials',
        };
      }

      if (connectionStatus === 'invalid') {
        return {
          feature,
          enabled: false,
          reason: 'Your saved Gemini API keys need attention. Validate, update, or remove them to continue.',
          ctaLabel: 'Check Gemini keys',
          setupMode: 'reconnect',
          blockedBy: 'invalid_credentials',
        };
      }

      return {
        feature,
        enabled: false,
        reason: 'Add a Gemini API key or buy AI credits to use AI features.',
        ctaLabel: 'Add Gemini key',
        setupMode: 'manual',
        blockedBy: 'no_provider',
      };
    },
    [connectionStatus, safeClient],
  );

  const formatProviderError = useCallback(
    (error: unknown) => getProviderErrorMessage('gemini', error),
    [],
  );

  const geminiKeys = useMemo(
    () => storedConfig?.keys.map(toPublicGeminiKeyEntry) ?? [],
    [storedConfig],
  );

  const value = useMemo<AIProviderContextValue>(
    () => ({
      loading: storageLoading,
      client: safeClient,
      storedConfig,
      geminiKeys,
      fallbackEnabled: storedConfig?.fallbackEnabled ?? profileMetadata.fallbackEnabled,
      connectionStatus,
      profileMetadata,
      providerId,
      providerName,
      selectedModel,
      storageLocationLabel: getAIStorageMediumLabel(),
      setupState,
      providers: Object.values(AI_PROVIDERS),
      openSetup,
      closeSetup,
      connectWithApiKey,
      addGeminiKey,
      updateGeminiKey,
      removeGeminiKey,
      setDefaultGeminiKey,
      validateGeminiKey,
      validateAllGeminiKeys,
      setGeminiFallbackEnabled,
      setGeminiSelectedModel,
      requestProviderLogin,
      removeProvider,
      skipAISetup,
      getFeatureAvailability,
      formatProviderError,
    }),
    [
      addGeminiKey,
      closeSetup,
      connectWithApiKey,
      connectionStatus,
      formatProviderError,
      geminiKeys,
      getFeatureAvailability,
      openSetup,
      profileMetadata,
      providerId,
      providerName,
      removeGeminiKey,
      removeProvider,
      requestProviderLogin,
      safeClient,
      selectedModel,
      setDefaultGeminiKey,
      setGeminiFallbackEnabled,
      setGeminiSelectedModel,
      setupState,
      skipAISetup,
      storageLoading,
      storedConfig?.fallbackEnabled,
      storedConfig,
      updateGeminiKey,
      validateAllGeminiKeys,
      validateGeminiKey,
    ],
  );

  return <AIProviderContext.Provider value={value}>{children}</AIProviderContext.Provider>;
}

export function useAIProvider() {
  const context = useContext(AIProviderContext);

  if (!context) {
    throw new Error('useAIProvider must be used inside AIProviderProvider.');
  }

  return context;
}

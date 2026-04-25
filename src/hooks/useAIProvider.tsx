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
import { doc, updateDoc } from 'firebase/firestore';

import { useAuth } from './useAuth';
import { db } from '../lib/firebase';
import { createAIClient } from '../lib/ai/clientFactory';
import { getProviderErrorMessage } from '../lib/ai/errors';
import {
  AI_FEATURE_DETAILS,
  AI_PROVIDERS,
  getProviderDefinition,
  getProviderName,
  resolveProviderModel,
} from '../lib/ai/providers';
import {
  clearStoredAIProviderConfig,
  getAIStorageMediumLabel,
  loadStoredAIProviderConfig,
  saveStoredAIProviderConfig,
} from '../lib/ai/storage';
import { mergeValidationState, validateProviderApiKeyFormat } from '../lib/ai/validation';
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
  StoredAIProviderConfig,
} from '../lib/ai/types';

interface ConnectWithApiKeyInput {
  providerId: AIProviderId;
  apiKey: string;
  selectedModel?: string;
}

interface AIProviderContextValue {
  loading: boolean;
  client: AIClient | null;
  storedConfig: StoredAIProviderConfig | null;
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
  requestProviderLogin: (providerId: AIProviderId) => Promise<AIProviderActionResult>;
  removeProvider: () => Promise<void>;
  skipAISetup: () => Promise<void>;
  getFeatureAvailability: (feature: keyof typeof AI_FEATURE_DETAILS) => AIAvailability;
  formatProviderError: (error: unknown) => string;
}

const AIProviderContext = createContext<AIProviderContextValue | null>(null);

function deriveConnectionStatus({
  storageLoading,
  storedConfig,
  safeClientAvailable,
  profile,
}: {
  storageLoading: boolean;
  storedConfig: StoredAIProviderConfig | null;
  safeClientAvailable: boolean;
  profile:
    | {
        selectedAIProvider?: AIProviderId | null;
        hasAIConfigured?: boolean;
        aiConnectionMode?: AIConnectionMode;
      }
    | null
    | undefined;
}): AIConnectionStatus {
  if (storageLoading) {
    return 'loading';
  }

  if (storedConfig) {
    if (storedConfig.connectionMode === 'provider_login') {
      return 'unsupported_login';
    }

    if (!safeClientAvailable || storedConfig.lastValidationState === 'failed') {
      return 'invalid';
    }

    return 'connected';
  }

  if (profile?.selectedAIProvider || profile?.hasAIConfigured) {
    return profile.aiConnectionMode === 'provider_login' ? 'unsupported_login' : 'missing_local_credentials';
  }

  return 'disconnected';
}

export function AIProviderProvider({ children }: { children: ReactNode }) {
  const { user, profile } = useAuth();
  const [storedConfig, setStoredConfig] = useState<StoredAIProviderConfig | null>(null);
  const [storageLoading, setStorageLoading] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<AIConnectionStatus>('loading');
  const [setupState, setSetupState] = useState<AISetupState>('hidden');
  const autoPromptedRef = useRef(false);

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
        console.error('Error loading AI provider config:', error);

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

  const safeClient = useMemo(() => {
    if (!storedConfig || storedConfig.connectionMode !== 'api_key' || !storedConfig.apiKey) {
      return null;
    }

    try {
      return createAIClient(storedConfig);
    } catch (error) {
      console.error('Error creating AI client:', error);
      return null;
    }
  }, [storedConfig]);

  const profileMetadata = useMemo<AIProviderProfileMetadata>(
    () => ({
      selectedAIProvider: storedConfig?.providerId ?? profile?.selectedAIProvider ?? null,
      selectedAIModel: storedConfig?.selectedModel ?? profile?.selectedAIModel ?? null,
      aiConnectionMode: storedConfig?.connectionMode ?? profile?.aiConnectionMode ?? 'none',
      hasAIConfigured: Boolean(storedConfig) || Boolean(profile?.hasAIConfigured),
      skippedAISetup: Boolean(profile?.skippedAISetup),
      aiValidationState: mergeValidationState(
        storedConfig?.lastValidationState,
        profile?.aiValidationState,
      ),
      aiValidationMessage: storedConfig?.lastValidationMessage ?? profile?.aiValidationMessage ?? null,
      aiLastValidatedAt: storedConfig?.lastValidatedAt ?? profile?.aiLastValidatedAt ?? null,
    }),
    [
      profile?.aiLastValidatedAt,
      profile?.aiValidationMessage,
      profile?.aiValidationState,
      profile?.aiConnectionMode,
      profile?.hasAIConfigured,
      profile?.selectedAIModel,
      profile?.selectedAIProvider,
      profile?.skippedAISetup,
      storedConfig,
    ],
  );

  useEffect(() => {
    setConnectionStatus(
      deriveConnectionStatus({
        storageLoading,
        storedConfig,
        safeClientAvailable: Boolean(safeClient),
        profile,
      }),
    );
  }, [profile, safeClient, storageLoading, storedConfig]);

  const providerId = profileMetadata.selectedAIProvider;
  const providerName = getProviderName(providerId);
  const selectedModel = profileMetadata.selectedAIModel;

  useEffect(() => {
    if (!user || !profile || storageLoading || autoPromptedRef.current) {
      return;
    }

    if (storedConfig) {
      return;
    }

    if (profile.selectedAIProvider || profile.hasAIConfigured) {
      setSetupState(profile.aiConnectionMode === 'provider_login' ? 'manual' : 'reconnect');
      autoPromptedRef.current = true;
      return;
    }

    if (!profile.skippedAISetup) {
      setSetupState('required');
      autoPromptedRef.current = true;
    }
  }, [profile, storageLoading, storedConfig, user]);

  const updateProfileMetadata = useCallback(
    async (fields: Partial<AIProviderProfileMetadata>) => {
      if (!user) {
        return;
      }

      try {
        await updateDoc(doc(db, 'users', user.uid), fields);
      } catch (error) {
        console.error('Error updating AI provider metadata:', error);
      }
    },
    [user],
  );

  const openSetup = useCallback((mode: AISetupFlowMode = 'manual') => {
    setSetupState(mode);
  }, []);

  const closeSetup = useCallback(() => {
    setSetupState('hidden');
  }, []);

  const clearProviderState = useCallback(async () => {
    if (!user) {
      setStoredConfig(null);
      setConnectionStatus('disconnected');
      setSetupState('hidden');
      return;
    }

    await clearStoredAIProviderConfig(user.uid);
    setStoredConfig(null);
    setConnectionStatus('disconnected');
    setSetupState('hidden');
    autoPromptedRef.current = true;
  }, [user]);

  const connectWithApiKey = useCallback(
    async ({ providerId, apiKey, selectedModel }: ConnectWithApiKeyInput): Promise<AIProviderActionResult> => {
      if (!user) {
        return {
          ok: false,
          message: 'You need to be signed in before connecting an AI provider.',
        };
      }

      const validation = validateProviderApiKeyFormat(providerId, apiKey);
      const previousConnectionStatus = deriveConnectionStatus({
        storageLoading: false,
        storedConfig,
        safeClientAvailable: Boolean(safeClient),
        profile,
      });
      const hasExistingLocalCredentials =
        storedConfig?.connectionMode === 'api_key' && Boolean(storedConfig.apiKey);

      if (validation.state === 'invalid') {
        setConnectionStatus(hasExistingLocalCredentials ? previousConnectionStatus : 'disconnected');
        return {
          ok: false,
          message: validation.message ?? 'That API key format does not look right.',
        };
      }

      const resolvedModel = resolveProviderModel(providerId, selectedModel);
      const timestamp = new Date().toISOString();

      const baseConfig: StoredAIProviderConfig = {
        providerId,
        connectionMode: 'api_key',
        apiKey: validation.normalizedValue,
        selectedModel: resolvedModel,
        hasApiKey: true,
        createdAt: storedConfig?.providerId === providerId ? storedConfig.createdAt : timestamp,
        updatedAt: timestamp,
        lastValidationState: 'untested',
        lastValidationMessage: validation.message,
        lastValidatedAt: storedConfig?.lastValidatedAt,
      };

      setConnectionStatus('checking');

      try {
        const providerClient = createAIClient(baseConfig);
        const connectionCheck = await providerClient.validateCredential();

        const finalConfig: StoredAIProviderConfig = {
          ...baseConfig,
          lastValidationState: connectionCheck.state,
          lastValidationMessage: connectionCheck.message,
          lastValidatedAt: timestamp,
        };

        if (!connectionCheck.isBlocking) {
          await saveStoredAIProviderConfig(user.uid, finalConfig);
          setStoredConfig(finalConfig);
          setConnectionStatus('connected');
          setSetupState('hidden');
          autoPromptedRef.current = true;

          await updateProfileMetadata({
            selectedAIProvider: providerId,
            selectedAIModel: resolvedModel,
            aiConnectionMode: 'api_key',
            hasAIConfigured: true,
            skippedAISetup: false,
            aiValidationState: connectionCheck.state,
            aiValidationMessage: connectionCheck.message,
            aiLastValidatedAt: timestamp,
          });
        } else {
          setConnectionStatus(hasExistingLocalCredentials ? previousConnectionStatus : 'invalid');
        }

        return {
          ok: !connectionCheck.isBlocking,
          message: connectionCheck.message,
          warning: connectionCheck.state === 'warning',
        };
      } catch (error) {
        console.error('Error connecting AI provider:', error);
        setConnectionStatus(hasExistingLocalCredentials ? previousConnectionStatus : 'invalid');
        return {
          ok: false,
          message: getProviderErrorMessage(providerId, error),
        };
      }
    },
    [profile, safeClient, storedConfig, updateProfileMetadata, user],
  );

  const requestProviderLogin = useCallback(async (providerId: AIProviderId): Promise<AIProviderActionResult> => {
    const provider = getProviderDefinition(providerId);

    return {
      ok: false,
      unsupported: true,
      message: provider.loginAvailabilityMessage,
    };
  }, []);

  const removeProvider = useCallback(async () => {
    await clearProviderState();
    await updateProfileMetadata({
      selectedAIProvider: null,
      selectedAIModel: null,
      aiConnectionMode: 'none',
      hasAIConfigured: false,
      skippedAISetup: true,
      aiValidationState: 'untested',
      aiValidationMessage: null,
      aiLastValidatedAt: null,
    });
  }, [clearProviderState, updateProfileMetadata]);

  const skipAISetup = useCallback(async () => {
    await clearProviderState();
    await updateProfileMetadata({
      selectedAIProvider: null,
      selectedAIModel: null,
      aiConnectionMode: 'none',
      hasAIConfigured: false,
      skippedAISetup: true,
      aiValidationState: 'untested',
      aiValidationMessage: null,
      aiLastValidatedAt: null,
    });
  }, [clearProviderState, updateProfileMetadata]);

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
            'This account has AI metadata, but this device does not have the saved credentials. Reconnect the provider locally to continue.',
          ctaLabel: 'Reconnect provider',
          setupMode: 'reconnect',
          blockedBy: 'missing_local_credentials',
        };
      }

      if (connectionStatus === 'unsupported_login' || profileMetadata.aiConnectionMode === 'provider_login') {
        return {
          feature,
          enabled: false,
          reason: providerId
            ? getProviderDefinition(providerId).loginAvailabilityMessage
            : 'Direct provider sign-in is not currently supported here. Connect your API key instead.',
          ctaLabel: 'Use API key instead',
          setupMode: 'manual',
          blockedBy: 'unsupported_login',
        };
      }

      if (connectionStatus === 'invalid') {
        return {
          feature,
          enabled: false,
          reason:
            'Your saved AI credentials need attention on this device. Reconnect your provider or switch models to continue.',
          ctaLabel: 'Reconnect provider',
          setupMode: 'reconnect',
          blockedBy: 'invalid_credentials',
        };
      }

      return {
        feature,
        enabled: false,
        reason: 'Connect Gemini, OpenAI, or Anthropic to use this feature.',
        ctaLabel: 'Connect provider',
        setupMode: 'manual',
        blockedBy: 'no_provider',
      };
    },
    [connectionStatus, profileMetadata.aiConnectionMode, providerId, safeClient],
  );

  const formatProviderError = useCallback(
    (error: unknown) => getProviderErrorMessage(providerId ?? 'gemini', error),
    [providerId],
  );

  const value = useMemo<AIProviderContextValue>(
    () => ({
      loading: storageLoading,
      client: safeClient,
      storedConfig,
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
      requestProviderLogin,
      removeProvider,
      skipAISetup,
      getFeatureAvailability,
      formatProviderError,
    }),
    [
      safeClient,
      storedConfig,
      connectionStatus,
      profileMetadata,
      providerId,
      providerName,
      selectedModel,
      setupState,
      openSetup,
      closeSetup,
      connectWithApiKey,
      requestProviderLogin,
      removeProvider,
      skipAISetup,
      getFeatureAvailability,
      formatProviderError,
      storageLoading,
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

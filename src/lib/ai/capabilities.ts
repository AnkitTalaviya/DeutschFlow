import type {
  AIProviderCapabilities,
  AIProviderDefinition,
  AIProviderId,
  AIProviderModelOption,
} from './types';

export const GEMINI_PROVIDER_ID: AIProviderId = 'gemini';

const GEMINI_CAPABILITIES: AIProviderCapabilities = {
  supportsStoryGeneration: true,
  supportsGrammarExplanation: true,
  supportsVocabularyGeneration: true,
  supportsDictionaryFallback: true,
  supportsProviderLogin: false,
  supportsModelSelection: true,
};

export const GEMINI_MODELS: AIProviderModelOption[] = [
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash',
    description: 'Balanced default for fast stories, vocabulary, grammar help, and flashcard enrichment.',
    recommended: true,
  },
];

export const AI_PROVIDERS: Record<AIProviderId, AIProviderDefinition> = {
  gemini: {
    id: GEMINI_PROVIDER_ID,
    name: 'Google Gemini',
    shortName: 'Gemini',
    description:
      'Connect your Google GenAI key for stories, grammar help, vocabulary generation, and dictionary enrichment.',
    defaultModel: 'gemini-2.5-flash',
    models: GEMINI_MODELS,
    connectionModes: ['api_key'],
    status: 'supported',
    credentialLabel: 'Gemini API key',
    credentialPlaceholder: 'AIza...',
    formatHelp: 'Gemini keys usually come from Google AI Studio and often begin with AIza.',
    loginAvailabilityMessage:
      'Direct Google account sign-in for Gemini requests is not available in this client-only app. Add a Gemini API key instead.',
    clientUsageNote:
      'Gemini API keys are stored locally on this device and are never written to Firestore.',
    capabilities: GEMINI_CAPABILITIES,
  },
};

export function getProviderDefinition(providerId: AIProviderId = GEMINI_PROVIDER_ID) {
  return AI_PROVIDERS[providerId];
}

export function getProviderModels(providerId: AIProviderId = GEMINI_PROVIDER_ID) {
  return AI_PROVIDERS[providerId].models;
}

export function getDefaultProviderModel(providerId: AIProviderId = GEMINI_PROVIDER_ID) {
  return AI_PROVIDERS[providerId].defaultModel;
}

export function getProviderName(providerId: AIProviderId | null | undefined) {
  return providerId ? AI_PROVIDERS[providerId]?.name ?? 'Google Gemini' : 'Not connected';
}

export function isProviderModelSupported(providerId: AIProviderId, modelId: string) {
  return AI_PROVIDERS[providerId].models.some((model) => model.id === modelId);
}

export function resolveProviderModel(providerId: AIProviderId = GEMINI_PROVIDER_ID, modelId?: string | null) {
  if (modelId && isProviderModelSupported(providerId, modelId)) {
    return modelId;
  }

  return getDefaultProviderModel(providerId);
}

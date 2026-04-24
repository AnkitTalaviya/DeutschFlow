import type {
  AIProviderCapabilities,
  AIProviderDefinition,
  AIProviderId,
  AIProviderModelOption,
} from './types';

const SHARED_TEXT_CAPABILITIES: AIProviderCapabilities = {
  supportsStoryGeneration: true,
  supportsGrammarExplanation: true,
  supportsVocabularyGeneration: true,
  supportsDictionaryFallback: true,
  supportsProviderLogin: false,
  supportsModelSelection: true,
};

const GEMINI_MODELS: AIProviderModelOption[] = [
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash',
    description: 'Balanced default for fast stories, vocab, and grammar help.',
    recommended: true,
  },
];

const OPENAI_MODELS: AIProviderModelOption[] = [
  {
    id: 'gpt-5.4-mini',
    label: 'GPT-5.4 mini',
    description: 'Recommended default for responsive, lower-cost German learning tasks.',
    recommended: true,
  },
  {
    id: 'gpt-5.4',
    label: 'GPT-5.4',
    description: 'Higher-intelligence option for richer stories and grammar detail.',
  },
  {
    id: 'gpt-5.4-nano',
    label: 'GPT-5.4 nano',
    description: 'Fastest budget option for lighter suggestions and enrichment.',
  },
];

const ANTHROPIC_MODELS: AIProviderModelOption[] = [
  {
    id: 'claude-sonnet-4-6',
    label: 'Claude Sonnet 4.6',
    description: 'Recommended balance of speed and quality for most app flows.',
    recommended: true,
  },
  {
    id: 'claude-opus-4-7',
    label: 'Claude Opus 4.7',
    description: 'Highest-capability Claude option for complex reasoning tasks.',
  },
  {
    id: 'claude-haiku-4-5',
    label: 'Claude Haiku 4.5',
    description: 'Fastest Claude option for lighter, lower-latency tasks.',
  },
];

export const AI_PROVIDERS: Record<AIProviderId, AIProviderDefinition> = {
  gemini: {
    id: 'gemini',
    name: 'Google Gemini',
    shortName: 'Gemini',
    description: 'Connect your own Google AI Studio key for stories, grammar help, vocabulary generation, and dictionary enrichment.',
    defaultModel: 'gemini-2.5-flash',
    models: GEMINI_MODELS,
    connectionModes: ['api_key'],
    status: 'supported',
    credentialLabel: 'Gemini API key',
    credentialPlaceholder: 'AIza...',
    formatHelp: 'Gemini keys typically come from Google AI Studio and often begin with AIza.',
    loginAvailabilityMessage:
      'Direct Gemini account sign-in is not available in this app. Google documents OAuth flows for developer-managed app credentials, not a drop-in end-user Gemini quota login for this client-only architecture.',
    clientUsageNote:
      'Gemini is the best fit for this client-only build because Google ships a browser-friendly JavaScript SDK for Gemini API key access.',
    capabilities: SHARED_TEXT_CAPABILITIES,
  },
  openai: {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    description: 'Connect your own OpenAI API key to power the same AI features through OpenAI models.',
    defaultModel: 'gpt-5.4-mini',
    models: OPENAI_MODELS,
    connectionModes: ['api_key'],
    status: 'supported',
    credentialLabel: 'OpenAI API key',
    credentialPlaceholder: 'sk-...',
    formatHelp: 'OpenAI API keys usually begin with sk-.',
    loginAvailabilityMessage:
      'Direct OpenAI account sign-in is not currently available here. OpenAI documents API-key authentication for inference access, not an end-user OAuth flow that would let this app spend from a user ChatGPT/OpenAI account directly.',
    clientUsageNote:
      'OpenAI recommends keeping API keys off the client. This app can use a user-supplied key locally, but a backend proxy is safer for production scale.',
    capabilities: SHARED_TEXT_CAPABILITIES,
  },
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic',
    shortName: 'Anthropic',
    description: 'Connect your own Anthropic key to run AI features through Claude models.',
    defaultModel: 'claude-sonnet-4-6',
    models: ANTHROPIC_MODELS,
    connectionModes: ['api_key'],
    status: 'supported',
    credentialLabel: 'Anthropic API key',
    credentialPlaceholder: 'sk-ant-...',
    formatHelp: 'Anthropic API keys usually begin with sk-ant-.',
    loginAvailabilityMessage:
      'Direct Anthropic account sign-in is not currently available here. Anthropic documents API key authentication for Claude API access, and its TypeScript SDK is documented for server-side JavaScript applications.',
    clientUsageNote:
      'This client build uses direct HTTPS requests for Anthropic instead of the server-focused SDK. It works with a user-supplied key, but a backend proxy remains the safer architecture.',
    capabilities: SHARED_TEXT_CAPABILITIES,
  },
};

export function getProviderDefinition(providerId: AIProviderId) {
  return AI_PROVIDERS[providerId];
}

export function getProviderModels(providerId: AIProviderId) {
  return AI_PROVIDERS[providerId].models;
}

export function getDefaultProviderModel(providerId: AIProviderId) {
  return AI_PROVIDERS[providerId].defaultModel;
}

export function getProviderName(providerId: AIProviderId | null | undefined) {
  return providerId ? AI_PROVIDERS[providerId]?.name ?? providerId : 'Not connected';
}

export function isProviderModelSupported(providerId: AIProviderId, modelId: string) {
  return AI_PROVIDERS[providerId].models.some((model) => model.id === modelId);
}

export function resolveProviderModel(providerId: AIProviderId, modelId?: string | null) {
  if (modelId && isProviderModelSupported(providerId, modelId)) {
    return modelId;
  }

  return getDefaultProviderModel(providerId);
}

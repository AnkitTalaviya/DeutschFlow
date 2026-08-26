import type {
  AIClient,
  AIConnectionCheckResult,
  AIGenerateJsonInput,
  AIGenerateTextInput,
  AIProviderCapabilities,
} from '../ai/types';
import { aiProxyGenerateJSON, aiProxyGenerateText } from './billingService';

const PROXY_CAPABILITIES: AIProviderCapabilities = {
  supportsStoryGeneration: true,
  supportsGrammarExplanation: true,
  supportsVocabularyGeneration: true,
  supportsDictionaryFallback: true,
  supportsProviderLogin: false,
  supportsModelSelection: false,
};

// AIClient implementation that routes all requests through the backend AI proxy
// (POST /api/ai/generate) instead of calling a provider directly.
//
// The model is 'auto' because this client no longer knows it: credit-metered calls
// are served by DeepSeek, and the server picks a model per feature. Nothing renders
// a picker for it — supportsModelSelection is false.
export class ProxyAIClient implements AIClient {
  readonly providerId = 'gemini' as const;
  readonly defaultModel = 'auto';
  readonly selectedModel = 'auto';
  readonly capabilities = PROXY_CAPABILITIES;

  async generateText(input: AIGenerateTextInput): Promise<string> {
    return aiProxyGenerateText(input);
  }

  async generateJSON<T>(input: AIGenerateJsonInput): Promise<T> {
    return aiProxyGenerateJSON<T>(input);
  }

  async validateCredential(): Promise<AIConnectionCheckResult> {
    return {
      state: 'success',
      message: 'Connected via Sprako AI credits.',
      isBlocking: false,
    };
  }
}

export function createProxyAIClient(): ProxyAIClient {
  return new ProxyAIClient();
}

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

// AIClient implementation that routes all requests through the Appwrite
// aiProxyGenerate function instead of calling Gemini directly.
export class ProxyAIClient implements AIClient {
  readonly providerId = 'gemini' as const;
  readonly defaultModel = 'gemini-2.5-flash';
  readonly selectedModel = 'gemini-2.5-flash';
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
      message: 'Connected via DeutschFlow Pro subscription.',
      isBlocking: false,
    };
  }
}

export function createProxyAIClient(): ProxyAIClient {
  return new ProxyAIClient();
}

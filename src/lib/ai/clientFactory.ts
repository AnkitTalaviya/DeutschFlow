import { createGeminiAIClient } from './geminiClient';
import type { AIClient, StoredAIProviderConfig } from './types';

type AIConfigUpdateHandler = (config: StoredAIProviderConfig) => void | Promise<void>;

export function createAIClient(
  config: StoredAIProviderConfig,
  onConfigUpdate?: AIConfigUpdateHandler,
): AIClient {
  return createGeminiAIClient(config, onConfigUpdate);
}

import type { GenerateContentResponse } from '@google/genai';

// The Gemini SDK is ~280 kB of the entry chunk, but it is only ever used by
// BYOK users (everyone else goes through the server-side proxy client, which
// never touches it). AIProviderProvider wraps the whole app, so a static import
// made every learner download it before the first screen. It is pulled in on
// first use instead — a type-only import above keeps the types free.
type GenAIModule = typeof import('@google/genai');
let genAIPromise: Promise<GenAIModule> | null = null;

function loadGenAI(): Promise<GenAIModule> {
  genAIPromise ??= import('@google/genai');
  return genAIPromise;
}

import { getProviderDefinition } from './capabilities';
import {
  createAllGeminiKeysUnavailableError,
  isGeminiFallbackError,
  normalizeGeminiError,
} from './geminiErrors';
import {
  applyGeminiKeyFailure,
  applyGeminiKeySuccess,
  getGeminiKeyAttemptOrder,
  getGeminiStatusAfterErrorKind,
} from './geminiKeyManager';
import { validateGeminiApiKey } from './geminiValidation';
import type {
  AIClient,
  AIConnectionCheckResult,
  AIGenerateJsonInput,
  AIGenerateTextInput,
  AIProviderCapabilities,
  AIProviderId,
  StoredAIProviderConfig,
  StoredGeminiApiKeyEntry,
} from './types';

type GeminiConfigUpdateHandler = (config: StoredAIProviderConfig) => void | Promise<void>;

export function extractJsonFromText<T>(text: string): T {
  const trimmed = text.trim();
  const withoutFences = trimmed.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');

  try {
    return JSON.parse(withoutFences) as T;
  } catch {
    const firstCurly = withoutFences.indexOf('{');
    const lastCurly = withoutFences.lastIndexOf('}');
    if (firstCurly !== -1 && lastCurly !== -1 && lastCurly > firstCurly) {
      return JSON.parse(withoutFences.slice(firstCurly, lastCurly + 1)) as T;
    }

    const firstBracket = withoutFences.indexOf('[');
    const lastBracket = withoutFences.lastIndexOf(']');
    if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
      return JSON.parse(withoutFences.slice(firstBracket, lastBracket + 1)) as T;
    }

    throw new Error('Gemini returned text that was not valid JSON.');
  }
}

export class GeminiAIClient implements AIClient {
  private config: StoredAIProviderConfig;
  private readonly provider = getProviderDefinition('gemini');

  constructor(config: StoredAIProviderConfig, private readonly onConfigUpdate?: GeminiConfigUpdateHandler) {
    this.config = config;
  }

  get providerId(): AIProviderId {
    return 'gemini';
  }

  get defaultModel() {
    return this.provider.defaultModel;
  }

  get selectedModel() {
    return this.config.selectedModel;
  }

  get capabilities(): AIProviderCapabilities {
    return this.provider.capabilities;
  }

  async validateCredential(): Promise<AIConnectionCheckResult> {
    const key = getGeminiKeyAttemptOrder(this.config)[0];

    if (!key) {
      return {
        state: 'failed',
        message: 'Add a Gemini API key to use AI features.',
        isBlocking: true,
        errorKind: 'invalid_credentials',
      };
    }

    return validateGeminiApiKey({
      apiKey: key.apiKey,
      model: this.selectedModel,
    });
  }

  private async commit(nextConfig: StoredAIProviderConfig) {
    this.config = nextConfig;
    await this.onConfigUpdate?.(nextConfig);
  }

  private async runWithFallback<T>(operation: (key: StoredGeminiApiKeyEntry) => Promise<T>): Promise<T> {
    const candidates = getGeminiKeyAttemptOrder(this.config);
    const maxAttempts = candidates.length;

    if (maxAttempts === 0) {
      throw createAllGeminiKeysUnavailableError();
    }

    let lastError: unknown = null;

    for (let index = 0; index < maxAttempts; index += 1) {
      const key = candidates[index];

      try {
        const result = await operation(key);
        await this.commit(applyGeminiKeySuccess(this.config, key.id));
        return result;
      } catch (error) {
        const normalized = normalizeGeminiError(error);
        lastError = normalized;

        if (isGeminiFallbackError(normalized)) {
          await this.commit(
            applyGeminiKeyFailure({
              config: this.config,
              keyId: key.id,
              status: getGeminiStatusAfterErrorKind(normalized.kind),
              message: normalized.message,
            }),
          );

          if (this.config.fallbackEnabled && index < maxAttempts - 1) {
            continue;
          }
        }

        throw normalized;
      }
    }

    throw lastError ?? createAllGeminiKeysUnavailableError();
  }

  private async generateContent({
    key,
    input,
    json,
  }: {
    key: StoredGeminiApiKeyEntry;
    input: AIGenerateTextInput | AIGenerateJsonInput;
    json?: boolean;
  }) {
    const { GoogleGenAI } = await loadGenAI();
    const ai = new GoogleGenAI({ apiKey: key.apiKey });
    const response = await ai.models.generateContent({
      model: input.model ?? this.selectedModel,
      contents: input.prompt,
      config: {
        systemInstruction: input.systemInstruction,
        ...(json
          ? {
              responseMimeType: 'application/json',
              responseSchema: (input as AIGenerateJsonInput).responseSchema as never,
            }
          : {}),
      },
    });

    return response;
  }

  async generateText(input: AIGenerateTextInput) {
    const response = await this.runWithFallback<GenerateContentResponse>((key) =>
      this.generateContent({ key, input }),
    );

    if (!response.text) {
      throw new Error('Gemini returned an empty response.');
    }

    return response.text;
  }

  async generateJSON<T>(input: AIGenerateJsonInput) {
    const response = await this.runWithFallback<GenerateContentResponse>((key) =>
      this.generateContent({ key, input, json: true }),
    );

    if (!response.text) {
      throw new Error('Gemini returned an empty response.');
    }

    return extractJsonFromText<T>(response.text);
  }
}

export function createGeminiAIClient(config: StoredAIProviderConfig, onConfigUpdate?: GeminiConfigUpdateHandler): AIClient {
  return new GeminiAIClient(config, onConfigUpdate);
}

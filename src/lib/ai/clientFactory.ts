import { GoogleGenAI, type GenerateContentResponse } from '@google/genai';

import { getProviderDefinition } from './capabilities';
import { AIProviderRequestError, classifyProviderConnectionError } from './errors';
import type {
  AIClient,
  AIConnectionCheckResult,
  AIGenerateJsonInput,
  AIGenerateTextInput,
  AIProviderCapabilities,
  AIProviderId,
  StoredAIProviderConfig,
} from './types';

function extractJsonFromText<T>(text: string): T {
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

    throw new Error('The provider returned text that was not valid JSON.');
  }
}

async function parseErrorResponse(providerId: AIProviderId, response: Response) {
  let message = `${response.status} ${response.statusText}`.trim();
  let code: string | undefined;

  try {
    const data = (await response.json()) as {
      error?: { message?: string; type?: string; code?: string };
      message?: string;
      type?: string;
      code?: string;
    };

    message = data.error?.message ?? data.message ?? message;
    code = data.error?.code ?? data.error?.type ?? data.code ?? data.type;
  } catch {
    // Ignore JSON parse failures and fall back to the HTTP status text.
  }

  throw new AIProviderRequestError({
    providerId,
    message,
    statusCode: response.status,
    code,
  });
}

function extractOpenAIText(data: unknown) {
  if (
    typeof data === 'object' &&
    data !== null &&
    'output_text' in data &&
    typeof (data as { output_text?: unknown }).output_text === 'string'
  ) {
    return (data as { output_text: string }).output_text;
  }

  if (
    typeof data === 'object' &&
    data !== null &&
    'output' in data &&
    Array.isArray((data as { output?: unknown[] }).output)
  ) {
    const chunks: string[] = [];

    for (const outputItem of (data as { output: unknown[] }).output) {
      if (
        typeof outputItem === 'object' &&
        outputItem !== null &&
        'content' in outputItem &&
        Array.isArray((outputItem as { content?: unknown[] }).content)
      ) {
        for (const contentItem of (outputItem as { content: unknown[] }).content) {
          if (
            typeof contentItem === 'object' &&
            contentItem !== null &&
            'text' in contentItem &&
            typeof (contentItem as { text?: unknown }).text === 'string'
          ) {
            chunks.push((contentItem as { text: string }).text);
          }
        }
      }
    }

    if (chunks.length > 0) {
      return chunks.join('\n').trim();
    }
  }

  throw new Error('The provider returned an empty response.');
}

function extractAnthropicText(data: unknown) {
  if (
    typeof data === 'object' &&
    data !== null &&
    'content' in data &&
    Array.isArray((data as { content?: unknown[] }).content)
  ) {
    const text = (data as { content: unknown[] }).content
      .filter(
        (item): item is { type: string; text: string } =>
          typeof item === 'object' &&
          item !== null &&
          (item as { type?: unknown }).type === 'text' &&
          typeof (item as { text?: unknown }).text === 'string',
      )
      .map((item) => item.text)
      .join('\n')
      .trim();

    if (text) {
      return text;
    }
  }

  throw new Error('The provider returned an empty response.');
}

abstract class BaseAIClient implements AIClient {
  protected readonly provider = getProviderDefinition(this.config.providerId);

  constructor(protected readonly config: StoredAIProviderConfig) {}

  get providerId() {
    return this.config.providerId;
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
    try {
      await this.generateText({
        prompt: 'Reply with exactly: OK',
        model: this.selectedModel,
      });

      return {
        state: 'success',
        message: `Connected to ${this.provider.shortName}. AI features are ready on this device.`,
        isBlocking: false,
      };
    } catch (error) {
      return classifyProviderConnectionError(this.providerId, error);
    }
  }

  abstract generateText(input: AIGenerateTextInput): Promise<string>;
  abstract generateJSON<T>(input: AIGenerateJsonInput): Promise<T>;
}

function isRetriableGeminiError(error: unknown) {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  return (
    msg.includes('429') ||
    msg.includes('503') ||
    msg.includes('rate limit') ||
    msg.includes('resource exhausted') ||
    msg.includes('quota') ||
    msg.includes('high demand') ||
    msg.includes('temporarily unavailable') ||
    msg.includes('service unavailable') ||
    msg.includes('server overloaded') ||
    msg.includes('overloaded')
  );
}

async function withGeminiRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      return await fn();
    } catch (error) {
      if (isRetriableGeminiError(error) && attempt < maxRetries) {
        // Exponential backoff for transient quota and availability spikes: 2s, 4s, 8s
        const delayMs = 2000 * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delayMs));
        attempt++;
      } else {
        throw error;
      }
    }
  }
}

class GeminiAIClient extends BaseAIClient {
  private readonly ai;

  constructor(config: StoredAIProviderConfig) {
    super(config);
    this.ai = new GoogleGenAI({ apiKey: config.apiKey });
  }

  async generateText(input: AIGenerateTextInput) {
    const response = await withGeminiRetry<GenerateContentResponse>(() =>
      this.ai.models.generateContent({
        model: input.model ?? this.selectedModel,
        contents: input.prompt,
        config: {
          systemInstruction: input.systemInstruction,
        },
      })
    );

    if (!response.text) {
      throw new Error('The provider returned an empty response.');
    }

    return response.text;
  }

  async generateJSON<T>(input: AIGenerateJsonInput) {
    const response = await withGeminiRetry<GenerateContentResponse>(() =>
      this.ai.models.generateContent({
        model: input.model ?? this.selectedModel,
        contents: input.prompt,
        config: {
          systemInstruction: input.systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: input.responseSchema as never,
        },
      })
    );

    if (!response.text) {
      throw new Error('The provider returned an empty response.');
    }

    return extractJsonFromText<T>(response.text);
  }
}

class OpenAIClient extends BaseAIClient {
  private get apiKey() {
    if (!this.config.apiKey) {
      throw new Error('Missing OpenAI API key.');
    }

    return this.config.apiKey;
  }

  private async createResponse(input: AIGenerateTextInput) {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: input.model ?? this.selectedModel,
        instructions: input.systemInstruction,
        input: input.prompt,
      }),
    });

    if (!response.ok) {
      await parseErrorResponse(this.providerId, response);
    }

    return (await response.json()) as unknown;
  }

  async generateText(input: AIGenerateTextInput) {
    const data = await this.createResponse(input);
    return extractOpenAIText(data);
  }

  async generateJSON<T>(input: AIGenerateJsonInput) {
    const text = await this.generateText({
      ...input,
      prompt: `${input.prompt}\n\nReturn valid JSON only.`,
    });

    return extractJsonFromText<T>(text);
  }
}

class AnthropicAIClient extends BaseAIClient {
  private get apiKey() {
    if (!this.config.apiKey) {
      throw new Error('Missing Anthropic API key.');
    }

    return this.config.apiKey;
  }

  private async createMessage(input: AIGenerateTextInput) {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': this.apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: input.model ?? this.selectedModel,
        max_tokens: 3000,
        system: input.systemInstruction,
        messages: [{ role: 'user', content: input.prompt }],
      }),
    });

    if (!response.ok) {
      await parseErrorResponse(this.providerId, response);
    }

    return (await response.json()) as unknown;
  }

  async generateText(input: AIGenerateTextInput) {
    const data = await this.createMessage(input);
    return extractAnthropicText(data);
  }

  async generateJSON<T>(input: AIGenerateJsonInput) {
    const text = await this.generateText({
      ...input,
      prompt: `${input.prompt}\n\nReturn valid JSON only.`,
    });

    return extractJsonFromText<T>(text);
  }
}

export function createAIClient(config: StoredAIProviderConfig): AIClient {
  switch (config.providerId) {
    case 'gemini':
      return new GeminiAIClient(config);
    case 'openai':
      return new OpenAIClient(config);
    case 'anthropic':
      return new AnthropicAIClient(config);
    default:
      throw new Error('Unsupported AI provider.');
  }
}

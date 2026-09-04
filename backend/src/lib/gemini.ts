// Gemini is the BYOK provider: it is only ever reached with a key the user
// supplied themselves. Credit-metered traffic goes to DeepSeek (see deepseek.ts).
import { AIProviderError } from './ai-errors.js';
import { NO_USAGE, type ProviderUsage } from './ai-pricing.js';

const BASE_URL      = 'https://generativelanguage.googleapis.com/v1beta/models';
const DEFAULT_MODEL = 'gemini-2.5-flash';
const MAX_PROMPT    = 8_000;
const MAX_SYSTEM    = 2_000;
const GEMINI_TIMEOUT_MS = 30_000;

export const ALLOWED_MODELS = new Set([
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
]);

export interface GeminiRequest {
  prompt:            string;
  systemInstruction?: string;
  model?:            string;
  json?:             boolean;
  responseSchema?:   unknown;
  /**
   * Required: Gemini is BYOK-only, so the key is always one the user supplied —
   * decrypted from the DB, or the raw key being validated before it is stored.
   * There is no server-side Gemini key to fall back to, and making this required
   * means the compiler proves it rather than a runtime check catching it.
   */
  apiKey:            string;
}

/**
 * Text plus token usage. The learner's own key pays for this call, so the usage is
 * recorded for visibility but always priced at zero cost to the application.
 */
export interface GeminiResult {
  text:  string;
  usage: ProviderUsage;
}

export class GeminiError extends AIProviderError {
  constructor(message: string, status = 500) {
    super(message, status);
    this.name = 'GeminiError';
  }
}

export async function callGemini(req: GeminiRequest): Promise<GeminiResult> {
  const apiKey = req.apiKey;
  if (!apiKey) throw new GeminiError('No Gemini API key configured.', 500);

  const model = req.model && ALLOWED_MODELS.has(req.model) ? req.model : DEFAULT_MODEL;

  if (req.prompt.length > MAX_PROMPT) {
    throw new GeminiError(`Prompt exceeds ${MAX_PROMPT} character limit.`, 400);
  }
  if (req.systemInstruction && req.systemInstruction.length > MAX_SYSTEM) {
    throw new GeminiError(`System instruction exceeds ${MAX_SYSTEM} character limit.`, 400);
  }

  // API key is sent in a request header, NOT in the URL query string.
  // Putting the key in the URL causes it to appear in server access logs,
  // Heroku log drains, and browser history if the request is ever proxied.
  const url  = `${BASE_URL}/${model}:generateContent`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: req.prompt }] }],
    ...(req.systemInstruction
      ? { systemInstruction: { parts: [{ text: req.systemInstruction }] } }
      : {}),
    generationConfig: req.json
      ? { responseMimeType: 'application/json', ...(req.responseSchema ? { responseSchema: req.responseSchema } : {}) }
      : {},
  };

  const controller = new AbortController();
  const timeout    = setTimeout(() => controller.abort(), GEMINI_TIMEOUT_MS);

  const res = await fetch(url, {
    method:  'POST',
    headers: {
      'Content-Type':    'application/json',
      'x-goog-api-key':  apiKey,
    },
    body:   JSON.stringify(body),
    signal: controller.signal,
  }).finally(() => clearTimeout(timeout));

  if (!res.ok) {
    throw new GeminiError(`Gemini ${res.status}: ${await res.text()}`, res.status >= 500 ? 502 : 400);
  }

  const data = await res.json() as {
    candidates?: Array<{ content: { parts: Array<{ text: string }> } }>;
    usageMetadata?: {
      promptTokenCount?:        number;
      candidatesTokenCount?:    number;
      cachedContentTokenCount?: number;
    };
  };

  const usage: ProviderUsage = data.usageMetadata
    ? {
        inputTokens:       data.usageMetadata.promptTokenCount        ?? null,
        outputTokens:      data.usageMetadata.candidatesTokenCount    ?? null,
        cachedInputTokens: data.usageMetadata.cachedContentTokenCount ?? null,
      }
    : NO_USAGE;

  return { text: data.candidates?.[0]?.content?.parts?.[0]?.text ?? '', usage };
}

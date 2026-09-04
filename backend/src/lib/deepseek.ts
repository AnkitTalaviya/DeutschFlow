/**
 * DeepSeek client — the provider behind credit-metered requests.
 *
 * Mirrors callGemini()'s contract (same guard rails, returns a bare string) so the
 * gateway can swap providers without either route learning a new response shape.
 *
 * Three things about this API differ from Gemini and are handled here:
 *
 *   1. Both models reason by default and bill reasoning as output tokens. Left alone,
 *      `deepseek-v4-pro` at max_tokens:600 spends the entire budget thinking and
 *      returns an EMPTY string. `reasoning_effort` is always sent explicitly.
 *   2. `response_format: {type:'json_schema'}` answers "This response_format type is
 *      unavailable now". Only `json_object` exists, so a caller's responseSchema has
 *      to be described in the system message instead — see buildSystemMessage().
 *   3. Truncation is the realistic failure mode, and truncated JSON fails at the
 *      parser with a useless message. finish_reason is checked before returning.
 */

import { AIProviderError } from './ai-errors.js';
import { NO_USAGE, type ProviderUsage } from './ai-pricing.js';
import type { ReasoningEffort } from './model-router.js';

const BASE_URL          = 'https://api.deepseek.com/chat/completions';
const MAX_PROMPT        = 8_000;
const MAX_SYSTEM        = 2_000;
const DEEPSEEK_TIMEOUT_MS = 60_000;

export class DeepSeekError extends AIProviderError {
  constructor(message: string, status = 500) {
    super(message, status);
    this.name = 'DeepSeekError';
  }
}

/**
 * Text plus what the call cost in tokens.
 *
 * The usage numbers used to be parsed and dropped, which left `ai_usage_log` unable to
 * report spend at all. They are reported by the provider, so they are recorded rather
 * than estimated.
 */
export interface DeepSeekResult {
  text:  string;
  usage: ProviderUsage;
}

export interface DeepSeekRequest {
  prompt:             string;
  systemInstruction?: string;
  model:              string;
  reasoningEffort:    ReasoningEffort;
  maxTokens:          number;
  temperature:        number;
  json?:              boolean;
  responseSchema?:    unknown;
  apiKey:             string;
}

/**
 * The schema is appended to the system message rather than the prompt so the whole
 * instruction block stays a stable prefix. DeepSeek caches prefixes automatically and
 * a cache hit costs ~1/31st of a miss, which matters most for conversation turns —
 * they resend the character prompt on every single turn.
 *
 * MAX_SYSTEM applies to the caller's text only. Validating the combined string would
 * reject legitimate requests: the story schema alone is ~700 characters.
 */
function buildSystemMessage(req: DeepSeekRequest): string | null {
  const base = req.systemInstruction?.trim() ?? '';

  if (base.length > MAX_SYSTEM) {
    throw new DeepSeekError(`System instruction exceeds ${MAX_SYSTEM} character limit.`, 400);
  }

  if (!req.json) return base || null;

  const parts = [base];
  parts.push(
    req.responseSchema
      ? 'Return valid JSON only, matching this JSON Schema exactly. Never wrap JSON in markdown fences.\n' +
        `SCHEMA:\n${JSON.stringify(req.responseSchema)}`
      : 'Return valid JSON only. Never wrap JSON in markdown fences.',
  );

  return parts.filter(Boolean).join('\n\n');
}

/**
 * Models are told not to fence, and mostly obey. "Mostly" is not a parsing strategy —
 * the frontend strips fences too, but conversations.ts parses server-side.
 */
function stripCodeFences(text: string): string {
  const trimmed = text.trim();
  if (!trimmed.startsWith('```')) return trimmed;

  return trimmed
    .replace(/^```(?:json)?\s*\n?/i, '')
    .replace(/\n?```\s*$/, '')
    .trim();
}

export async function callDeepSeek(req: DeepSeekRequest): Promise<DeepSeekResult> {
  if (!req.apiKey) throw new DeepSeekError('No DeepSeek API key configured.', 500);

  if (req.prompt.length > MAX_PROMPT) {
    throw new DeepSeekError(`Prompt exceeds ${MAX_PROMPT} character limit.`, 400);
  }

  const systemMessage = buildSystemMessage(req);

  // System first, user last — that ordering is what makes the prefix cacheable.
  const messages = [
    ...(systemMessage ? [{ role: 'system' as const, content: systemMessage }] : []),
    { role: 'user' as const, content: req.prompt },
  ];

  const body = {
    model:            req.model,
    messages,
    max_tokens:       req.maxTokens,
    temperature:      req.temperature,
    reasoning_effort: req.reasoningEffort,
    ...(req.json ? { response_format: { type: 'json_object' as const } } : {}),
  };

  const controller = new AbortController();
  const timeout    = setTimeout(() => controller.abort(), DEEPSEEK_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(BASE_URL, {
      method:  'POST',
      headers: {
        'Content-Type':  'application/json',
        'Authorization': `Bearer ${req.apiKey}`,
      },
      body:   JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (err) {
    // A timeout is our infrastructure failing, not the user's input: 502 keeps it on
    // the >= 500 side so the gateway and conversations.ts both refund.
    if (err instanceof Error && err.name === 'AbortError') {
      throw new DeepSeekError(`DeepSeek request timed out after ${DEEPSEEK_TIMEOUT_MS}ms.`, 502);
    }
    throw new DeepSeekError(`DeepSeek request failed: ${err instanceof Error ? err.message : 'unknown error'}`, 502);
  } finally {
    clearTimeout(timeout);
  }

  if (!res.ok) {
    // Callers refund on status >= 500, so this mapping decides who pays for a
    // failure. On this path the user supplies only a prompt — already length-checked
    // above — so essentially every upstream rejection is our misconfiguration:
    // 401/403 a revoked platform key, 402 our balance empty, 429 our rate limit.
    // Billing someone 15 credits for a conversation our own dead key can never
    // answer is the worst outcome here, so those all refund.
    const OURS = new Set([401, 402, 403, 408, 429]);
    const status = res.status >= 500 || OURS.has(res.status) ? 502 : 400;
    throw new DeepSeekError(`DeepSeek ${res.status}: ${await res.text()}`, status);
  }

  const data = await res.json() as {
    choices?: Array<{ message?: { content?: string }; finish_reason?: string }>;
    usage?: {
      prompt_tokens?:           number;
      completion_tokens?:       number;
      prompt_cache_hit_tokens?: number;
    };
  };

  const choice = data.choices?.[0];

  if (choice?.finish_reason === 'length') {
    throw new DeepSeekError(
      `DeepSeek response was truncated at ${req.maxTokens} tokens. The reply is incomplete.`,
      502,
    );
  }

  const content = choice?.message?.content ?? '';

  // An empty body with a normal finish_reason means reasoning ate the budget —
  // exactly the failure mode reasoning_effort:'none' exists to prevent.
  if (!content.trim()) {
    throw new DeepSeekError('DeepSeek returned an empty response.', 502);
  }

  // `?? null` rather than `?? 0`: a provider that reports nothing must not be recorded
  // as a free call. Null means unknown, and the cost estimator refuses to price it.
  const usage: ProviderUsage = data.usage
    ? {
        inputTokens:       data.usage.prompt_tokens           ?? null,
        outputTokens:      data.usage.completion_tokens       ?? null,
        cachedInputTokens: data.usage.prompt_cache_hit_tokens ?? null,
      }
    : NO_USAGE;

  return { text: req.json ? stripCodeFences(content) : content, usage };
}

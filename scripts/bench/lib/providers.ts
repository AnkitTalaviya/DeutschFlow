/**
 * Provider calls for benchmark traffic only.
 *
 * This does NOT reuse backend/src/lib/{deepseek,gemini}.ts, and that is a deliberate
 * deviation with two stated reasons:
 *
 *   1. Those clients discard `usage`. Cost observability is the whole point of a
 *      benchmark run, and a harness that cannot count tokens cannot report a cost.
 *   2. They throw on an empty or truncated response. For the application that is
 *      correct — a learner must never see broken output. For a benchmark it destroys
 *      the measurement: a refusal, a truncation and an outage are all results, and
 *      have to be recorded as data rather than raised as exceptions.
 *
 * The runtime path is unchanged and unimported. Nothing here can affect a learner.
 */

import type { BenchRequest, TokenUsage } from './types.ts';

const DEEPSEEK_URL = 'https://api.deepseek.com/chat/completions';
const GEMINI_URL   = 'https://generativelanguage.googleapis.com/v1beta/models';
const TIMEOUT_MS   = 60_000;

export interface ProviderResult {
  text: string;
  usage: TokenUsage;
  durationMs: number;
  error: string | null;
  /**
   * True when the failure was the transport rather than the model — a rate limit, an
   * overloaded endpoint, a timeout.
   *
   * This distinction is a measurement concern, not a convenience. A 429 cached as a
   * response would be scored as a wrong answer, and a free-tier run would report the
   * model as less accurate than it is. Retryable failures must never reach the cache.
   */
  retryable: boolean;
}

/** 429 = rate limited, 5xx = their side. Neither says anything about German grammar. */
export function isRetryableStatus(status: number): boolean {
  return status === 429 || status >= 500;
}

export class MissingKeyError extends Error {}

export function keyFor(provider: BenchRequest['provider']): string {
  const name = provider === 'deepseek' ? 'DEEPSEEK_API_KEY' : 'GEMINI_API_KEY';
  const key = process.env[name];
  if (!key) {
    throw new MissingKeyError(
      `${name} is not set. Benchmark traffic should prefer the BYOK/free-tier path — ` +
      `set GEMINI_API_KEY and run Gemini before spending on the platform key.`,
    );
  }
  return key;
}

async function postJson(url: string, body: unknown, headers: Record<string, string>): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body:    JSON.stringify(body),
      signal:  controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

async function callDeepSeek(req: BenchRequest, apiKey: string): Promise<ProviderResult> {
  const started = Date.now();

  const messages = [
    ...(req.systemInstruction ? [{ role: 'system', content: req.systemInstruction }] : []),
    { role: 'user', content: req.prompt },
  ];

  const res = await postJson(DEEPSEEK_URL, {
    model:            req.model,
    messages,
    max_tokens:       req.maxTokens,
    temperature:      req.temperature,
    reasoning_effort: req.reasoningEffort,
  }, { Authorization: `Bearer ${apiKey}` });

  const durationMs = Date.now() - started;

  if (!res.ok) {
    return { text: '', usage: { inputTokens: null, outputTokens: null }, durationMs,
             error: `deepseek ${res.status}: ${(await res.text()).slice(0, 300)}`,
             retryable: isRetryableStatus(res.status) };
  }

  const data = await res.json() as {
    choices?: Array<{ message?: { content?: string }; finish_reason?: string }>;
    usage?: { prompt_tokens?: number; completion_tokens?: number };
  };

  const choice = data.choices?.[0];
  const text   = choice?.message?.content ?? '';

  return {
    text,
    usage: {
      inputTokens:  data.usage?.prompt_tokens ?? null,
      outputTokens: data.usage?.completion_tokens ?? null,
    },
    durationMs,
    // A truncation is recorded, not thrown: it is a real property of the model at
    // this max_tokens and the scorer should see the partial answer.
    error: choice?.finish_reason === 'length' ? 'truncated at max_tokens'
         : text.trim() ? null : 'empty response',
    retryable: false,
  };
}

async function callGemini(req: BenchRequest, apiKey: string): Promise<ProviderResult> {
  const started = Date.now();

  const res = await postJson(
    `${GEMINI_URL}/${encodeURIComponent(req.model)}:generateContent`,
    {
      contents: [{ role: 'user', parts: [{ text: req.prompt }] }],
      ...(req.systemInstruction
        ? { systemInstruction: { parts: [{ text: req.systemInstruction }] } }
        : {}),
      generationConfig: {
        temperature:     req.temperature,
        maxOutputTokens: req.maxTokens,
        // Gemini 2.5 Flash reasons by default and bills that reasoning against
        // maxOutputTokens — exactly the trap deepseek.ts documents. Left alone, 70 of
        // 108 correction calls burned the whole budget thinking and returned nothing,
        // which scored as 70 wrong answers and made the model look far worse than it is.
        //
        // Mapped from reasoningEffort so it travels in the request hash: DeepSeek gets
        // reasoning_effort:'none', so Gemini gets thinkingBudget:0 and the two are
        // actually being compared on the same footing.
        ...(req.reasoningEffort === 'none' ? { thinkingConfig: { thinkingBudget: 0 } } : {}),
      },
    },
    { 'x-goog-api-key': apiKey },
  );

  const durationMs = Date.now() - started;

  if (!res.ok) {
    return { text: '', usage: { inputTokens: null, outputTokens: null }, durationMs,
             error: `gemini ${res.status}: ${(await res.text()).slice(0, 300)}`,
             retryable: isRetryableStatus(res.status) };
  }

  const data = await res.json() as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> }; finishReason?: string }>;
    usageMetadata?: { promptTokenCount?: number; candidatesTokenCount?: number };
  };

  const candidate = data.candidates?.[0];
  const text = (candidate?.content?.parts ?? []).map((p) => p.text ?? '').join('');

  return {
    text,
    usage: {
      inputTokens:  data.usageMetadata?.promptTokenCount ?? null,
      outputTokens: data.usageMetadata?.candidatesTokenCount ?? null,
    },
    durationMs,
    error: candidate?.finishReason === 'MAX_TOKENS' ? 'truncated at maxOutputTokens'
         : text.trim() ? null : `empty response (finishReason: ${candidate?.finishReason ?? 'none'})`,
    retryable: false,
  };
}

/** Never throws on a provider failure — the failure comes back as `error` so it is recorded. */
export async function callProvider(req: BenchRequest): Promise<ProviderResult> {
  const apiKey = keyFor(req.provider);
  try {
    return req.provider === 'deepseek'
      ? await callDeepSeek(req, apiKey)
      : await callGemini(req, apiKey);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'unknown error';
    return {
      text: '', usage: { inputTokens: null, outputTokens: null }, durationMs: 0,
      error: err instanceof Error && err.name === 'AbortError'
        ? `timed out after ${TIMEOUT_MS}ms`
        : `request failed: ${message}`,
      // A dropped connection or a timeout is the network, not the model.
      retryable: true,
    };
  }
}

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
  apiKey?:           string;   // overrides GEMINI_API_KEY env var (used by gateway for BYOK)
}

export class GeminiError extends Error {
  constructor(message: string, public status = 500) { super(message); }
}

export async function callGemini(req: GeminiRequest): Promise<string> {
  const apiKey = req.apiKey ?? process.env.GEMINI_API_KEY;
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

  const data = await res.json() as { candidates?: Array<{ content: { parts: Array<{ text: string }> } }> };
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

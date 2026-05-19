const BASE_URL    = 'https://generativelanguage.googleapis.com/v1beta/models';
const DEFAULT_MODEL = 'gemini-2.5-flash';
const MAX_PROMPT   = 8_000;
const MAX_SYSTEM   = 2_000;

export const ALLOWED_MODELS = new Set([
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
]);

export interface GeminiRequest {
  prompt:            string;
  systemInstruction?: string;
  model?:            string;
  json?:             boolean;
  responseSchema?:   unknown;
}

export class GeminiError extends Error {
  constructor(message: string, public status = 500) { super(message); }
}

export async function callGemini(req: GeminiRequest): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new GeminiError('GEMINI_API_KEY not configured.', 500);

  const model = req.model && ALLOWED_MODELS.has(req.model) ? req.model : DEFAULT_MODEL;

  if (req.prompt.length > MAX_PROMPT) {
    throw new GeminiError(`Prompt exceeds ${MAX_PROMPT} character limit.`, 400);
  }
  if (req.systemInstruction && req.systemInstruction.length > MAX_SYSTEM) {
    throw new GeminiError(`System instruction exceeds ${MAX_SYSTEM} character limit.`, 400);
  }

  const url  = `${BASE_URL}/${model}:generateContent?key=${apiKey}`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: req.prompt }] }],
    ...(req.systemInstruction
      ? { systemInstruction: { parts: [{ text: req.systemInstruction }] } }
      : {}),
    generationConfig: req.json
      ? { responseMimeType: 'application/json', ...(req.responseSchema ? { responseSchema: req.responseSchema } : {}) }
      : {},
  };

  const res  = await fetch(url, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(body),
  });

  if (!res.ok) {
    throw new GeminiError(`Gemini ${res.status}: ${await res.text()}`, res.status >= 500 ? 502 : 400);
  }

  const data = await res.json() as { candidates?: Array<{ content: { parts: Array<{ text: string }> } }> };
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

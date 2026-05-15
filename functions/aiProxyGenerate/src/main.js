import { Client, Databases, ID, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const GEMINI_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const DEFAULT_MODEL = 'gemini-2.0-flash';
const REQUEST_LIMIT = 500;

// Security constraints — prevent abuse and runaway token spend
const MAX_PROMPT_CHARS = 8_000;
const MAX_SYSTEM_INSTRUCTION_CHARS = 2_000;
const ALLOWED_MODELS = new Set([
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
]);

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

async function checkAndIncrementUsage(db, userId) {
  const now = new Date();
  const periodStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  const periodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1).toISOString();

  const subs = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'subscriptions',
    queries: [Query.equal('userId', userId), Query.limit(1)],
  });
  const sub = subs.documents[0];
  if (!sub || !['active', 'trialing'].includes(sub.status)) {
    const err = new Error('No active Pro subscription.');
    err.status = 403;
    throw err;
  }

  const usageRes = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'ai_usage',
    queries: [
      Query.equal('userId', userId),
      Query.greaterThanEqual('periodStart', periodStart),
      Query.limit(1),
    ],
  });
  const usage = usageRes.documents[0];
  const count = usage?.requestCount ?? 0;

  if (count >= REQUEST_LIMIT) {
    const err = new Error('Monthly AI request limit reached.');
    err.status = 429;
    throw err;
  }

  const updatedAt = now.toISOString();
  if (usage) {
    await db.updateDocument({
      databaseId: DATABASE_ID,
      collectionId: 'ai_usage',
      documentId: usage.$id,
      data: { requestCount: count + 1, updatedAt },
    });
  } else {
    await db.createDocument({
      databaseId: DATABASE_ID,
      collectionId: 'ai_usage',
      documentId: ID.unique(),
      data: { userId, periodStart, periodEnd, requestCount: 1, updatedAt },
    });
  }
}

async function callGemini({ model, prompt, systemInstruction, json, responseSchema }) {
  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) throw new Error('GEMINI_API_KEY not configured on this function.');

  const url = `${GEMINI_BASE}/${model || DEFAULT_MODEL}:generateContent?key=${geminiKey}`;
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
    generationConfig: json
      ? { responseMimeType: 'application/json', ...(responseSchema ? { responseSchema } : {}) }
      : {},
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const data = await res.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
}

export default async ({ req, res, error }) => {
  try {
    const userId = req.headers['x-appwrite-user-id'] ?? '';
    if (!userId) return res.json({ error: 'Authentication required.' }, 401);

    const { prompt, systemInstruction, model, json = false, responseSchema } = req.bodyJson ?? {};

    // Input validation — reject before hitting Gemini or counting usage
    if (!prompt || typeof prompt !== 'string') {
      return res.json({ error: 'prompt is required.' }, 400);
    }
    if (prompt.length > MAX_PROMPT_CHARS) {
      return res.json({ error: `prompt exceeds ${MAX_PROMPT_CHARS} character limit.` }, 400);
    }
    if (systemInstruction && typeof systemInstruction === 'string' && systemInstruction.length > MAX_SYSTEM_INSTRUCTION_CHARS) {
      return res.json({ error: `systemInstruction exceeds ${MAX_SYSTEM_INSTRUCTION_CHARS} character limit.` }, 400);
    }
    if (model && !ALLOWED_MODELS.has(model)) {
      return res.json({ error: `Model '${model}' is not permitted. Allowed: ${[...ALLOWED_MODELS].join(', ')}.` }, 400);
    }

    const db = adminDb(req);
    await checkAndIncrementUsage(db, userId);
    const text = await callGemini({ model, prompt, systemInstruction, json, responseSchema });
    return res.json({ text });
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'AI request failed.' }, err?.status ?? 500);
  }
};

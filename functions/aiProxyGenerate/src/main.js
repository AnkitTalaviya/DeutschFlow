/**
 * aiProxyGenerate — routes Gemini requests through the server using DeutschFlow's API key.
 * Deducts credits from the user's balance per feature call.
 *
 * Body: { prompt, systemInstruction?, model?, json?, responseSchema?, feature? }
 * feature values map to CREDIT_COSTS (see below). Defaults to 'default' (5 credits).
 */

import { Client, Databases, ID, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const GEMINI_BASE  = 'https://generativelanguage.googleapis.com/v1beta/models';
const DEFAULT_MODEL = 'gemini-2.5-flash';

const ALLOWED_MODELS = new Set([
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
  'gemini-2.5-flash',
]);

const MAX_PROMPT_CHARS = 8_000;
const MAX_SYSTEM_INSTRUCTION_CHARS = 2_000;

/** Must stay in sync with src/lib/billing/creditTypes.ts CREDIT_COSTS. */
const CREDIT_COSTS = {
  storyGeneration:      15,
  grammarExplanation:    5,
  writingFeedback:       8,
  pronunciationFeedback: 5,
  flashcardGeneration:  10,
  dictionaryLookup:      3,
  vocabularyGeneration: 10,
  default:               5,
};

function adminDb(req) {
  return new Databases(
    new Client()
      .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
      .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
      .setKey(req.headers['x-appwrite-key'] ?? ''),
  );
}

async function checkAndDeductCredits(db, userId, feature) {
  const cost = CREDIT_COSTS[feature] ?? CREDIT_COSTS.default;

  const res = await db.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: 'credits',
    queries: [Query.equal('userId', userId), Query.limit(1)],
  });

  const now = new Date().toISOString();

  if (res.documents.length === 0) {
    // No credit doc — grant FREE_STARTER_CREDITS on first use
    const FREE_STARTER = 50;
    if (FREE_STARTER < cost) {
      const err = new Error('You have no AI credits. Buy a credit pack to continue.');
      err.status = 402;
      throw err;
    }
    await db.createDocument({
      databaseId: DATABASE_ID,
      collectionId: 'credits',
      documentId: ID.unique(),
      data: {
        userId,
        balance: FREE_STARTER - cost,
        totalPurchased: 0,
        updatedAt: now,
      },
    });
    return;
  }

  const doc     = res.documents[0];
  const balance = doc.balance ?? 0;

  if (balance < cost) {
    const err = new Error(
      `Insufficient credits. This feature costs ${cost} credits but you have ${balance}. Buy more credits to continue.`,
    );
    err.status = 402;
    throw err;
  }

  await db.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: 'credits',
    documentId: doc.$id,
    data: { balance: balance - cost, updatedAt: now },
  });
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

    const {
      prompt,
      systemInstruction,
      model,
      json = false,
      responseSchema,
      feature = 'default',
    } = req.bodyJson ?? {};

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
    await checkAndDeductCredits(db, userId, feature);

    const text = await callGemini({ model, prompt, systemInstruction, json, responseSchema });
    return res.json({ text });
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ error: err?.message ?? 'AI request failed.' }, err?.status ?? 500);
  }
};

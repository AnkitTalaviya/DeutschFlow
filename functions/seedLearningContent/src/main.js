import { readdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Client, Databases } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';

const COLLECTION_CONFIG = {
  learning_levels: 'level',
  learning_chapters: 'chapterId',
  learning_activities: 'activityId',
  grammar_topics: 'topicId',
  grammar_quizzes: 'quizId',
  vocab_flashcards: 'cardId',
  story_readings: 'storyId',
  pronunciation_phrases: 'phraseId',
  listening_exercises: 'exerciseId',
  writing_prompts: 'promptId',
  phrasebook_items: 'phraseId',
  achievements: 'achievementId',
};

function createAdminDb({ endpoint, projectId, apiKey }) {
  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey);
  return new Databases(client);
}

function toAppwriteData(item) {
  return Object.fromEntries(
    Object.entries(item).map(([key, value]) => [
      key,
      Array.isArray(value) || (value && typeof value === 'object') ? JSON.stringify(value) : value,
    ]),
  );
}

async function readSeedFiles(seedDir, onlyLevel) {
  const files = (await readdir(seedDir)).filter((file) => file.endsWith('.json'));
  const batches = [];

  for (const file of files) {
    const collectionId = file.replace(/\.json$/, '');
    if (!COLLECTION_CONFIG[collectionId]) {
      continue;
    }

    const raw = await readFile(resolve(seedDir, file), 'utf8');
    const items = JSON.parse(raw);
    const filtered = onlyLevel
      ? items.filter((item) => !item.level || item.level === onlyLevel)
      : items;
    batches.push({ collectionId, items: filtered });
  }

  return batches;
}

async function upsertBatch(db, collectionId, items, log = console.log) {
  const idField = COLLECTION_CONFIG[collectionId];
  let created = 0;
  let updated = 0;
  let skipped = 0;

  for (const item of items) {
    const documentId = item[idField];
    if (!documentId) {
      skipped += 1;
      log(`Skipping ${collectionId}: missing ${idField}`);
      continue;
    }

    const data = toAppwriteData(item);
    try {
      await db.updateDocument({
        databaseId: DATABASE_ID,
        collectionId,
        documentId,
        data,
      });
      updated += 1;
    } catch (error) {
      if (error?.code !== 404) {
        throw error;
      }
      await db.createDocument({
        databaseId: DATABASE_ID,
        collectionId,
        documentId,
        data,
      });
      created += 1;
    }
  }

  return { collectionId, created, updated, skipped };
}

export async function seedLearningContent({ endpoint, projectId, apiKey, seedDir, level, log = console.log }) {
  const db = createAdminDb({ endpoint, projectId, apiKey });
  const batches = await readSeedFiles(seedDir, level);
  const summaries = [];

  for (const batch of batches) {
    summaries.push(await upsertBatch(db, batch.collectionId, batch.items, log));
  }

  return summaries;
}

async function runLocal() {
  const endpoint = process.env.APPWRITE_ENDPOINT || process.env.VITE_APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID || process.env.VITE_APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;
  const seedDir = process.env.CONTENT_SEED_DIR || resolve('content/seeds/generated');
  const levelArg = process.argv.find((arg) => arg.startsWith('--level='));
  const level = levelArg?.split('=')[1];

  if (!endpoint || !projectId || !apiKey) {
    throw new Error('APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, and APPWRITE_API_KEY are required.');
  }

  const summaries = await seedLearningContent({ endpoint, projectId, apiKey, seedDir, level });
  console.log(JSON.stringify({ ok: true, summaries }, null, 2));
}

export default async ({ req, res, log, error }) => {
  try {
    const apiKey = req.headers['x-appwrite-key'] ?? '';
    if (!apiKey) {
      return res.json({ message: 'Admin function key is required.' }, 401);
    }

    const body = req.bodyJson ?? {};
    const seedDir = body.seedDir || resolve('seeds');
    const summaries = await seedLearningContent({
      endpoint: process.env.APPWRITE_FUNCTION_API_ENDPOINT,
      projectId: process.env.APPWRITE_FUNCTION_PROJECT_ID,
      apiKey,
      seedDir,
      level: body.level,
      log,
    });
    return res.json({ ok: true, summaries });
  } catch (err) {
    error(err?.message ?? String(err));
    return res.json({ ok: false, message: err?.message ?? 'Seed failed.' }, 500);
  }
};

if (process.argv.includes('--local')) {
  runLocal().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

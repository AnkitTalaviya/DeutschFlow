/**
 * Seed grammar topics and quizzes into Appwrite.
 *
 * Seeds: grammar_topics, grammar_quizzes
 *
 * Usage (PowerShell):
 *   $env:APPWRITE_API_KEY="<key>"; npm run seed:grammar
 *
 * Usage (bash):
 *   APPWRITE_API_KEY="<key>" npm run seed:grammar
 *
 * Options:
 *   --level A1      seed only one CEFR level
 *   --dry-run       print what would be seeded without writing
 */

import { Client, Databases } from 'node-appwrite';

const ENDPOINT =
  process.env.APPWRITE_ENDPOINT ||
  process.env.VITE_APPWRITE_ENDPOINT ||
  'https://fra.cloud.appwrite.io/v1';
const PROJECT_ID =
  process.env.APPWRITE_PROJECT_ID ||
  process.env.VITE_APPWRITE_PROJECT_ID ||
  '69f271140029d54acf58';
const DATABASE_ID = 'deutschflow';
const CONTENT_VERSION = '1.0.0';

const API_KEY = process.env.APPWRITE_API_KEY;
if (!API_KEY) {
  console.error('\n❌  APPWRITE_API_KEY is missing\n');
  process.exit(1);
}

const args = process.argv.slice(2);
const levelFilter = args.includes('--level') ? args[args.indexOf('--level') + 1] : null;
const dryRun = args.includes('--dry-run');

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const db = new Databases(client);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let seeded = 0;
let skipped = 0;
let errors = 0;

// ─── ID helper ────────────────────────────────────────────────────────────────

function toDocId(id) {
  if (id.length <= 36) return id;
  let hash = 5381;
  for (let i = 0; i < id.length; i++) hash = (Math.imul(33, hash) ^ id.charCodeAt(i)) >>> 0;
  const suffix = hash.toString(36).padStart(8, '0').slice(-8);
  return id.slice(0, 27) + '_' + suffix;
}

// ─── Upsert helper ────────────────────────────────────────────────────────────

async function upsert(collectionId, documentId, data) {
  if (dryRun) {
    console.log(`  [dry-run] upsert ${collectionId}/${documentId}`);
    seeded++;
    return;
  }

  try {
    await db.getDocument({ databaseId: DATABASE_ID, collectionId, documentId });
    await db.updateDocument({ databaseId: DATABASE_ID, collectionId, documentId, data });
    skipped++;
  } catch (e) {
    if (e?.code === 404) {
      try {
        await db.createDocument({ databaseId: DATABASE_ID, collectionId, documentId, data });
        seeded++;
      } catch (createErr) {
        errors++;
        console.error(`  ✗  ${collectionId}/${documentId}: ${createErr?.message ?? createErr}`);
      }
    } else {
      errors++;
      console.error(`  ✗  ${collectionId}/${documentId}: ${e?.message ?? e}`);
    }
  }
  await sleep(120);
}

// ─── Load grammar data ────────────────────────────────────────────────────────

async function loadGrammarData() {
  const { loadGrammarTopicsForLevel } = await import('../src/data/grammarTopics.ts');

  const levels = levelFilter ? [levelFilter] : ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const result = {};

  for (const level of levels) {
    try {
      result[level] = await loadGrammarTopicsForLevel(level);
    } catch (e) {
      console.warn(`  ⚠  Could not load ${level} grammar topics: ${e?.message ?? e}`);
      result[level] = [];
    }
  }

  return result;
}

// ─── Seed helpers ─────────────────────────────────────────────────────────────

function makeTopicDoc(topic, order) {
  const lesson = JSON.stringify({
    title: topic.title,
    shortDescription: topic.summary,
    whyItMatters: topic.whyItMatters,
    explanation: topic.explanation,
    commonMistakes: topic.commonMistakes ?? [],
    examples: topic.examples ?? [],
    quickTip: topic.quickTip ?? '',
  });

  return {
    topicId: topic.id,
    level: topic.level,
    order,
    category: '',
    difficulty: 'medium',
    estimatedMinutes: 15,
    lesson,
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

function makeQuizDoc(topic) {
  return {
    quizId: toDocId(topic.id + '-quiz'),
    topicId: topic.id,
    level: topic.level,
    title: `${topic.title} Quiz`,
    passingScore: 70,
    questions: JSON.stringify(topic.quiz),
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

// ─── Main seed ────────────────────────────────────────────────────────────────

async function seedGrammar(topicsByLevel) {
  console.log('\n── Grammar Topics & Quizzes ─────────────────────────────');

  for (const [level, topics] of Object.entries(topicsByLevel)) {
    if (!topics.length) {
      console.log(`\n  Level ${level}: no topics found, skipping.`);
      continue;
    }

    console.log(`\n  Level ${level} (${topics.length} topics)`);

    for (let i = 0; i < topics.length; i++) {
      const topic = topics[i];
      const docId = toDocId(topic.id);

      await upsert('grammar_topics', docId, makeTopicDoc(topic, i + 1));
      console.log(`    ✓  [${docId}] ${topic.title}`);

      if (topic.quiz?.length > 0) {
        await upsert('grammar_quizzes', toDocId(topic.id + '-quiz'), makeQuizDoc(topic));
        console.log(`       ✓  quiz: ${topic.quiz.length} questions`);
      }
    }
  }
}

async function main() {
  console.log(`\n🌱  DeutschFlow grammar seed ${dryRun ? '[DRY RUN] ' : ''}────────────────`);
  if (levelFilter) console.log(`   Filtering to level: ${levelFilter}`);

  let topicsByLevel;
  try {
    topicsByLevel = await loadGrammarData();
  } catch (e) {
    console.error('\n❌  Failed to load grammar data. Run with tsx:');
    console.error('   npx tsx scripts/seed-grammar-content.mjs\n');
    console.error(e?.message ?? e);
    process.exit(1);
  }

  await seedGrammar(topicsByLevel);

  console.log('\n── Summary ─────────────────────────────────────────────');
  console.log(`  Seeded:  ${seeded}`);
  console.log(`  Updated: ${skipped}`);
  console.log(`  Errors:  ${errors}`);

  if (errors > 0) {
    console.error('\n⚠️  Completed with errors. Check output above.\n');
    process.exit(1);
  }

  console.log('\n✅  Grammar seed complete!\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

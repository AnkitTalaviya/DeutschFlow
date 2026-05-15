/**
 * Seed learning content into Appwrite.
 *
 * Seeds: learning_levels, learning_chapters, learning_activities, story_readings
 *
 * Usage (PowerShell):
 *   $env:APPWRITE_API_KEY="<key>"; npm run seed:content
 *
 * Usage (bash):
 *   APPWRITE_API_KEY="<key>" npm run seed:content
 *
 * Options:
 *   --level A1      seed only one level
 *   --dry-run       print what would be seeded without writing
 */

import { Client, Databases, ID, Query } from 'node-appwrite';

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

// ─── ID helpers ───────────────────────────────────────────────────────────────

function toDocId(id) {
  if (id.length <= 36) return id;
  // djb2 hash → 8-char base-36 suffix (always positive, hyphen-safe)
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
        await db.createDocument({
          databaseId: DATABASE_ID,
          collectionId,
          documentId,
          data,
        });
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
  await sleep(150);
}

// ─── Level metadata ────────────────────────────────────────────────────────────

const LEVEL_META = [
  { level: 'A1', title: 'Absolute Beginner', description: 'Core German foundations — alphabet, basic greetings, articles, present tense, and essential daily vocabulary.', order: 1, estimatedHours: 40 },
  { level: 'A2', title: 'Elementary', description: 'Expand from A1 — past tense, modal verbs, adjectives, comparison, and real-life daily communication.', order: 2, estimatedHours: 60 },
  { level: 'B1', title: 'Intermediate', description: 'Bridge to independence — narrate stories, give opinions, handle formal situations, master passive and Konjunktiv II.', order: 3, estimatedHours: 120 },
  { level: 'B2', title: 'Upper Intermediate', description: 'Complex arguments, professional fluency, academic German, and extended discourse.', order: 4, estimatedHours: 160 },
  { level: 'C1', title: 'Advanced', description: 'Academic and professional German — nuance, register, precision, and near-native comprehension.', order: 5, estimatedHours: 200 },
  { level: 'C2', title: 'Mastery', description: 'Near-native mastery — style, idiomatic expression, literature, and fully spontaneous communication.', order: 6, estimatedHours: 240 },
];

async function seedLevels() {
  console.log('\n── Learning Levels ──────────────────────────────────────');
  for (const meta of LEVEL_META) {
    if (levelFilter && meta.level !== levelFilter) continue;
    await upsert('learning_levels', meta.level, {
      ...meta,
      isPublished: true,
      contentVersion: CONTENT_VERSION,
      updatedAt: new Date().toISOString(),
    });
    console.log(`  ✓  level: ${meta.level}`);
  }
}

// ─── Chapter + activity helpers ───────────────────────────────────────────────

function makeChapterDoc(chapter) {
  // Fields that fit within Appwrite's row-size limit go inline.
  // Fields that would exceed it (grammarTopicIds, pronunciationFocus, prompts,
  // unlock/completion rules) are packed into chapterMeta as a TEXT field.
  // chapterMeta packs all array/object fields to stay within Appwrite's per-collection
  // row-size limit. Only small scalar VARCHAR fields remain inline.
  const chapterMeta = JSON.stringify({
    outcomes: chapter.outcomes ?? [],
    vocabThemes: chapter.vocabThemes ?? [],
    grammarTopicIds: chapter.grammarTopicIds ?? [],
    pronunciationFocus: chapter.pronunciationFocus ?? [],
    storyPrompt: chapter.storyPrompt ?? null,
    listeningPrompt: chapter.listeningPrompt ?? null,
    writingPrompt: chapter.writingPrompt ?? null,
    unlockRequirements: chapter.unlockRequirement ?? null,
    completionRules: chapter.completionRules ?? null,
  });

  return {
    level: chapter.level,
    chapterId: chapter.id,
    order: chapter.order,
    title: chapter.title,
    subtitle: chapter.subtitle ?? '',
    realLifeGoal: chapter.realLifeGoal ?? '',
    estimatedMinutes: chapter.estimatedMinutes ?? 0,
    difficulty: chapter.difficulty ?? 'medium',
    chapterMeta,
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

function makeActivityDoc(activity, chapterId, level, order) {
  return {
    activityId: activity.id,
    chapterId,
    level,
    order,
    type: activity.type,
    title: activity.title,
    description: activity.description ?? '',
    buttonLabel: activity.buttonLabel ?? 'Start',
    estimatedMinutes: activity.estimatedMinutes ?? 0,
    required: activity.required ?? false,
    payload: activity.payload ? JSON.stringify(activity.payload) : '',
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

function makeStoryDoc(readingId, chapterId, level, reading) {
  return {
    storyId: readingId,
    chapterId,
    level,
    title: reading.title,
    contentDe: reading.content,
    contentEn: reading.translation,
    storyMeta: '{}',
    isPublished: true,
    contentVersion: CONTENT_VERSION,
    updatedAt: new Date().toISOString(),
  };
}

// ─── Dynamic imports from the compiled TS data ────────────────────────────────
// We import the TS source directly via tsx/ts-node.
// If you don't have tsx installed, run: npm install -D tsx

async function loadLearningData() {
  // Use dynamic import with tsx transform (registered via node --import or tsx)
  const { A1_LEARNING_CHAPTERS, A1_STATIC_READINGS } = await import('../src/data/learn/a1LearningPath.ts');
  const { A2_LEARNING_CHAPTERS, A2_STATIC_READINGS } = await import('../src/data/learn/a2LearningPath.ts');
  const { B1_LEARNING_CHAPTERS, B1_STATIC_READINGS } = await import('../src/data/learn/b1LearningPath.ts');
  const { B2_LEARNING_CHAPTERS, B2_STATIC_READINGS } = await import('../src/data/learn/b2LearningPath.ts');
  const { C1_LEARNING_CHAPTERS, C1_STATIC_READINGS } = await import('../src/data/learn/c1/c1LearningPath.ts');
  const { C2_LEARNING_CHAPTERS, C2_STATIC_READINGS } = await import('../src/data/learn/c2/c2LearningPath.ts');

  return {
    chapters: { A1: A1_LEARNING_CHAPTERS, A2: A2_LEARNING_CHAPTERS, B1: B1_LEARNING_CHAPTERS, B2: B2_LEARNING_CHAPTERS, C1: C1_LEARNING_CHAPTERS, C2: C2_LEARNING_CHAPTERS },
    readings: { ...A1_STATIC_READINGS, ...A2_STATIC_READINGS, ...B1_STATIC_READINGS, ...B2_STATIC_READINGS, ...C1_STATIC_READINGS, ...C2_STATIC_READINGS },
  };
}

// ─── Main seed ────────────────────────────────────────────────────────────────

async function seedChapters(chapters, readings) {
  console.log('\n── Learning Chapters & Activities ───────────────────────');

  for (const [level, levelChapters] of Object.entries(chapters)) {
    if (levelFilter && level !== levelFilter) continue;
    console.log(`\n  Level ${level} (${levelChapters.length} chapters)`);

    for (const chapter of levelChapters) {
      const chapterDoc = makeChapterDoc(chapter);
      await upsert('learning_chapters', toDocId(chapter.id), chapterDoc);
      console.log(`    ✓  chapter ${chapter.order}: ${chapter.title}`);

      // Seed activities
      for (let i = 0; i < chapter.activities.length; i++) {
        const activity = chapter.activities[i];
        const activityDoc = makeActivityDoc(activity, chapter.id, chapter.level, i + 1);
        await upsert('learning_activities', toDocId(activity.id), activityDoc);
      }
      console.log(`       ✓  ${chapter.activities.length} activities seeded`);

      // Seed static reading if chapter references one
      const readingId = chapter.storyPrompt?.fallbackStaticReadingId;
      if (readingId && readings[readingId]) {
        const storyDoc = makeStoryDoc(readingId, chapter.id, chapter.level, readings[readingId]);
        await upsert('story_readings', toDocId(readingId), storyDoc);
        console.log(`       ✓  story: ${readingId}`);
      }
    }
  }
}

async function main() {
  console.log(`\n🌱  DeutschFlow content seed ${dryRun ? '[DRY RUN] ' : ''}─────────────────`);
  if (levelFilter) console.log(`   Filtering to level: ${levelFilter}`);

  await seedLevels();

  let chapters, readings;
  try {
    ({ chapters, readings } = await loadLearningData());
  } catch (e) {
    console.error('\n❌  Failed to load learning data. Run with tsx:');
    console.error('   npx tsx scripts/seed-learning-content.mjs\n');
    console.error(e?.message ?? e);
    process.exit(1);
  }

  await seedChapters(chapters, readings);

  console.log(`\n── Summary ──────────────────────────────────────────────`);
  console.log(`  Seeded:  ${seeded}`);
  console.log(`  Updated: ${skipped}`);
  console.log(`  Errors:  ${errors}`);

  if (errors > 0) {
    console.error('\n⚠️  Completed with errors. Check output above.\n');
    process.exit(1);
  }

  console.log('\n✅  Content seed complete!\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

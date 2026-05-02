/**
 * Appwrite database setup script.
 * Creates the database, all 11 collections, attributes, and indexes.
 *
 * Usage:
 *   $env:APPWRITE_API_KEY="your_key"; npm run setup:appwrite   (PowerShell)
 *   APPWRITE_API_KEY="your_key" npm run setup:appwrite         (bash)
 */

import { Client, Databases, DatabasesIndexType, Permission, Role } from 'node-appwrite';

const ENDPOINT =
  process.env.APPWRITE_ENDPOINT ||
  process.env.VITE_APPWRITE_ENDPOINT ||
  'https://fra.cloud.appwrite.io/v1';
const PROJECT_ID =
  process.env.APPWRITE_PROJECT_ID ||
  process.env.VITE_APPWRITE_PROJECT_ID ||
  '69f271140029d54acf58';
const DATABASE_ID = 'deutschflow';

const API_KEY = process.env.APPWRITE_API_KEY;
if (!API_KEY) {
  console.error('\n❌  APPWRITE_API_KEY is missing from .env\n');
  process.exit(1);
}

const client = new Client()
  .setEndpoint(ENDPOINT)
  .setProject(PROJECT_ID)
  .setKey(API_KEY);

const db = new Databases(client);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let hadFailure = false;

async function run(label, fn) {
  try {
    await fn();
    console.log(`  ✓  ${label}`);
  } catch (e) {
    if (e?.code === 409) {
      console.log(`  ~  ${label} (already exists)`);
    } else {
      hadFailure = true;
      console.error(`  ✗  ${label}: ${e?.message ?? e}`);
    }
  }
  await sleep(250);
}

// ─── Attribute helpers ────────────────────────────────────────────────────────

async function ensureCollection({ id, name, permissions }) {
  try {
    await db.createCollection({
      databaseId: DATABASE_ID,
      collectionId: id,
      name,
      permissions,
      documentSecurity: true,
    });
    console.log(`  ok collection: ${id}`);
  } catch (e) {
    if (e?.code === 409) {
      try {
        await db.updateCollection({
          databaseId: DATABASE_ID,
          collectionId: id,
          name,
          permissions,
          documentSecurity: true,
        });
        console.log(`  ~  collection: ${id} (permissions updated)`);
      } catch (updateError) {
        hadFailure = true;
        console.error(`  x  collection: ${id}: ${updateError?.message ?? updateError}`);
      }
    } else {
      hadFailure = true;
      console.error(`  x  collection: ${id}: ${e?.message ?? e}`);
    }
  }
  await sleep(250);
}

const str = (collectionId, key, size, required = false) =>
  run(`${collectionId}.${key}`, () =>
    db.createStringAttribute({ databaseId: DATABASE_ID, collectionId, key, size, required }),
  );

const strArr = (collectionId, key, size, required = false) =>
  run(`${collectionId}.${key}[]`, () =>
    db.createStringAttribute({ databaseId: DATABASE_ID, collectionId, key, size, required, array: true }),
  );

const int = (collectionId, key, required = false) =>
  run(`${collectionId}.${key}`, () =>
    db.createIntegerAttribute({ databaseId: DATABASE_ID, collectionId, key, required }),
  );

const float = (collectionId, key, required = false) =>
  run(`${collectionId}.${key}`, () =>
    db.createFloatAttribute({ databaseId: DATABASE_ID, collectionId, key, required }),
  );

const bool = (collectionId, key, required = false) =>
  run(`${collectionId}.${key}`, () =>
    db.createBooleanAttribute({ databaseId: DATABASE_ID, collectionId, key, required }),
  );

const idx = (collectionId, key, type, attributes, orders = []) =>
  run(`index ${collectionId}.${key}`, () =>
    db.createIndex({ databaseId: DATABASE_ID, collectionId, key, type, attributes, orders }),
  );

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {

  // ── Database ────────────────────────────────────────────────────────────────
  console.log('\n── Database ─────────────────────────────────────────────');
  await run('database: deutschflow', () =>
    db.create({ databaseId: DATABASE_ID, name: 'DeutschFlow' }),
  );

  // ── Collections ─────────────────────────────────────────────────────────────
  console.log('\n── Collections ──────────────────────────────────────────');

  const authenticatedCreate = [Permission.create(Role.users())];
  const publicRead = [Permission.read(Role.users()), Permission.create(Role.users())];

  for (const { id, name, perms } of [
    { id: 'users',                 name: 'Users',                 perms: publicRead },
    { id: 'srs_items',             name: 'SRS Items',             perms: authenticatedCreate },
    { id: 'study_sessions',        name: 'Study Sessions',        perms: authenticatedCreate },
    { id: 'grammar_progress',      name: 'Grammar Progress',      perms: authenticatedCreate },
    { id: 'grammar_quiz_attempts', name: 'Grammar Quiz Attempts', perms: authenticatedCreate },
    { id: 'phrasebook_stars',      name: 'Phrasebook Stars',      perms: authenticatedCreate },
    { id: 'notifications',         name: 'Notifications',         perms: authenticatedCreate },
    { id: 'user_following',        name: 'User Following',        perms: publicRead },
    { id: 'user_followers',        name: 'User Followers',        perms: publicRead },
    { id: 'username_claims',       name: 'Username Claims',       perms: publicRead },
    { id: 'saved_stories',         name: 'Saved Stories',         perms: authenticatedCreate },
    { id: 'daily_vocab',           name: 'Daily Vocab',           perms: authenticatedCreate },
  ]) {
    await ensureCollection({ id, name, permissions: perms });
  }

  // ── Attributes ───────────────────────────────────────────────────────────────

  console.log('\n── users ────────────────────────────────────────────────');
  await str('users', 'email',               255);
  await str('users', 'username',            20);
  await str('users', 'usernameLower',       20);
  await str('users', 'searchableName',      255);
  await bool('users', 'usernameLocked');
  await bool('users', 'onboardingCompleted');
  await str('users', 'inviteCode',          32);
  await str('users', 'inviteLink',          512);
  await str('users', 'createdAt',           64);
  await str('users', 'displayName',         255);
  await str('users', 'photoURL',            512);
  await str('users', 'level',               10);
  await int('users', 'xp');
  await int('users', 'streak');
  await int('users', 'dailyGoalMinutes');
  await str('users', 'lastActive',          64);
  await str('users', 'lastStudyDate',       32);
  await strArr('users', 'badges',           100);
  await strArr('users', 'following',        36);
  await strArr('users', 'followers',        36);
  await int('users', 'followersCount');
  await int('users', 'followingCount');
  await bool('users', 'allowFriendsToSeeVocab');
  await bool('users', 'showFollowersList');
  await bool('users', 'showFollowingList');
  await bool('users', 'showStatsPublicly');
  await bool('users', 'allowEmailSearch');
  await str('users', 'university',          255);
  await str('users', 'city',                128);
  await str('users', 'todayWords',          8192);   // JSON string: [{word,translation}]
  await str('users', 'selectedAIProvider',  64);
  await str('users', 'selectedAIModel',     128);
  await str('users', 'aiConnectionMode',    32);
  await bool('users', 'hasAIConfigured');
  await bool('users', 'hasGeminiConfigured');
  await int('users', 'numberOfKeys');
  await str('users', 'defaultProvider',     64);
  await bool('users', 'fallbackEnabled');
  await bool('users', 'skippedAISetup');
  await str('users', 'aiValidationState',   64);
  await str('users', 'aiValidationMessage', 512);
  await str('users', 'aiLastValidatedAt',   64);
  await str('users', 'updatedAt',           64);

  console.log('\n── srs_items ────────────────────────────────────────────');
  await str('srs_items', 'userId',          36,    true);
  await str('srs_items', 'word',            255,   true);
  await str('srs_items', 'normalizedWord',  255);
  await str('srs_items', 'translation',     512);
  await str('srs_items', 'article',         10);
  await str('srs_items', 'gender',          10);
  await str('srs_items', 'partOfSpeech',    64);
  await str('srs_items', 'pronunciation',   512);
  await str('srs_items', 'example',         1000);
  await str('srs_items', 'examples',        8192);  // JSON string: [{de,en}]
  await str('srs_items', 'level',           10);
  await strArr('srs_items', 'tags',         64);
  await str('srs_items', 'notes',           1000);
  await bool('srs_items', 'isStarred');
  await str('srs_items', 'source',          64);
  await str('srs_items', 'status',          32);
  await int('srs_items', 'quality');
  await int('srs_items', 'interval');
  await float('srs_items', 'easeFactor');
  await str('srs_items', 'nextReview',      64);
  await int('srs_items', 'repetitionCount');
  await int('srs_items', 'mistakeCount');
  await int('srs_items', 'correctCount');
  await str('srs_items', 'reviewHistory',   65535); // JSON string
  await str('srs_items', 'lastReviewedAt',  64);
  await str('srs_items', 'dueDate',         64);
  await int('srs_items', 'intervalDays');
  await int('srs_items', 'lapseCount');
  await float('srs_items', 'stability');
  await float('srs_items', 'difficulty');
  await bool('srs_items', 'suspended');
  await bool('srs_items', 'leech');
  await str('srs_items', 'rootKey',         255);
  await str('srs_items', 'relatedGroupId',  64);
  await str('srs_items', 'lastSeenAt',      64);
  await str('srs_items', 'staticId',        128);
  await str('srs_items', 'buriedUntil',     64);
  await str('srs_items', 'createdAt',       64);
  await str('srs_items', 'updatedAt',       64);

  console.log('\n── study_sessions ───────────────────────────────────────');
  await str('study_sessions', 'userId',       36, true);
  await str('study_sessions', 'date',         64);
  await int('study_sessions', 'totalWords');
  await int('study_sessions', 'forgotCount');
  await int('study_sessions', 'masteredCount');
  await int('study_sessions', 'xpEarned');
  await str('study_sessions', 'theme',        255);
  await str('study_sessions', 'createdAt',    64);

  console.log('\n── grammar_progress ─────────────────────────────────────');
  await str('grammar_progress', 'userId',            36,  true);
  await str('grammar_progress', 'topicId',           128, true);
  await bool('grammar_progress', 'completed');
  await bool('grammar_progress', 'difficult');
  await bool('grammar_progress', 'completedQuiz');
  await int('grammar_progress', 'lastScore');
  await int('grammar_progress', 'quizBestScore');
  await int('grammar_progress', 'quizAttemptsCount');
  await int('grammar_progress', 'lastQuizScore');
  await str('grammar_progress', 'lastQuizAt',        64);
  await str('grammar_progress', 'updatedAt',         64);
  await str('grammar_progress', 'completedAt',       64);

  console.log('\n── grammar_quiz_attempts ────────────────────────────────');
  await str('grammar_quiz_attempts', 'userId',          36,    true);
  await str('grammar_quiz_attempts', 'topicId',         128,   true);
  await str('grammar_quiz_attempts', 'level',           10);
  await int('grammar_quiz_attempts', 'score');
  await int('grammar_quiz_attempts', 'totalQuestions');
  await int('grammar_quiz_attempts', 'correctCount');
  await int('grammar_quiz_attempts', 'wrongCount');
  await int('grammar_quiz_attempts', 'skippedCount');
  await str('grammar_quiz_attempts', 'answers',         65535); // JSON string
  await str('grammar_quiz_attempts', 'startedAt',       64);
  await str('grammar_quiz_attempts', 'completedAt',     64);
  await int('grammar_quiz_attempts', 'durationSeconds');
  await str('grammar_quiz_attempts', 'rating',          64);

  console.log('\n── phrasebook_stars ─────────────────────────────────────');
  await str('phrasebook_stars', 'userId',     36,   true);
  await str('phrasebook_stars', 'starId',     255,  true);
  await str('phrasebook_stars', 'scenarioId', 128);
  await str('phrasebook_stars', 'phraseId',   128);
  await str('phrasebook_stars', 'german',     1000);
  await str('phrasebook_stars', 'english',    1000);
  await str('phrasebook_stars', 'level',      10);
  await str('phrasebook_stars', 'createdAt',  64);

  console.log('\n── notifications ────────────────────────────────────────');
  await str('notifications', 'userId',           36, true);
  await str('notifications', 'type',             64);
  await str('notifications', 'actorUid',         36);
  await str('notifications', 'actorDisplayName', 255);
  await str('notifications', 'actorPhotoURL',    512);
  await str('notifications', 'message',          512);
  await bool('notifications', 'read');
  await str('notifications', 'createdAt',        64);

  console.log('\n── user_following ───────────────────────────────────────');
  await str('user_following', 'userId',      36,  true);
  await str('user_following', 'targetId',    36,  true);
  await str('user_following', 'displayName', 255);
  await str('user_following', 'photoURL',    512);
  await str('user_following', 'level',       10);
  await str('user_following', 'followedAt',  64);

  console.log('\n── user_followers ───────────────────────────────────────');
  await str('user_followers', 'userId',      36,  true);
  await str('user_followers', 'followerId',  36,  true);
  await str('user_followers', 'displayName', 255);
  await str('user_followers', 'photoURL',    512);
  await str('user_followers', 'level',       10);
  await str('user_followers', 'followedAt',  64);

  console.log('\n── username_claims ──────────────────────────────────────');
  await str('username_claims', 'userId',     36,  true);
  await str('username_claims', 'username',   20,  true);
  await str('username_claims', 'createdAt',  64);

  console.log('\n── saved_stories ────────────────────────────────────────');
  await str('saved_stories', 'userId',      36, true);
  await str('saved_stories', 'title',       512);
  await str('saved_stories', 'content',     65535);
  await str('saved_stories', 'translation', 65535);
  await str('saved_stories', 'vocabulary',  65535); // JSON string
  await str('saved_stories', 'grammar',     65535); // JSON string
  await str('saved_stories', 'level',       10);
  await str('saved_stories', 'createdAt',   64);

  console.log('\n── daily_vocab ──────────────────────────────────────────');
  await str('daily_vocab', 'userId',      36, true);
  await str('daily_vocab', 'date',        32);
  await str('daily_vocab', 'level',       10);
  await str('daily_vocab', 'words',       65535); // JSON string
  await str('daily_vocab', 'generatedAt', 64);

  // ── Indexes ──────────────────────────────────────────────────────────────────
  console.log('\n── Indexes ──────────────────────────────────────────────');

  const Key      = DatabasesIndexType.Key;
  const Fulltext = DatabasesIndexType.Fulltext;

  await idx('users', 'idx_displayName', Fulltext, ['displayName']);
  await idx('users', 'idx_usernameLower', Key, ['usernameLower']);
  await idx('users', 'idx_searchableName', Fulltext, ['searchableName']);
  await idx('users', 'idx_email', Key, ['email']);
  await idx('users', 'idx_level_lastActive', Key, ['level', 'lastActive'], ['ASC', 'DESC']);
  await idx('users', 'idx_university_lastActive', Key, ['university', 'lastActive'], ['ASC', 'DESC']);
  await idx('users', 'idx_city_lastActive', Key, ['city', 'lastActive'], ['ASC', 'DESC']);
  await idx('users', 'idx_lastActive', Key, ['lastActive'], ['DESC']);
  await idx('users', 'idx_xp',          Key,      ['xp'], ['DESC']);

  await idx('srs_items', 'idx_userId',          Key, ['userId']);
  await idx('srs_items', 'idx_userId_word',      Key, ['userId', 'word']);
  await idx('srs_items', 'idx_userId_isStarred', Key, ['userId', 'isStarred']);
  await idx('srs_items', 'idx_nextReview',       Key, ['nextReview']);

  await idx('study_sessions', 'idx_userId',      Key, ['userId']);
  await idx('study_sessions', 'idx_userId_date', Key, ['userId', 'date'], ['ASC', 'DESC']);

  await idx('grammar_progress', 'idx_userId',         Key, ['userId']);
  await idx('grammar_progress', 'idx_userId_topicId', Key, ['userId', 'topicId']);

  await idx('grammar_quiz_attempts', 'idx_userId_topicId', Key, ['userId', 'topicId']);

  await idx('phrasebook_stars', 'idx_userId',        Key, ['userId']);
  await idx('phrasebook_stars', 'idx_userId_starId', Key, ['userId', 'starId']);

  await idx('notifications', 'idx_userId',           Key, ['userId']);
  await idx('notifications', 'idx_userId_createdAt', Key, ['userId', 'createdAt'], ['ASC', 'DESC']);

  await idx('user_following', 'idx_userId',          Key, ['userId']);
  await idx('user_following', 'idx_userId_targetId', Key, ['userId', 'targetId']);

  await idx('user_followers', 'idx_userId',             Key, ['userId']);
  await idx('user_followers', 'idx_userId_followerId',  Key, ['userId', 'followerId']);

  await idx('username_claims', 'idx_userId', Key, ['userId']);

  await idx('saved_stories', 'idx_userId',           Key, ['userId']);
  await idx('saved_stories', 'idx_userId_createdAt', Key, ['userId', 'createdAt'], ['ASC', 'DESC']);

  await idx('daily_vocab', 'idx_userId', Key, ['userId']);

  if (hadFailure) {
    console.error('\nSetup finished with errors. Fix the API key scopes above, then rerun npm run setup:appwrite.\n');
    process.exit(1);
  }

  console.log('\n✅  Setup complete!\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

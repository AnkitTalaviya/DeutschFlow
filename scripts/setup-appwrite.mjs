/**
 * Appwrite database setup script.
 * Creates the database, all collections, attributes, and indexes.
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

async function ensureCollection({ id, name, permissions, documentSecurity = true }) {
  try {
    await db.createCollection(DATABASE_ID, id, name, permissions, documentSecurity);
    console.log(`  ok collection: ${id}`);
  } catch (e) {
    if (e?.code === 409) {
      try {
        await db.updateCollection(DATABASE_ID, id, name, permissions, documentSecurity);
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

// str: VARCHAR (≤255), STRING/TEXT (256–8191), or LONGTEXT (≥8192).
// Uses the params-style API (the non-deprecated overload in node-appwrite v24).
// Large blobs stored as LONGTEXT avoid Appwrite's per-collection row-size limit.
const str = (collectionId, key, size, required = false) =>
  run(`${collectionId}.${key}`, () => {
    if (size >= 8192) return db.createLongtextAttribute({ databaseId: DATABASE_ID, collectionId, key, required });
    if (size > 255)   return db.createStringAttribute({ databaseId: DATABASE_ID, collectionId, key, size, required });
    return db.createVarcharAttribute({ databaseId: DATABASE_ID, collectionId, key, size, required });
  });

// strArr: string array attribute
const strArr = (collectionId, key, itemSize, required = false) =>
  run(`${collectionId}.${key}`, () =>
    itemSize > 255
      ? db.createStringAttribute({ databaseId: DATABASE_ID, collectionId, key, size: itemSize, required, array: true })
      : db.createVarcharAttribute({ databaseId: DATABASE_ID, collectionId, key, size: itemSize, required, array: true }),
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
    db.create(DATABASE_ID, 'DeutschFlow'),
  );

  // ── Collections ─────────────────────────────────────────────────────────────
  console.log('\n── Collections ──────────────────────────────────────────');

  const authenticatedCreate = [Permission.create(Role.users())];
  const publicRead = [Permission.read(Role.users()), Permission.create(Role.users())];
  const contentRead = [Permission.read(Role.users())];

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
    { id: 'learning_chapter_progress', name: 'Learning Chapter Progress', perms: authenticatedCreate },
  ]) {
    await ensureCollection({ id, name, permissions: perms });
  }

  for (const { id, name } of [
    { id: 'learning_levels', name: 'Learning Levels' },
    { id: 'learning_chapters', name: 'Learning Chapters' },
    { id: 'learning_activities', name: 'Learning Activities' },
    { id: 'grammar_topics', name: 'Grammar Topics' },
    { id: 'grammar_quizzes', name: 'Grammar Quizzes' },
    { id: 'vocab_flashcards', name: 'Vocab Flashcards' },
    { id: 'story_readings', name: 'Story Readings' },
    { id: 'pronunciation_phrases', name: 'Pronunciation Phrases' },
    { id: 'listening_exercises', name: 'Listening Exercises' },
    { id: 'writing_prompts', name: 'Writing Prompts' },
    { id: 'phrasebook_items', name: 'Phrasebook Items' },
    { id: 'achievements', name: 'Achievements' },
  ]) {
    await ensureCollection({ id, name, permissions: contentRead, documentSecurity: false });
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
  // todayWords is LONGTEXT — must come last so it doesn't block earlier attrs on re-runs
  await str('users', 'todayWords',          8192);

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
  await str('srs_items', 'level',           10);
  await str('srs_items', 'theme',           255);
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
  // examples and reviewHistory are LONGTEXT — must come last so they don't block earlier attrs
  await str('srs_items', 'examples',        8192);
  await str('srs_items', 'reviewHistory',   65535);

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
  await str('grammar_quiz_attempts', 'startedAt',       64);
  await str('grammar_quiz_attempts', 'completedAt',     64);
  await int('grammar_quiz_attempts', 'durationSeconds');
  await str('grammar_quiz_attempts', 'rating',          64);
  // answers is LONGTEXT — must come last so it doesn't block earlier attrs on re-runs
  await str('grammar_quiz_attempts', 'answers',         65535);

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
  await str('saved_stories', 'level',       10);
  await str('saved_stories', 'createdAt',   64);
  // title is TEXT (512), content/translation/vocabulary/grammar are LONGTEXT — kept last
  await str('saved_stories', 'title',       512);
  await str('saved_stories', 'content',     65535);
  await str('saved_stories', 'translation', 65535);
  await str('saved_stories', 'vocabulary',  65535);
  await str('saved_stories', 'grammar',     65535);

  console.log('\n── daily_vocab ──────────────────────────────────────────');
  await str('daily_vocab', 'userId',      36, true);
  await str('daily_vocab', 'date',        32);
  await str('daily_vocab', 'level',       10);
  await str('daily_vocab', 'generatedAt', 64);
  await str('daily_vocab', 'words',       65535);

  console.log('\n── learning_chapter_progress ─────────────────────────────');
  await str('learning_chapter_progress', 'userId',     36, true);
  await str('learning_chapter_progress', 'level',      10, true);
  await str('learning_chapter_progress', 'chapterId',  128, true);
  await int('learning_chapter_progress', 'quizBestScore');
  await int('learning_chapter_progress', 'flashcardsReviewed');
  await bool('learning_chapter_progress', 'storyCompleted');
  await bool('learning_chapter_progress', 'pronunciationCompleted');
  await bool('learning_chapter_progress', 'writingCompleted');
  await int('learning_chapter_progress', 'completionPercent');
  await str('learning_chapter_progress', 'status',     32);
  await str('learning_chapter_progress', 'startedAt',  64);
  await str('learning_chapter_progress', 'completedAt', 64);
  await str('learning_chapter_progress', 'lastAccessedAt', 64);
  await str('learning_chapter_progress', 'createdAt',  64);
  // completedActivityIds is LONGTEXT — last so it doesn't block any attr above on re-runs
  await str('learning_chapter_progress', 'completedActivityIds', 8192);

  console.log('\n── content collections ─────────────────────────────────────');
  await str('learning_levels', 'level',          10, true);
  await str('learning_levels', 'title',          255);
  await str('learning_levels', 'description',    2000);
  await int('learning_levels', 'order');
  await int('learning_levels', 'estimatedHours');
  await bool('learning_levels', 'isPublished');
  await str('learning_levels', 'contentVersion', 64);
  await str('learning_levels', 'updatedAt',      64);

  // Rule: all INT/BOOL/small-VARCHAR attrs first, LONGTEXT attrs last.
  // This prevents Appwrite's declared-size limit from blocking small attrs on re-runs.

  await str('learning_chapters', 'level',          10, true);
  await str('learning_chapters', 'chapterId',      128, true);
  await int('learning_chapters', 'order');
  await str('learning_chapters', 'title',          255);
  await str('learning_chapters', 'subtitle',       512);
  await str('learning_chapters', 'realLifeGoal',   1000);
  await int('learning_chapters', 'estimatedMinutes');
  await str('learning_chapters', 'difficulty',     32);
  await bool('learning_chapters', 'isPublished');
  await str('learning_chapters', 'contentVersion', 64);
  await str('learning_chapters', 'updatedAt',      64);
  // chapterMeta packs: outcomes, vocabThemes, grammarTopicIds, pronunciationFocus,
  // storyPrompt, listeningPrompt, writingPrompt, unlockRequirements, completionRules.
  await str('learning_chapters', 'chapterMeta',    65535);

  await str('learning_activities', 'activityId',       128, true);
  await str('learning_activities', 'chapterId',        128, true);
  await str('learning_activities', 'level',            10, true);
  await int('learning_activities', 'order');
  await str('learning_activities', 'type',             64);
  await str('learning_activities', 'title',            255);
  await str('learning_activities', 'description',      1000);
  await str('learning_activities', 'buttonLabel',      128);
  await int('learning_activities', 'estimatedMinutes');
  await bool('learning_activities', 'required');
  await bool('learning_activities', 'isPublished');
  await str('learning_activities', 'contentVersion',   64);
  await str('learning_activities', 'updatedAt',        64);
  await str('learning_activities', 'payload',          8192);

  await str('grammar_topics', 'topicId',          128, true);
  await str('grammar_topics', 'level',            10, true);
  await int('grammar_topics', 'order');
  await str('grammar_topics', 'category',         128);
  await str('grammar_topics', 'difficulty',       32);
  await int('grammar_topics', 'estimatedMinutes');
  await bool('grammar_topics', 'isPublished');
  await str('grammar_topics', 'contentVersion',   64);
  await str('grammar_topics', 'updatedAt',        64);
  // lesson packs: title, shortDescription, whyItMatters, explanation,
  //               commonMistakes, examples, quickTip.
  await str('grammar_topics', 'lesson',           65535);

  await str('grammar_quizzes', 'quizId',          128, true);
  await str('grammar_quizzes', 'topicId',         128, true);
  await str('grammar_quizzes', 'level',           10, true);
  await str('grammar_quizzes', 'title',           255);
  await int('grammar_quizzes', 'passingScore');
  await bool('grammar_quizzes', 'isPublished');
  await str('grammar_quizzes', 'contentVersion',  64);
  await str('grammar_quizzes', 'updatedAt',       64);
  await str('grammar_quizzes', 'questions',       65535);

  await str('vocab_flashcards', 'cardId',         128, true);
  await str('vocab_flashcards', 'level',          10, true);
  await str('vocab_flashcards', 'theme',          255);
  await str('vocab_flashcards', 'word',           255, true);
  await str('vocab_flashcards', 'translation',    512);
  await str('vocab_flashcards', 'article',        16);
  await str('vocab_flashcards', 'gender',         32);
  await str('vocab_flashcards', 'plural',         128);
  await str('vocab_flashcards', 'partOfSpeech',   64);
  await str('vocab_flashcards', 'phonetic',       512);
  await str('vocab_flashcards', 'source',         64);
  await bool('vocab_flashcards', 'isPublished');
  await str('vocab_flashcards', 'contentVersion', 64);
  await str('vocab_flashcards', 'updatedAt',      64);
  // cardMeta consolidates examples, synonyms, antonyms, tags.
  await str('vocab_flashcards', 'cardMeta',       65535);

  for (const collectionId of ['story_readings', 'pronunciation_phrases', 'listening_exercises', 'writing_prompts', 'phrasebook_items', 'achievements']) {
    await bool(collectionId, 'isPublished');
    await str(collectionId, 'contentVersion', 64);
    await str(collectionId, 'updatedAt', 64);
  }

  await str('story_readings', 'storyId',   128, true);
  await str('story_readings', 'level',     10, true);
  await str('story_readings', 'chapterId', 128);
  await str('story_readings', 'title',     255);
  await str('story_readings', 'contentDe', 65535);
  await str('story_readings', 'contentEn', 65535);
  // storyMeta consolidates vocabulary, grammarFocus, comprehensionQuestions (avoids row-size limit)
  await str('story_readings', 'storyMeta', 65535);

  await str('pronunciation_phrases', 'phraseId', 128, true);
  await str('pronunciation_phrases', 'level', 10, true);
  await str('pronunciation_phrases', 'chapterId', 128);
  await str('pronunciation_phrases', 'theme', 255);
  await str('pronunciation_phrases', 'textDe', 1000);
  await str('pronunciation_phrases', 'textEn', 1000);
  await str('pronunciation_phrases', 'phonetic', 1000);
  await str('pronunciation_phrases', 'focusSounds', 4096);

  await str('listening_exercises', 'exerciseId', 128, true);
  await str('listening_exercises', 'level', 10, true);
  await str('listening_exercises', 'chapterId', 128);
  await str('listening_exercises', 'title', 255);
  await str('listening_exercises', 'transcriptDe', 65535);
  await str('listening_exercises', 'transcriptEn', 65535);
  await str('listening_exercises', 'questions', 8192);

  await str('writing_prompts', 'promptId', 128, true);
  await str('writing_prompts', 'level', 10, true);
  await str('writing_prompts', 'chapterId', 128);
  await str('writing_prompts', 'title', 255);
  await str('writing_prompts', 'prompt', 2000);
  await int('writing_prompts', 'minWords');
  await str('writing_prompts', 'modelAnswer', 4096);
  await str('writing_prompts', 'tips', 4096);

  await str('phrasebook_items', 'phraseId', 128, true);
  await str('phrasebook_items', 'category', 128);
  await str('phrasebook_items', 'level', 10);
  await str('phrasebook_items', 'german', 1000);
  await str('phrasebook_items', 'english', 1000);
  await str('phrasebook_items', 'phonetic', 1000);
  await str('phrasebook_items', 'tags', 4096);

  await str('achievements', 'achievementId', 128, true);
  await str('achievements', 'title', 255);
  await str('achievements', 'description', 1000);
  await str('achievements', 'icon', 128);
  await str('achievements', 'condition', 4096);
  await int('achievements', 'xpReward');

  // ── Indexes ──────────────────────────────────────────────────────────────────
  console.log('\n── Indexes ──────────────────────────────────────────────');

  const Key      = DatabasesIndexType.Key;
  const Fulltext = DatabasesIndexType.Fulltext;

  await idx('users', 'idx_displayName', Fulltext, ['displayName']);
  await idx('users', 'idx_usernameLower', Key, ['usernameLower']);
  await idx('users', 'idx_searchableName', Fulltext, ['searchableName']);
  await idx('users', 'idx_email', Key, ['email']);
  await idx('users', 'idx_level_lastActive', Key, ['level', 'lastActive'], ['ASC', 'DESC']);
  await idx('users', 'idx_lastActive', Key, ['lastActive'], ['DESC']);
  await idx('users', 'idx_xp',          Key,      ['xp'], ['DESC']);

  await idx('srs_items', 'idx_userId',          Key, ['userId']);
  await idx('srs_items', 'idx_userId_word',      Key, ['userId', 'word']);
  await idx('srs_items', 'idx_userId_theme',     Key, ['userId', 'theme']);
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

  await idx('learning_chapter_progress', 'idx_userId', Key, ['userId']);
  await idx('learning_chapter_progress', 'idx_userId_level', Key, ['userId', 'level']);
  await idx('learning_chapter_progress', 'idx_userId_chapterId', Key, ['userId', 'chapterId']);

  await idx('learning_levels', 'idx_level', Key, ['level']);
  await idx('learning_levels', 'idx_order', Key, ['order']);
  await idx('learning_levels', 'idx_published_order', Key, ['isPublished', 'order'], ['ASC', 'ASC']);

  await idx('learning_chapters', 'idx_level_order', Key, ['level', 'order'], ['ASC', 'ASC']);
  await idx('learning_chapters', 'idx_chapterId', Key, ['chapterId']);
  await idx('learning_chapters', 'idx_published_level_order', Key, ['isPublished', 'level', 'order'], ['ASC', 'ASC', 'ASC']);
  await idx('learning_chapters', 'idx_published_chapterId', Key, ['isPublished', 'chapterId']);

  await idx('learning_activities', 'idx_chapter_order', Key, ['chapterId', 'order'], ['ASC', 'ASC']);
  await idx('learning_activities', 'idx_activityId', Key, ['activityId']);
  await idx('learning_activities', 'idx_published_chapter_order', Key, ['isPublished', 'chapterId', 'order'], ['ASC', 'ASC', 'ASC']);
  await idx('learning_activities', 'idx_published_chapter_type', Key, ['isPublished', 'chapterId', 'type']);

  await idx('grammar_topics', 'idx_topicId', Key, ['topicId']);
  await idx('grammar_topics', 'idx_level_order', Key, ['level', 'order'], ['ASC', 'ASC']);
  await idx('grammar_topics', 'idx_published_topicId', Key, ['isPublished', 'topicId']);
  await idx('grammar_topics', 'idx_published_level_order', Key, ['isPublished', 'level', 'order'], ['ASC', 'ASC', 'ASC']);

  await idx('grammar_quizzes', 'idx_topicId', Key, ['topicId']);
  await idx('grammar_quizzes', 'idx_quizId', Key, ['quizId']);
  await idx('grammar_quizzes', 'idx_published_topicId', Key, ['isPublished', 'topicId']);
  await idx('grammar_quizzes', 'idx_published_quizId', Key, ['isPublished', 'quizId']);

  await idx('vocab_flashcards', 'idx_level_theme', Key, ['level', 'theme']);
  await idx('vocab_flashcards', 'idx_cardId', Key, ['cardId']);
  await idx('vocab_flashcards', 'idx_word', Fulltext, ['word']);
  await idx('vocab_flashcards', 'idx_published_level_theme', Key, ['isPublished', 'level', 'theme']);
  await idx('vocab_flashcards', 'idx_published_cardId', Key, ['isPublished', 'cardId']);

  await idx('story_readings', 'idx_storyId', Key, ['storyId']);
  await idx('story_readings', 'idx_chapterId', Key, ['chapterId']);
  await idx('story_readings', 'idx_level', Key, ['level']);
  await idx('story_readings', 'idx_published_storyId', Key, ['isPublished', 'storyId']);
  await idx('story_readings', 'idx_published_chapterId', Key, ['isPublished', 'chapterId']);

  await idx('pronunciation_phrases', 'idx_chapterId', Key, ['chapterId']);
  await idx('pronunciation_phrases', 'idx_level_theme', Key, ['level', 'theme']);
  await idx('pronunciation_phrases', 'idx_published_chapterId', Key, ['isPublished', 'chapterId']);
  await idx('pronunciation_phrases', 'idx_published_level_theme', Key, ['isPublished', 'level', 'theme']);

  await idx('listening_exercises', 'idx_chapterId', Key, ['chapterId']);
  await idx('listening_exercises', 'idx_level', Key, ['level']);
  await idx('listening_exercises', 'idx_published_chapterId', Key, ['isPublished', 'chapterId']);
  await idx('listening_exercises', 'idx_published_level', Key, ['isPublished', 'level']);

  await idx('writing_prompts', 'idx_chapterId', Key, ['chapterId']);
  await idx('writing_prompts', 'idx_level', Key, ['level']);
  await idx('writing_prompts', 'idx_published_chapterId', Key, ['isPublished', 'chapterId']);
  await idx('writing_prompts', 'idx_published_level', Key, ['isPublished', 'level']);

  await idx('phrasebook_items', 'idx_category', Key, ['category']);
  await idx('phrasebook_items', 'idx_level', Key, ['level']);
  await idx('phrasebook_items', 'idx_german', Fulltext, ['german']);
  await idx('phrasebook_items', 'idx_published_category', Key, ['isPublished', 'category']);
  await idx('phrasebook_items', 'idx_published_level', Key, ['isPublished', 'level']);

  await idx('achievements', 'idx_achievementId', Key, ['achievementId']);
  await idx('achievements', 'idx_published_achievementId', Key, ['isPublished', 'achievementId']);

  if (hadFailure) {
    console.error('\nSetup finished with errors. Fix the API key scopes above, then rerun npm run setup:appwrite.\n');
    process.exit(1);
  }

  console.log('\n✅  Setup complete!\n');
}

main().catch((e) => { console.error(e); process.exit(1); });

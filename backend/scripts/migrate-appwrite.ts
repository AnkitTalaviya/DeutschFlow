/**
 * One-time migration: Appwrite → Heroku PostgreSQL
 *
 * Usage:
 *   cd backend
 *   APPWRITE_API_KEY=<key> DATABASE_URL=<url> npx tsx scripts/migrate-appwrite.ts
 *
 * Get your API key: Appwrite Console → Project → Settings → API Keys
 * Required scopes: users.read, databases.read
 */
import 'dotenv/config';
import { Client, Users, Databases, Query } from 'node-appwrite';
import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import { eq } from 'drizzle-orm';
import { v4 as uuidv4 } from 'uuid';
import * as schema from '../src/db/schema.js';

// ── Config ────────────────────────────────────────────────────────────────────

const APPWRITE_ENDPOINT   = 'https://fra.cloud.appwrite.io/v1';
const APPWRITE_PROJECT_ID = '69f271140029d54acf58';
const APPWRITE_API_KEY    = process.env.APPWRITE_API_KEY!;
const DATABASE_ID         = 'deutschflow';

if (!APPWRITE_API_KEY) {
  console.error('ERROR: APPWRITE_API_KEY env var is required');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('ERROR: DATABASE_URL env var is required');
  process.exit(1);
}

// ── Clients ───────────────────────────────────────────────────────────────────

const appwriteClient = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID)
  .setKey(APPWRITE_API_KEY);

const appwriteUsers     = new Users(appwriteClient);
const appwriteDatabases = new Databases(appwriteClient);

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
const db = drizzle(pool);

// ── Helpers ───────────────────────────────────────────────────────────────────

async function fetchAll<T extends Record<string, unknown>>(collectionId: string): Promise<T[]> {
  const results: T[] = [];
  let offset = 0;
  while (true) {
    let response;
    try {
      response = await appwriteDatabases.listDocuments(DATABASE_ID, collectionId, [
        Query.limit(100),
        Query.offset(offset),
      ]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`  ⚠ Could not fetch ${collectionId} (offset ${offset}): ${msg}`);
      break;
    }
    results.push(...(response.documents as T[]));
    if (response.documents.length < 100) break;
    offset += 100;
  }
  return results;
}

function parseJson<T>(value: unknown, fallback: T): T {
  if (typeof value === 'string') {
    try { return JSON.parse(value) as T; } catch { return fallback; }
  }
  if (value === null || value === undefined) return fallback;
  return value as T;
}

function safeDate(value: unknown): Date | null {
  if (!value) return null;
  const d = new Date(value as string);
  return isNaN(d.getTime()) ? null : d;
}

function reqDate(value: unknown): Date {
  return safeDate(value) ?? new Date();
}

function validLevel(level: unknown): 'A1'|'A2'|'B1'|'B2'|'C1'|'C2' {
  const valid = ['A1','A2','B1','B2','C1','C2'];
  return valid.includes(level as string) ? level as 'A1'|'A2'|'B1'|'B2'|'C1'|'C2' : 'A1';
}

function validSrsStatus(s: unknown) {
  const valid = ['new','learning','review','mastered','learn_again','leech','suspended'];
  return valid.includes(s as string) ? s as typeof valid[number] : 'new';
}

function validSessionType(s: unknown) {
  const valid = ['flashcard','grammar_quiz','grammar_read','story','game','pronunciation','vocab'];
  return valid.includes(s as string) ? s as typeof valid[number] : 'flashcard';
}

function validTheme(s: unknown) {
  return ['system','light','dark'].includes(s as string) ? s as 'system'|'light'|'dark' : 'system';
}

function validLang(s: unknown) {
  return ['en','de'].includes(s as string) ? s as 'en'|'de' : 'en';
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function migrate() {
  console.log('══════════════════════════════════════════════════');
  console.log('  Appwrite → PostgreSQL Migration');
  console.log('══════════════════════════════════════════════════\n');

  // ── Step 1: Fetch Appwrite auth users ───────────────────────────────────────
  console.log('① Fetching Appwrite auth users…');
  const awAuthUsers: { $id: string; email: string; name: string; emailVerification: boolean; $createdAt: string; $updatedAt: string }[] = [];
  let usersOffset = 0;
  while (true) {
    const batch = await appwriteUsers.list([Query.limit(100), Query.offset(usersOffset)]);
    awAuthUsers.push(...(batch.users as typeof awAuthUsers));
    if (batch.users.length < 100) break;
    usersOffset += 100;
  }
  console.log(`   Found ${awAuthUsers.length} Appwrite auth users\n`);

  // ── Step 2: Map Appwrite user IDs → better-auth user IDs ───────────────────
  console.log('② Mapping / creating better-auth users…');
  const userIdMap = new Map<string, string>(); // appwriteId → betterAuthId

  for (const awUser of awAuthUsers) {
    const [existing] = await db
      .select({ id: schema.user.id })
      .from(schema.user)
      .where(eq(schema.user.email, awUser.email))
      .limit(1);

    if (existing) {
      userIdMap.set(awUser.$id, existing.id);
      console.log(`   ✓ ${awUser.email} → (existing) ${existing.id}`);
    } else {
      const newId = uuidv4();
      await db.insert(schema.user).values({
        id:            newId,
        name:          awUser.name || awUser.email.split('@')[0],
        email:         awUser.email,
        emailVerified: awUser.emailVerification,
        image:         null,
        createdAt:     reqDate(awUser.$createdAt),
        updatedAt:     reqDate(awUser.$updatedAt),
      });
      userIdMap.set(awUser.$id, newId);
      console.log(`   ✚ ${awUser.email} → (created)  ${newId}`);
    }
  }

  console.log(`\n   User map ready: ${userIdMap.size} entries\n`);

  // ── Step 3: Profiles ────────────────────────────────────────────────────────
  console.log('③ Migrating profiles (users collection)…');
  const awProfiles = await fetchAll<Record<string, unknown>>('users');
  let profileCount = 0;

  for (const p of awProfiles) {
    const newId = userIdMap.get(p.$id as string);
    if (!newId) continue;
    try {
      await db.insert(schema.profile).values({
        id:            newId,
        displayName:   (p.displayName as string) || (p.name as string) || null,
        username:      (p.username as string) || null,
        photoURL:      (p.photoURL as string) || null,
        level:         validLevel(p.level),
        xp:            Number(p.xp) || 0,
        streak:        Number(p.streak) || 0,
        lastStudyDate: (p.lastStudyDate as string) || null,
        dailyXpDate:   (p.dailyXpDate as string) || null,
        dailyXpEarned: Number(p.dailyXpEarned) || 0,
        dailyGoal:     Number(p.dailyGoal) || 20,
        todayWords:    parseJson(p.todayWords, []),
        theme:         validTheme(p.theme),
        uiLang:        validLang(p.uiLang),
        createdAt:     reqDate(p.$createdAt),
        updatedAt:     reqDate(p.$updatedAt),
      }).onConflictDoNothing();
      profileCount++;
    } catch (err) {
      console.error(`   ✗ Profile ${p.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${profileCount}/${awProfiles.length} profiles\n`);

  // ── Step 4: SRS items ───────────────────────────────────────────────────────
  console.log('④ Migrating SRS cards (srs_items)…');
  const awSrs = await fetchAll<Record<string, unknown>>('srs_items');
  let srsCount = 0;

  for (const item of awSrs) {
    const newUserId = userIdMap.get(item.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.srsItem).values({
        id:              item.$id as string,
        userId:          newUserId,
        word:            (item.word as string) || '',
        normalizedWord:  (item.normalizedWord as string) || ((item.word as string) || '').toLowerCase(),
        translation:     (item.translation as string) || '',
        article:         (item.article as string) || null,
        gender:          (item.gender as string) || null,
        partOfSpeech:    (item.partOfSpeech as string) || null,
        pronunciation:   (item.pronunciation as string) || null,
        example:         (item.example as string) || null,
        examples:        parseJson(item.examples, []),
        level:           (item.level as string) || 'A1',
        theme:           (item.theme as string) || '',
        tags:            parseJson(item.tags, []),
        notes:           (item.notes as string) || '',
        isStarred:       Boolean(item.isStarred),
        source:          (item.source as string) || 'manual',
        staticId:        (item.staticId as string) || '',
        status:          validSrsStatus(item.status),
        interval:        Number(item.interval ?? item.intervalDays) || 1,
        easeFactor:      Number(item.easeFactor) || 2.5,
        nextReview:      safeDate(item.nextReview) ?? new Date(),
        repetitionCount: Number(item.repetitionCount) || 0,
        correctCount:    Number(item.correctCount) || 0,
        mistakeCount:    Number(item.mistakeCount) || 0,
        lapseCount:      Number(item.lapseCount) || 0,
        stability:       Number(item.stability) || 0,
        difficulty:      Number(item.difficulty) || 5.0,
        leech:           Boolean(item.leech),
        lastReviewedAt:  safeDate(item.lastReviewedAt),
        lastSeenAt:      safeDate(item.lastSeenAt),
        reviewHistory:   parseJson(item.reviewHistory, []),
        createdAt:       reqDate(item.$createdAt),
        updatedAt:       reqDate(item.$updatedAt),
      }).onConflictDoNothing();
      srsCount++;
    } catch (err) {
      console.error(`   ✗ SRS ${item.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${srsCount}/${awSrs.length} SRS cards\n`);

  // ── Step 5: Study sessions ──────────────────────────────────────────────────
  console.log('⑤ Migrating study sessions…');
  const awSessions = await fetchAll<Record<string, unknown>>('study_sessions');
  let sessionCount = 0;

  for (const s of awSessions) {
    const newUserId = userIdMap.get(s.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.studySession).values({
        userId:        newUserId,
        sessionType:   validSessionType(s.sessionType),
        theme:         (s.theme as string) || '',
        xpEarned:      Number(s.xpEarned) || 0,
        totalWords:    Number(s.totalWords) || 0,
        forgotCount:   Number(s.forgotCount) || 0,
        masteredCount: Number(s.masteredCount) || 0,
        date:          (s.date as string) || new Date().toISOString().slice(0, 10),
        createdAt:     reqDate(s.$createdAt),
      });
      sessionCount++;
    } catch (err) {
      console.error(`   ✗ Session ${s.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${sessionCount}/${awSessions.length} study sessions\n`);

  // ── Step 6: Grammar progress ────────────────────────────────────────────────
  console.log('⑥ Migrating grammar progress…');
  const awGrammar = await fetchAll<Record<string, unknown>>('grammar_progress');
  let grammarCount = 0;

  for (const g of awGrammar) {
    const newUserId = userIdMap.get(g.userId as string);
    if (!newUserId) continue;
    const topicId = (g.topicId as string) || (g.$id as string);
    try {
      await db.insert(schema.grammarProgress).values({
        userId:            newUserId,
        topicId,
        completed:         Boolean(g.completed),
        completionPercent: Number(g.completionPercent ?? g.lastScore) || 0,
        quizBestScore:     Number(g.quizBestScore ?? g.lastQuizScore ?? g.lastScore) || 0,
        quizAttempts:      Number(g.quizAttempts ?? g.quizAttemptsCount) || 0,
        lastAttemptAt:     safeDate(g.lastAttemptAt ?? g.lastQuizAt),
        createdAt:         reqDate(g.$createdAt),
        updatedAt:         reqDate(g.$updatedAt),
      }).onConflictDoNothing();
      grammarCount++;
    } catch (err) {
      console.error(`   ✗ Grammar progress ${g.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${grammarCount}/${awGrammar.length} grammar progress records\n`);

  // ── Step 7: Grammar quiz attempts ──────────────────────────────────────────
  console.log('⑦ Migrating grammar quiz attempts…');
  const awQuizzes = await fetchAll<Record<string, unknown>>('grammar_quiz_attempts');
  let quizCount = 0;

  for (const q of awQuizzes) {
    const newUserId = userIdMap.get(q.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.grammarQuizAttempt).values({
        userId:          newUserId,
        topicId:         (q.topicId as string) || '',
        score:           Number(q.score) || 0,
        correctCount:    Number(q.correctCount) || 0,
        totalQuestions:  Number(q.totalQuestions) || 0,
        durationSeconds: Number(q.durationSeconds) || 0,
        answers:         parseJson(q.answers, []),
        createdAt:       reqDate(q.$createdAt),
      });
      quizCount++;
    } catch (err) {
      console.error(`   ✗ Quiz attempt ${q.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${quizCount}/${awQuizzes.length} quiz attempts\n`);

  // ── Step 8: Credits ─────────────────────────────────────────────────────────
  console.log('⑧ Migrating credits…');
  const awCredits = await fetchAll<Record<string, unknown>>('credits');
  let creditsCount = 0;

  for (const c of awCredits) {
    const newUserId = userIdMap.get(c.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.credits).values({
        userId:         newUserId,
        balance:        Number(c.balance) || 0,
        totalPurchased: Number(c.totalPurchased) || 0,
        updatedAt:      reqDate(c.$updatedAt),
      }).onConflictDoNothing();
      creditsCount++;
    } catch (err) {
      console.error(`   ✗ Credits ${c.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${creditsCount}/${awCredits.length} credit records\n`);

  // ── Step 9: Daily tips ──────────────────────────────────────────────────────
  console.log('⑨ Migrating daily tips…');
  const awTips = await fetchAll<Record<string, unknown>>('daily_tips');
  let tipsCount = 0;

  for (const t of awTips) {
    const newUserId = userIdMap.get(t.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.dailyTip).values({
        userId:      newUserId,
        date:        (t.date as string) || new Date().toISOString().slice(0, 10),
        level:       validLevel(t.level),
        category:    (t.category as string) || 'general',
        title:       (t.title as string) || '',
        tip:         (t.tip as string) || '',
        examples:    parseJson(t.examples, []),
        memoryTrick: (t.memoryTrick as string) || null,
        proTip:      (t.proTip as string) || null,
        helpful:     t.helpful === null ? null : Boolean(t.helpful),
        saved:       Boolean(t.saved),
        createdAt:   reqDate(t.$createdAt),
      });
      tipsCount++;
    } catch (err) {
      console.error(`   ✗ Tip ${t.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${tipsCount}/${awTips.length} daily tips\n`);

  // ── Step 10: Notifications ──────────────────────────────────────────────────
  console.log('⑩ Migrating notifications…');
  const awNotifs = await fetchAll<Record<string, unknown>>('notifications');
  let notifCount = 0;

  const validNotifTypes = ['follow','game_challenge','game_challenge_result','game_reaction','system'];

  for (const n of awNotifs) {
    const newUserId = userIdMap.get(n.userId as string);
    if (!newUserId) continue;
    const type = validNotifTypes.includes(n.type as string) ? n.type as typeof validNotifTypes[number] : 'system';
    try {
      await db.insert(schema.notification).values({
        userId:           newUserId,
        type,
        actorId:          n.actorId ? (userIdMap.get(n.actorId as string) ?? null) : null,
        actorDisplayName: (n.actorDisplayName as string) || null,
        actorPhotoURL:    (n.actorPhotoURL as string) || null,
        message:          (n.message as string) || '',
        meta:             parseJson(n.meta, null),
        read:             Boolean(n.read),
        createdAt:        reqDate(n.$createdAt),
      });
      notifCount++;
    } catch (err) {
      console.error(`   ✗ Notification ${n.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${notifCount}/${awNotifs.length} notifications\n`);

  // ── Step 11: Following relationships ────────────────────────────────────────
  console.log('⑪ Migrating follow relationships (user_following)…');
  const awFollowing = await fetchAll<Record<string, unknown>>('user_following');
  let followCount = 0;

  for (const f of awFollowing) {
    // Appwrite user_following: followerId + followingId (or userId + targetUserId)
    const followerId  = userIdMap.get((f.followerId  ?? f.userId)  as string);
    const followingId = userIdMap.get((f.followingId ?? f.targetUserId) as string);
    if (!followerId || !followingId) continue;
    try {
      await db.insert(schema.userFollowing).values({
        followerId,
        followingId,
        createdAt: reqDate(f.$createdAt),
      }).onConflictDoNothing();
      followCount++;
    } catch (err) {
      console.error(`   ✗ Following ${f.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${followCount}/${awFollowing.length} follow relationships\n`);

  // ── Step 12: Phrasebook stars ───────────────────────────────────────────────
  console.log('⑫ Migrating phrasebook stars…');
  const awStars = await fetchAll<Record<string, unknown>>('phrasebook_stars');
  let starsCount = 0;

  for (const s of awStars) {
    const newUserId = userIdMap.get(s.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.phrasebookStar).values({
        userId:    newUserId,
        phraseId:  (s.phraseId as string) || '',
        starredAt: reqDate(s.$createdAt),
      }).onConflictDoNothing();
      starsCount++;
    } catch (err) {
      console.error(`   ✗ Star ${s.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${starsCount}/${awStars.length} phrasebook stars\n`);

  // ── Step 13: Saved stories ──────────────────────────────────────────────────
  console.log('⑬ Migrating saved stories…');
  const awStories = await fetchAll<Record<string, unknown>>('saved_stories');
  let storiesCount = 0;

  for (const s of awStories) {
    const newUserId = userIdMap.get(s.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.savedStory).values({
        userId:  newUserId,
        storyId: (s.storyId as string) || '',
        savedAt: reqDate(s.$createdAt),
      }).onConflictDoNothing();
      storiesCount++;
    } catch (err) {
      console.error(`   ✗ Story ${s.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${storiesCount}/${awStories.length} saved stories\n`);

  // ── Step 14: Learning chapter progress ─────────────────────────────────────
  console.log('⑭ Migrating chapter progress…');
  const awChapters = await fetchAll<Record<string, unknown>>('learning_chapter_progress');
  let chaptersCount = 0;

  for (const c of awChapters) {
    const newUserId = userIdMap.get(c.userId as string);
    if (!newUserId) continue;
    try {
      await db.insert(schema.chapterProgress).values({
        userId:            newUserId,
        chapterId:         (c.chapterId as string) || (c.$id as string),
        status:            (c.status as string) || 'not_started',
        completionPercent: Number(c.completionPercent) || 0,
        quizBestScore:     Number(c.quizBestScore) || 0,
        updatedAt:         reqDate(c.$updatedAt),
      }).onConflictDoNothing();
      chaptersCount++;
    } catch (err) {
      console.error(`   ✗ Chapter progress ${c.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${chaptersCount}/${awChapters.length} chapter progress records\n`);

  // ── Step 15: Game challenges ────────────────────────────────────────────────
  console.log('⑮ Migrating game challenges…');
  const awChallenges = await fetchAll<Record<string, unknown>>('game_challenges');
  let challengesCount = 0;

  for (const c of awChallenges) {
    const challengerId = userIdMap.get(c.challengerId as string);
    const challengeeId = userIdMap.get(c.challengeeId as string);
    if (!challengerId || !challengeeId) continue;
    const validStatus = ['pending','completed','expired'];
    const status = validStatus.includes(c.status as string) ? c.status as 'pending'|'completed'|'expired' : 'pending';
    try {
      await db.insert(schema.gameChallenge).values({
        challengerId,
        challengeeId,
        gameType:        (c.gameType as string) || 'word-duel',
        difficulty:      (c.difficulty as string) || 'medium',
        seed:            Number(c.seed) || 0,
        challengerScore: Number(c.challengerScore) || 0,
        challengeeScore: c.challengeeScore != null ? Number(c.challengeeScore) : null,
        status,
        createdAt:       reqDate(c.$createdAt),
        completedAt:     safeDate(c.completedAt),
      });
      challengesCount++;
    } catch (err) {
      console.error(`   ✗ Challenge ${c.$id}: ${(err as Error).message}`);
    }
  }
  console.log(`   ✓ ${challengesCount}/${awChallenges.length} game challenges\n`);

  // ── Summary ─────────────────────────────────────────────────────────────────
  console.log('══════════════════════════════════════════════════');
  console.log('  Migration complete!');
  console.log('══════════════════════════════════════════════════');
  console.log(`  Users:            ${userIdMap.size}`);
  console.log(`  Profiles:         ${profileCount}`);
  console.log(`  SRS cards:        ${srsCount}`);
  console.log(`  Study sessions:   ${sessionCount}`);
  console.log(`  Grammar progress: ${grammarCount}`);
  console.log(`  Quiz attempts:    ${quizCount}`);
  console.log(`  Credits:          ${creditsCount}`);
  console.log(`  Daily tips:       ${tipsCount}`);
  console.log(`  Notifications:    ${notifCount}`);
  console.log(`  Follow links:     ${followCount}`);
  console.log(`  Phrasebook stars: ${starsCount}`);
  console.log(`  Saved stories:    ${storiesCount}`);
  console.log(`  Chapter progress: ${chaptersCount}`);
  console.log(`  Game challenges:  ${challengesCount}`);
}

migrate()
  .catch((err) => { console.error('\nMigration failed:', err); process.exit(1); })
  .finally(() => pool.end());

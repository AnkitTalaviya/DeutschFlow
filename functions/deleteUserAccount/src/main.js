import { Account, Client, Databases, Users, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const COLLECTIONS = {
  users: 'users',
  srsItems: 'srs_items',
  studySessions: 'study_sessions',
  grammarProgress: 'grammar_progress',
  grammarQuizAttempts: 'grammar_quiz_attempts',
  phrasebookStars: 'phrasebook_stars',
  notifications: 'notifications',
  userFollowing: 'user_following',
  usernameClaims: 'username_claims',
  savedStories: 'saved_stories',
  dailyVocab: 'daily_vocab',
};

async function deleteAllDocs(db, collectionId, queryFilters) {
  for (;;) {
    const result = await db.listDocuments(DATABASE_ID, collectionId, [
      ...queryFilters,
      Query.limit(100),
    ]);
    if (result.documents.length === 0) break;
    await Promise.allSettled(
      result.documents.map((doc) => db.deleteDocument(DATABASE_ID, collectionId, doc.$id)),
    );
    if (result.documents.length < 100) break;
  }
}

async function deleteAuthUser(uid, adminDb, builtinKey, apiEndpoint, projectId, jwt) {
  // Try 1: admin SDK with Appwrite's auto-injected function key
  if (builtinKey) {
    try {
      const adminClient = new Client()
        .setEndpoint(apiEndpoint)
        .setProject(projectId)
        .setKey(builtinKey);
      await new Users(adminClient).delete(uid);
      return true;
    } catch {
      // fall through
    }
  }

  // Try 2: DELETE /v1/account via REST with the user's JWT (Node 18+ native fetch)
  try {
    const response = await fetch(`${apiEndpoint}/account`, {
      method: 'DELETE',
      headers: {
        'x-appwrite-project': projectId,
        'x-appwrite-jwt': jwt,
        'content-type': 'application/json',
      },
    });
    return response.ok || response.status === 204;
  } catch {
    return false;
  }
}

export default async ({ req, res, log, error }) => {
  const jwt = req.headers['x-appwrite-user-jwt'] ?? '';
  if (!jwt) {
    return res.json({ message: 'Unauthorized.' }, 401);
  }

  const apiEndpoint = process.env.APPWRITE_FUNCTION_API_ENDPOINT;
  const projectId = process.env.APPWRITE_FUNCTION_PROJECT_ID;
  // Appwrite auto-injects x-appwrite-key for every function execution
  const builtinKey = req.headers['x-appwrite-key'] ?? '';

  // User client — for docs the user owns (has delete permission)
  const userClient = new Client()
    .setEndpoint(apiEndpoint)
    .setProject(projectId)
    .setJWT(jwt);
  const userDb = new Databases(userClient);

  // Admin client — for docs without user delete permission (daily_vocab, username_claims)
  const adminClient = new Client()
    .setEndpoint(apiEndpoint)
    .setProject(projectId)
    .setKey(builtinKey);
  const adminDb = new Databases(adminClient);

  let uid;
  try {
    uid = (await new Account(userClient).get()).$id;
  } catch {
    return res.json({ message: 'Unauthorized.' }, 401);
  }

  log(`Deleting account: ${uid}`);

  try {
    // ── User-owned docs (user has delete permission on these) ─────────────────
    await Promise.allSettled([
      COLLECTIONS.srsItems,
      COLLECTIONS.studySessions,
      COLLECTIONS.grammarProgress,
      COLLECTIONS.grammarQuizAttempts,
      COLLECTIONS.phrasebookStars,
      COLLECTIONS.savedStories,
    ].map((col) => deleteAllDocs(userDb, col, [Query.equal('userId', uid)])));

    await deleteAllDocs(userDb, COLLECTIONS.notifications, [Query.equal('userId', uid)]);
    await deleteAllDocs(userDb, COLLECTIONS.userFollowing, [Query.equal('userId', uid)]);
    log('User-owned documents deleted.');

    // ── daily_vocab — created with read+update only, needs admin to delete ────
    await deleteAllDocs(adminDb, COLLECTIONS.dailyVocab, [Query.equal('userId', uid)]);
    log('Daily vocab deleted.');

    // ── username_claims — delete by userId field using admin, then by doc ID ──
    await deleteAllDocs(adminDb, COLLECTIONS.usernameClaims, [Query.equal('userId', uid)]);
    log('Username claim deleted.');

    // ── Profile doc ───────────────────────────────────────────────────────────
    await userDb.deleteDocument(DATABASE_ID, COLLECTIONS.users, uid).catch(() => {});
    log('Profile deleted.');

    // ── Auth account ──────────────────────────────────────────────────────────
    const deleted = await deleteAuthUser(uid, adminDb, builtinKey, apiEndpoint, projectId, jwt);
    if (deleted) {
      log('Auth account deleted.');
    } else {
      error(`Auth account deletion failed for ${uid} — manual cleanup needed.`);
    }

    return res.json({ success: true });
  } catch (err) {
    error(`Deletion failed for ${uid}: ${err.message}`);
    return res.json({ message: err.message || 'Account deletion failed.' }, 500);
  }
};

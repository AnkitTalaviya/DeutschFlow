/**
 * Usage: node scripts/cleanupUser.js <userId>
 * Requires APPWRITE_ADMIN_KEY env var (or pass as 2nd arg).
 */
import { Client, Databases, Users, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const COLLECTIONS = [
  { id: 'srs_items',              field: 'userId' },
  { id: 'study_sessions',         field: 'userId' },
  { id: 'grammar_progress',       field: 'userId' },
  { id: 'grammar_quiz_attempts',  field: 'userId' },
  { id: 'phrasebook_stars',       field: 'userId' },
  { id: 'saved_stories',          field: 'userId' },
  { id: 'daily_vocab',            field: 'userId' },
  { id: 'notifications',          field: 'userId' },
  { id: 'user_following',         field: 'userId' },
  { id: 'user_followers',         field: 'userId' },
  { id: 'username_claims',        field: 'userId' },
];

const uid = process.argv[2];
const apiKey = process.argv[3] ?? process.env.APPWRITE_ADMIN_KEY;
const endpoint = process.env.APPWRITE_ENDPOINT ?? 'https://fra.cloud.appwrite.io/v1';
const projectId = process.env.APPWRITE_PROJECT_ID ?? '69f271140029d54acf58';

if (!uid) { console.error('Usage: node scripts/cleanupUser.js <userId>'); process.exit(1); }
if (!apiKey) { console.error('Set APPWRITE_ADMIN_KEY env var or pass as 3rd argument.'); process.exit(1); }

const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey);
const db = new Databases(client);
const users = new Users(client);

async function deleteDocs(collectionId, field) {
  let deleted = 0;
  for (;;) {
    const res = await db.listDocuments(DATABASE_ID, collectionId, [Query.equal(field, uid), Query.limit(100)]);
    if (res.documents.length === 0) break;
    await Promise.allSettled(res.documents.map(d => db.deleteDocument(DATABASE_ID, collectionId, d.$id)));
    deleted += res.documents.length;
    if (res.documents.length < 100) break;
  }
  if (deleted) console.log(`  deleted ${deleted} doc(s) from ${collectionId}`);
}

(async () => {
  console.log(`Cleaning up data for user: ${uid}\n`);

  for (const { id, field } of COLLECTIONS) {
    try {
      await deleteDocs(id, field);
    } catch (e) {
      console.warn(`  skipped ${id}: ${e.message}`);
    }
  }

  // Delete profile doc
  try {
    await db.deleteDocument(DATABASE_ID, 'users', uid);
    console.log('  deleted users profile doc');
  } catch (e) {
    console.warn(`  users profile: ${e.message}`);
  }

  // Delete auth user
  try {
    await users.delete(uid);
    console.log('  deleted auth user');
  } catch (e) {
    console.warn(`  auth user: ${e.message}`);
  }

  console.log('\nDone.');
})();

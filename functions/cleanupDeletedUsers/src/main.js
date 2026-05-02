import { Client, Databases, Users, Query } from 'node-appwrite';

const DATABASE_ID = 'deutschflow';
const COLLECTIONS = {
  users: 'users',
  notifications: 'notifications',
  userFollowing: 'user_following',
  userFollowers: 'user_followers',
};

async function userExists(users, uid) {
  try {
    await users.get(uid);
    return true;
  } catch {
    return false;
  }
}

// Cache existence checks to avoid redundant API calls within one run
function buildExistenceCache(users) {
  const cache = new Map();
  return async (uid) => {
    if (cache.has(uid)) return cache.get(uid);
    const exists = await userExists(users, uid);
    cache.set(uid, exists);
    return exists;
  };
}

function getStringArray(value) {
  return Array.isArray(value) ? value.filter((e) => typeof e === 'string') : [];
}

export default async ({ req, res, log, error }) => {
  // This function should only be callable with an API key (admin/scheduled use)
  const adminClient = new Client()
    .setEndpoint(process.env.APPWRITE_FUNCTION_API_ENDPOINT)
    .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
    .setKey(process.env.APPWRITE_ADMIN_KEY);

  const databases = new Databases(adminClient);
  const users = new Users(adminClient);
  const checkExists = buildExistenceCache(users);

  let removedEdges = 0;
  let removedNotifications = 0;
  let updatedProfiles = 0;

  log('Starting ghost user cleanup…');

  try {
    // ── 1. Scan user_following for ghost targetIds ────────────────────────
    let lastId;
    for (;;) {
      const queries = [Query.limit(100)];
      if (lastId) queries.push(Query.cursorAfter(lastId));

      const followingPage = await databases.listDocuments(DATABASE_ID, COLLECTIONS.userFollowing, queries);
      if (followingPage.documents.length === 0) break;

      for (const edge of followingPage.documents) {
        const targetExists = await checkExists(edge.targetId);
        if (!targetExists) {
          log(`Ghost following edge: ${edge.userId} → ${edge.targetId}`);
          await databases.deleteDocument(DATABASE_ID, COLLECTIONS.userFollowing, edge.$id).catch(() => {});
          removedEdges++;

          // Also clean the corresponding user_followers edge
          const reverseEdges = await databases.listDocuments(DATABASE_ID, COLLECTIONS.userFollowers, [
            Query.equal('userId', edge.targetId),
            Query.equal('followerId', edge.userId),
            Query.limit(1),
          ]);
          for (const re of reverseEdges.documents) {
            await databases.deleteDocument(DATABASE_ID, COLLECTIONS.userFollowers, re.$id).catch(() => {});
            removedEdges++;
          }

          // Remove ghost from the follower's following[] array
          try {
            const followerDoc = await databases.getDocument(DATABASE_ID, COLLECTIONS.users, edge.userId);
            const nextFollowing = getStringArray(followerDoc.following).filter((id) => id !== edge.targetId);
            if (nextFollowing.length !== getStringArray(followerDoc.following).length) {
              await databases.updateDocument(DATABASE_ID, COLLECTIONS.users, edge.userId, {
                following: nextFollowing,
                followingCount: Math.max(0, nextFollowing.length),
              });
              updatedProfiles++;
            }
          } catch {
            // follower may not have a users doc either
          }
        }
      }

      lastId = followingPage.documents[followingPage.documents.length - 1]?.$id;
      if (followingPage.documents.length < 100) break;
    }

    // ── 2. Scan user_followers for ghost followerIds ──────────────────────
    lastId = undefined;
    for (;;) {
      const queries = [Query.limit(100)];
      if (lastId) queries.push(Query.cursorAfter(lastId));

      const followersPage = await databases.listDocuments(DATABASE_ID, COLLECTIONS.userFollowers, queries);
      if (followersPage.documents.length === 0) break;

      for (const edge of followersPage.documents) {
        const followerExists = await checkExists(edge.followerId);
        if (!followerExists) {
          log(`Ghost follower edge: ${edge.followerId} → ${edge.userId}`);
          await databases.deleteDocument(DATABASE_ID, COLLECTIONS.userFollowers, edge.$id).catch(() => {});
          removedEdges++;

          // Remove ghost from the target's followers[] array
          try {
            const targetDoc = await databases.getDocument(DATABASE_ID, COLLECTIONS.users, edge.userId);
            const nextFollowers = getStringArray(targetDoc.followers).filter((id) => id !== edge.followerId);
            if (nextFollowers.length !== getStringArray(targetDoc.followers).length) {
              await databases.updateDocument(DATABASE_ID, COLLECTIONS.users, edge.userId, {
                followers: nextFollowers,
                followersCount: Math.max(0, nextFollowers.length),
              });
              updatedProfiles++;
            }
          } catch {
            // target may not exist either
          }
        }
      }

      lastId = followersPage.documents[followersPage.documents.length - 1]?.$id;
      if (followersPage.documents.length < 100) break;
    }

    // ── 3. Scan notifications for ghost actorUids ─────────────────────────
    lastId = undefined;
    for (;;) {
      const queries = [Query.limit(100)];
      if (lastId) queries.push(Query.cursorAfter(lastId));

      const notifPage = await databases.listDocuments(DATABASE_ID, COLLECTIONS.notifications, queries);
      if (notifPage.documents.length === 0) break;

      for (const notif of notifPage.documents) {
        if (notif.actorUid) {
          const actorExists = await checkExists(notif.actorUid);
          if (!actorExists) {
            await databases.deleteDocument(DATABASE_ID, COLLECTIONS.notifications, notif.$id).catch(() => {});
            removedNotifications++;
          }
        }
      }

      lastId = notifPage.documents[notifPage.documents.length - 1]?.$id;
      if (notifPage.documents.length < 100) break;
    }

    const summary = {
      removedEdges,
      removedNotifications,
      updatedProfiles,
    };
    log(`Cleanup complete: ${JSON.stringify(summary)}`);
    return res.json({ success: true, ...summary });
  } catch (err) {
    error(`Cleanup failed: ${err.message}`);
    return res.json({ message: err.message || 'Cleanup failed.' }, 500);
  }
};

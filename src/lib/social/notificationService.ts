import { COLLECTIONS, DATABASE_ID, databases, ID, Permission, Query, Role } from '../appwrite';
import type { SocialNotification } from './socialTypes';
import type { SocialUserSummary } from './socialTypes';

function mapNotificationType(raw: unknown): SocialNotification['type'] {
  if (raw === 'mutual_follow') return 'mutual_follow';
  if (raw === 'game_challenge') return 'game_challenge';
  if (raw === 'game_challenge_result') return 'game_challenge_result';
  if (raw === 'game_reaction') return 'game_reaction';
  return 'follow';
}

function mapNotification(id: string, data: Record<string, unknown>): SocialNotification {
  return {
    id,
    type: mapNotificationType(data.type),
    actorUid: typeof data.actorUid === 'string' ? data.actorUid : '',
    actorDisplayName: typeof data.actorDisplayName === 'string' ? data.actorDisplayName : 'A learner',
    actorPhotoURL: typeof data.actorPhotoURL === 'string' ? data.actorPhotoURL : '',
    message: typeof data.message === 'string' ? data.message : 'You have a new notification',
    read: Boolean(data.read),
    meta: typeof data.meta === 'string' ? data.meta : undefined,
    createdAt: data.createdAt,
  };
}

export async function fetchNotifications(uid: string): Promise<SocialNotification[]> {
  const result = await databases.listDocuments({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    queries: [Query.equal('userId', uid), Query.orderDesc('createdAt'), Query.limit(40)],
  });
  return result.documents.map((d) => mapNotification(d.$id, d as unknown as Record<string, unknown>));
}

export async function createFollowNotification({
  targetUid,
  actor,
  mutual,
}: {
  targetUid: string;
  actor: Pick<SocialUserSummary, 'uid' | 'displayName' | 'photoURL'>;
  mutual?: boolean;
}) {
  await databases.createDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    documentId: ID.unique(),
    data: {
      userId: targetUid,
      type: mutual ? 'mutual_follow' : 'follow',
      actorUid: actor.uid,
      actorDisplayName: actor.displayName,
      actorPhotoURL: actor.photoURL,
      message: mutual
        ? `You and ${actor.displayName} are now friends`
        : `${actor.displayName} started following you`,
      read: false,
      createdAt: new Date().toISOString(),
    },
    permissions: [
      Permission.read(Role.users()),
      Permission.update(Role.users()),
      Permission.delete(Role.users()),
    ],
  });
}

export async function markNotificationRead(uid: string, notificationId: string) {
  await databases.updateDocument({
    databaseId: DATABASE_ID,
    collectionId: COLLECTIONS.notifications,
    documentId: notificationId,
    data: { read: true },
  });
}

export async function markAllNotificationsRead(uid: string, notifications: SocialNotification[]) {
  const unread = notifications.filter((n) => !n.read);
  if (unread.length === 0) return;

  await Promise.all(
    unread.map((n) =>
      databases.updateDocument({
        databaseId: DATABASE_ID,
        collectionId: COLLECTIONS.notifications,
        documentId: n.id,
        data: { read: true },
      }),
    ),
  );
}

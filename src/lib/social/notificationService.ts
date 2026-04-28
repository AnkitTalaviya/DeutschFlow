import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';

import { db } from '../firebase';
import type { SocialNotification } from './socialTypes';

function mapNotification(id: string, data: Record<string, unknown>): SocialNotification {
  return {
    id,
    type: data.type === 'mutual_follow' ? 'mutual_follow' : 'follow',
    actorUid: typeof data.actorUid === 'string' ? data.actorUid : '',
    actorDisplayName: typeof data.actorDisplayName === 'string' ? data.actorDisplayName : 'A learner',
    actorPhotoURL: typeof data.actorPhotoURL === 'string' ? data.actorPhotoURL : '',
    message: typeof data.message === 'string' ? data.message : 'You have a new notification',
    read: Boolean(data.read),
    createdAt: data.createdAt,
  };
}

export function subscribeNotifications(uid: string, onChange: (notifications: SocialNotification[]) => void, onError: (error: Error) => void) {
  return onSnapshot(
    query(collection(db, `users/${uid}/notifications`), orderBy('createdAt', 'desc'), limit(40)),
    (snapshot) => {
      onChange(snapshot.docs.map((entry) => mapNotification(entry.id, entry.data())));
    },
    onError,
  );
}

export function subscribeUnreadNotificationCount(uid: string, onChange: (count: number) => void, onError: (error: Error) => void) {
  return onSnapshot(
    query(collection(db, `users/${uid}/notifications`), where('read', '==', false), limit(50)),
    (snapshot) => onChange(snapshot.size),
    onError,
  );
}

export async function markNotificationRead(uid: string, notificationId: string) {
  await updateDoc(doc(db, `users/${uid}/notifications`, notificationId), {
    read: true,
  });
}

export async function markAllNotificationsRead(uid: string, notifications: SocialNotification[]) {
  const unread = notifications.filter((notification) => !notification.read);
  if (unread.length === 0) {
    return;
  }

  const batch = writeBatch(db);
  unread.forEach((notification) => {
    batch.update(doc(db, `users/${uid}/notifications`, notification.id), {
      read: true,
    });
  });
  await batch.commit();
}

import { socialApi, type Notification } from '../api/index.js';
import type { SocialNotification } from './socialTypes';

function mapNotificationType(raw: string): SocialNotification['type'] {
  if (raw === 'mutual_follow') return 'mutual_follow';
  if (raw === 'game_challenge') return 'game_challenge';
  if (raw === 'game_challenge_result') return 'game_challenge_result';
  if (raw === 'game_reaction') return 'game_reaction';
  return 'follow';
}

export function mapApiNotification(n: Notification): SocialNotification {
  return {
    id:               String(n.id),
    type:             mapNotificationType(n.type),
    actorUid:         n.actorId ?? '',
    actorDisplayName: n.actorDisplayName ?? 'A learner',
    actorPhotoURL:    n.actorPhotoURL ?? '',
    message:          n.message,
    read:             n.read,
    meta:             n.meta ? JSON.stringify(n.meta) : undefined,
    createdAt:        n.createdAt,
  };
}

export async function fetchNotifications(_uid: string): Promise<SocialNotification[]> {
  const rows = await socialApi.notifications();
  return rows.map(mapApiNotification);
}

export async function markNotificationRead(_uid: string, notificationId: string) {
  await socialApi.readOne(Number(notificationId));
}

export async function markAllNotificationsRead(_uid: string, _notifications: SocialNotification[]) {
  await socialApi.readAll();
}

import { useEffect, useRef, useState } from 'react';
import type { RealtimeSubscription } from 'appwrite';

import { useAuth } from './useAuth';
import { COLLECTIONS, DATABASE_ID, Query, realtime } from '../lib/appwrite';
import { collectionChannel } from '../lib/appwrite/ids';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../lib/social/notificationService';
import type { SocialNotification } from '../lib/social/socialTypes';

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<SocialNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState<string | null>(null);
  const subRef = useRef<RealtimeSubscription | null>(null);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    let cancelled = false;

    const setup = async () => {
      try {
        const initial = await fetchNotifications(user.uid);
        if (cancelled) return;
        setNotifications(initial);
        setUnreadCount(initial.filter((n) => !n.read).length);
        setLoading(false);
        setError(null);

        const sub = await realtime.subscribe(
          collectionChannel(COLLECTIONS.notifications),
          (response) => {
            const events = response.events;
            const raw = response.payload as Record<string, unknown>;
            const docId = raw.$id as string;

            // Only handle notifications for this user
            if (raw.userId !== user.uid) return;

            if (events.some((e) => e.includes('.create'))) {
              const rawType = raw.type as string;
              const type: SocialNotification['type'] =
                rawType === 'mutual_follow' ? 'mutual_follow' :
                rawType === 'game_challenge' ? 'game_challenge' :
                rawType === 'game_challenge_result' ? 'game_challenge_result' :
                rawType === 'game_reaction' ? 'game_reaction' :
                'follow';
              const newNotif: SocialNotification = {
                id: docId,
                type,
                actorUid: (raw.actorUid as string) ?? '',
                actorDisplayName: (raw.actorDisplayName as string) ?? 'A learner',
                actorPhotoURL: (raw.actorPhotoURL as string) ?? '',
                message: (raw.message as string) ?? '',
                read: Boolean(raw.read),
                meta: typeof raw.meta === 'string' ? raw.meta : undefined,
                createdAt: raw.createdAt,
              };
              setNotifications((prev) => [newNotif, ...prev].slice(0, 40));
              if (!newNotif.read) setUnreadCount((prev) => prev + 1);
            } else if (events.some((e) => e.includes('.update'))) {
              setNotifications((prev) =>
                prev.map((n) =>
                  n.id === docId ? { ...n, read: Boolean(raw.read) } : n,
                ),
              );
              setUnreadCount((prev) => {
                const wasUnread = notifications.find((n) => n.id === docId && !n.read);
                const isNowRead = Boolean(raw.read);
                if (wasUnread && isNowRead) return Math.max(0, prev - 1);
                return prev;
              });
            } else if (events.some((e) => e.includes('.delete'))) {
              setNotifications((prev) => {
                const removed = prev.find((n) => n.id === docId);
                if (removed && !removed.read) setUnreadCount((c) => Math.max(0, c - 1));
                return prev.filter((n) => n.id !== docId);
              });
            }
          },
          [Query.equal('userId', user.uid)],
        );

        if (cancelled) {
          void sub.unsubscribe();
        } else {
          subRef.current = sub;
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Notifications setup failed:', err);
          setError('Could not load notifications.');
          setLoading(false);
        }
      }
    };

    void setup();

    return () => {
      cancelled = true;
      void subRef.current?.unsubscribe();
      subRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const markRead = async (notificationId: string) => {
    if (!user) return;
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
    await markNotificationRead(user.uid, notificationId);
  };

  const markAllRead = async () => {
    if (!user) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    setUnreadCount(0);
    await markAllNotificationsRead(user.uid, notifications);
  };

  return { notifications, unreadCount, loading, error, markRead, markAllRead };
}

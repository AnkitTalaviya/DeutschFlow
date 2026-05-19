import { useEffect, useRef, useState } from 'react';

import { useAuth } from './useAuth';
import { socialApi } from '../lib/api/index';
import { mapApiNotification } from '../lib/social/notificationService';
import type { SocialNotification } from '../lib/social/socialTypes';

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<SocialNotification[]>([]);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState<string | null>(null);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setLoading(false);
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
      return;
    }

    setLoading(true);
    let cancelled = false;

    const load = async () => {
      try {
        const rows = await socialApi.notifications();
        if (cancelled) return;
        setNotifications(rows.map(mapApiNotification));
        setLoading(false);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        console.error('Notifications load failed:', err);
        setError('Could not load notifications.');
        setLoading(false);
      }
    };

    void load();
    pollRef.current = setInterval(() => { void load(); }, 30_000);

    return () => {
      cancelled = true;
      if (pollRef.current) { clearInterval(pollRef.current); pollRef.current = null; }
    };
  }, [user]);

  const markRead = async (notificationId: string) => {
    if (!user) return;
    setNotifications((prev) =>
      prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n)),
    );
    await socialApi.readOne(Number(notificationId)).catch(() => {});
  };

  const markAllRead = async () => {
    if (!user) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    await socialApi.readAll().catch(() => {});
  };

  return { notifications, unreadCount, loading, error, markRead, markAllRead };
}

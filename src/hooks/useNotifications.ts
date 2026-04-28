import { useEffect, useState } from 'react';

import { useAuth } from './useAuth';
import {
  markAllNotificationsRead,
  markNotificationRead,
  subscribeNotifications,
  subscribeUnreadNotificationCount,
} from '../lib/social/notificationService';
import type { SocialNotification } from '../lib/social/socialTypes';

export function useNotifications() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<SocialNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(Boolean(user));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setNotifications([]);
      setUnreadCount(0);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribeNotifications = subscribeNotifications(
      user.uid,
      (nextNotifications) => {
        setNotifications(nextNotifications);
        setLoading(false);
        setError(null);
      },
      (notificationError) => {
        console.error('Notifications listener failed:', notificationError);
        setError('Could not load notifications.');
        setLoading(false);
      },
    );
    const unsubscribeUnread = subscribeUnreadNotificationCount(
      user.uid,
      setUnreadCount,
      (notificationError) => console.error('Unread notification listener failed:', notificationError),
    );

    return () => {
      unsubscribeNotifications();
      unsubscribeUnread();
    };
  }, [user]);

  const markRead = async (notificationId: string) => {
    if (!user) {
      return;
    }

    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    );
    setUnreadCount((current) => Math.max(0, current - 1));
    await markNotificationRead(user.uid, notificationId);
  };

  const markAllRead = async () => {
    if (!user) {
      return;
    }

    setNotifications((current) => current.map((notification) => ({ ...notification, read: true })));
    setUnreadCount(0);
    await markAllNotificationsRead(user.uid, notifications);
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markRead,
    markAllRead,
  };
}

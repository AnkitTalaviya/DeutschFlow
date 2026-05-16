import { Bell, CheckCheck, X } from 'lucide-react';
import { motion } from 'motion/react';

import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useNotifications } from '../../hooks/useNotifications';
import { UserAvatar } from './UserListItem';

export function NotificationsPanel({
  onClose,
  onOpenProfile,
}: {
  onClose: () => void;
  onOpenProfile: (uid: string) => void;
}) {
  useBodyScrollLock(true);
  const { notifications, loading, error, markRead, markAllRead } = useNotifications();
  const unreadNotifications = notifications.filter((notification) => !notification.read);

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center bg-[#0E2547]/50 p-3 pt-[calc(env(safe-area-inset-top)+4rem)] backdrop-blur-sm sm:items-center sm:pt-3">
      <motion.section
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -24, opacity: 0 }}
        className="max-h-[82dvh] w-full max-w-md overflow-hidden rounded-3xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] shadow-2xl dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]"
      >
        <header className="flex items-center justify-between border-b border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C9A24E]">Notifications</p>
            <h2 className="font-serif text-lg font-semibold text-[#0E2547] dark:text-[#FAF6EC]">Social activity</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void markAllRead()}
              className="rounded-full border border-[rgba(14,37,71,0.10)] w-10 h-10 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
              aria-label="Mark all notifications as read"
            >
              <CheckCheck size={17} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[rgba(14,37,71,0.10)] w-10 h-10 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
            >
              <X size={17} />
            </button>
          </div>
        </header>

        <div className="max-h-[68dvh] space-y-2 overflow-y-auto p-3">
          {loading ? (
            <div className="space-y-2">
              {[0, 1, 2].map((index) => (
                <div key={index} className="h-20 animate-pulse rounded-2xl bg-white dark:bg-[#16315A]" />
              ))}
            </div>
          ) : error ? (
            <EmptyNotifications message={error} />
          ) : unreadNotifications.length === 0 ? (
            <EmptyNotifications message="No notifications yet." />
          ) : (
            unreadNotifications.map((notification) => (
              <button
                key={notification.id}
                type="button"
                onClick={() => {
                  void markRead(notification.id);
                  onOpenProfile(notification.actorUid);
                  onClose();
                }}
                className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left dark:bg-[#16315A]"
              >
                <UserAvatar
                  user={{
                    uid: notification.actorUid,
                    displayName: notification.actorDisplayName,
                    photoURL: notification.actorPhotoURL,
                  }}
                />
                <div className="min-w-0 flex-1">
                  <p className="wrap-anywhere text-sm font-medium text-[#0E2547] dark:text-[#FAF6EC]">{notification.message}</p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                    {notification.type === 'mutual_follow' ? 'Mutual follow' : 'New follower'}
                  </p>
                </div>
                {!notification.read && <span className="h-2.5 w-2.5 rounded-full bg-[#C9A24E]" />}
              </button>
            ))
          )}
        </div>
      </motion.section>
    </div>
  );
}

function EmptyNotifications({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[rgba(14,37,71,0.10)] bg-white p-8 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
      <Bell size={34} className="mx-auto text-[rgba(14,37,71,0.20)] dark:text-[rgba(250,246,236,0.20)]" />
      <p className="mt-3 text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{message}</p>
    </div>
  );
}

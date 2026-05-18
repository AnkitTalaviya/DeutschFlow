import { Bell, CheckCheck, Gamepad2, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { useNotifications } from '../../hooks/useNotifications';
import { UserAvatar } from './UserListItem';

export function NotificationsPanel({
  onClose,
  onOpenProfile,
  onOpenGames,
  onGameResult,
}: {
  onClose: () => void;
  onOpenProfile: (uid: string) => void;
  onOpenGames?: () => void;
  onGameResult?: (meta: string | undefined, actorDisplayName: string, actorUid: string) => void;
}) {
  useBodyScrollLock(true);
  const { t } = useTranslation();
  const { notifications, loading, error, markRead, markAllRead } = useNotifications();
  const unreadNotifications = notifications.filter((notification) => !notification.read);

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center bg-slate-950/45 p-3 pt-[calc(env(safe-area-inset-top)+4rem)] backdrop-blur-sm sm:items-center sm:pt-3">
      <motion.section
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -24, opacity: 0 }}
        className="max-h-[82dvh] w-full max-w-md overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-50 shadow-2xl dark:border-slate-800 dark:bg-slate-950"
      >
        <header className="flex items-center justify-between border-b border-slate-100 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-indigo-500">{t('social.notifications')}</p>
            <h2 className="text-lg font-black text-slate-900 dark:text-white">{t('social.socialActivity')}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void markAllRead()}
              className="rounded-2xl bg-slate-100 p-2.5 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
              aria-label={t('social.markAllRead')}
            >
              <CheckCheck size={17} />
            </button>
            <button type="button" onClick={onClose} className="rounded-2xl bg-slate-100 p-2.5 text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              <X size={17} />
            </button>
          </div>
        </header>

        <div className="max-h-[68dvh] space-y-2 overflow-y-auto p-3">
          {loading ? (
            <div className="space-y-2">
              {[0, 1, 2].map((index) => (
                <div key={index} className="h-20 animate-pulse rounded-2xl bg-white dark:bg-slate-900" />
              ))}
            </div>
          ) : error ? (
            <EmptyNotifications message={error} />
          ) : unreadNotifications.length === 0 ? (
            <EmptyNotifications message={t('social.noNotificationsYet')} />
          ) : (
            unreadNotifications.map((notification) => {
              const isGameNotif = notification.type === 'game_challenge' || notification.type === 'game_challenge_result';
              const isGameReaction = notification.type === 'game_reaction';
              return (
                <button
                  key={notification.id}
                  type="button"
                  onClick={() => {
                    void markRead(notification.id);
                    if (notification.type === 'game_challenge_result' && onGameResult) {
                      onGameResult(notification.meta, notification.actorDisplayName, notification.actorUid);
                    } else if (isGameNotif) {
                      onOpenGames?.();
                    } else {
                      onOpenProfile(notification.actorUid);
                    }
                    onClose();
                  }}
                  title={isGameReaction ? notification.message : undefined}
                  className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm dark:bg-slate-900"
                >
                  {isGameNotif ? (
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#0E2547]">
                      <Gamepad2 size={18} className="text-white" />
                    </div>
                  ) : (
                    <UserAvatar
                      user={{
                        uid: notification.actorUid,
                        displayName: notification.actorDisplayName,
                        photoURL: notification.actorPhotoURL,
                      }}
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="wrap-anywhere text-sm font-bold text-slate-800 dark:text-slate-100">{notification.message}</p>
                    <p className="mt-1 text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {notification.type === 'mutual_follow'
                        ? t('social.mutualFollow')
                        : isGameReaction
                        ? 'Game Reaction'
                        : isGameNotif
                        ? t('nav.games')
                        : t('social.newFollower')}
                    </p>
                  </div>
                  {!notification.read && <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />}
                </button>
              );
            })
          )}
        </div>
      </motion.section>
    </div>
  );
}

function EmptyNotifications({ message }: { message: string }) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
      <Bell size={34} className="mx-auto text-slate-300 dark:text-slate-700" />
      <p className="mt-3 text-sm font-bold text-slate-500 dark:text-slate-400">{message}</p>
    </div>
  );
}

import { useState } from 'react';
import { Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence } from 'motion/react';

import { useNotifications } from '../../hooks/useNotifications';
import { NotificationsPanel } from './NotificationsPanel';

export function NotificationBell({
  onOpenProfile,
  onOpenGames,
  onGameResult,
}: {
  onOpenProfile: (uid: string) => void;
  onOpenGames?: () => void;
  onGameResult?: (meta: string | undefined, actorDisplayName: string, actorUid: string) => void;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { unreadCount } = useNotifications();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-[75] flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/95 text-slate-700 shadow-lg shadow-slate-900/10 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200"
        aria-label={t('social.notifications')}
      >
        <Bell size={19} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-black text-white ring-2 ring-white dark:ring-slate-900">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <NotificationsPanel
            onClose={() => setOpen(false)}
            onOpenProfile={onOpenProfile}
            onOpenGames={onOpenGames}
            onGameResult={onGameResult}
          />
        )}
      </AnimatePresence>
    </>
  );
}

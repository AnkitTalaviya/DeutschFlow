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
      {/* In-flow, not fixed: this now lives in the app's top bar, which owns
          its placement. A fixed button would render zero-width in that flex
          row and float over the bar instead of sitting in it. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl text-df-tx2 transition-colors hover:bg-df-s2 hover:text-df-tx"
        aria-label={t('social.notifications')}
      >
        <Bell size={19} />
        {unreadCount > 0 && (
          <span className="absolute right-0.5 top-0.5 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-df-rose px-1 text-[10px] font-bold leading-none text-white ring-2 ring-df-bg">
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

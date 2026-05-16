import { useState } from 'react';
import { Bell } from 'lucide-react';
import { AnimatePresence } from 'motion/react';

import { useNotifications } from '../../hooks/useNotifications';
import { NotificationsPanel } from './NotificationsPanel';

export function NotificationBell({ onOpenProfile }: { onOpenProfile: (uid: string) => void }) {
  const [open, setOpen] = useState(false);
  const { unreadCount } = useNotifications();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed right-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-[75] flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] bg-white/95 text-[rgba(14,37,71,0.70)] shadow-lg backdrop-blur dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]/95 dark:text-[rgba(250,246,236,0.70)]"
        aria-label="Open notifications"
      >
        <Bell size={19} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#C9A24E] px-1 text-[10px] font-bold text-[#0E2547] ring-2 ring-white dark:ring-[#16315A]">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <NotificationsPanel
            onClose={() => setOpen(false)}
            onOpenProfile={onOpenProfile}
          />
        )}
      </AnimatePresence>
    </>
  );
}

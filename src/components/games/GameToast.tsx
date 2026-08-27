import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, Gamepad2, Swords, Trophy } from 'lucide-react';

import type { GameToastData } from '../../hooks/useGameToast';
import { layer } from '../../lib/theme/layers';
import { cn } from '../../lib/utils';

// The result modal no longer opens itself, so this toast is the only way to
// reach a challenge result. Five seconds was fine for a notice; it is not
// enough for the sole entry point to something the learner wants to see.
const AUTO_DISMISS_MS = 9_000;

interface GameToastProps {
  toast: GameToastData | null;
  onDismiss: () => void;
  onTap?: (toast: GameToastData) => void;
}

export function GameToast({ toast, onDismiss, onTap }: GameToastProps) {
  const { t } = useTranslation();
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => clearTimeout(t);
  }, [toast, onDismiss]);

  const isResult = toast?.type === 'game_challenge_result';
  const isWin = isResult && toast.won === true && !toast.tied;
  const isTie = isResult && toast.tied === true;

  const Icon = isWin ? Trophy : isResult ? Swords : Gamepad2;

  const bg = isWin
    ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
    : isTie
    ? 'bg-gradient-to-r from-slate-600 to-slate-500'
    : isResult
    ? 'bg-gradient-to-r from-[#0E2547] to-[#1a3a6b]'
    : 'bg-gradient-to-r from-indigo-600 to-indigo-500';

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      // A toast, so it belongs on the toast layer rather than at sheet height
      // where it drew over open sheets.
      style={{ zIndex: layer.toast }}
      className="pointer-events-none fixed inset-x-0 top-20 flex justify-center px-4 lg:left-60 xl:left-64"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.button
            key={toast.id}
            type="button"
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            onClick={() => {
              if (isResult && onTap) {
                onTap(toast);
              }
              onDismiss();
            }}
            className={cn(
              'pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl',
              bg,
            )}
          >
            <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-white/20">
              <Icon size={18} className="text-white" />
            </div>
            <p className="flex-1 text-left text-sm font-bold leading-snug text-white">
              {toast.message}
            </p>
            {/* The result modal no longer opens itself, so this toast is the
                only route to it — it has to look like a way in. */}
            {isResult && (
              <span className="flex flex-shrink-0 items-center gap-1 rounded-lg bg-white/20 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-white">
                {t('games.viewResult')}
                <ChevronRight size={11} />
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

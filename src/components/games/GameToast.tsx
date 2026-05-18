import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Gamepad2, Swords, Trophy } from 'lucide-react';

import type { GameToastData } from '../../hooks/useGameToast';
import { cn } from '../../lib/utils';

const AUTO_DISMISS_MS = 5_000;

interface GameToastProps {
  toast: GameToastData | null;
  onDismiss: () => void;
  onTap?: (toast: GameToastData) => void;
}

export function GameToast({ toast, onDismiss, onTap }: GameToastProps) {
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
      className="pointer-events-none fixed inset-x-0 top-[calc(env(safe-area-inset-top)+4.5rem)] z-[80] flex justify-center px-4"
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
            <p className="text-left text-sm font-bold leading-snug text-white">
              {toast.message}
            </p>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

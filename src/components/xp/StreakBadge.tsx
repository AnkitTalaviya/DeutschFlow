// Top-left streak celebration badge.
// Appears when the user's streak increases (e.g. first activity of the day).

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';

interface StreakBadgeProps {
  streak: number;
}

export function StreakBadge({ streak }: StreakBadgeProps) {
  const { t } = useTranslation();
  const prevStreakRef  = useRef<number | null>(null);
  const [celebrated, setCelebrated] = useState<number | null>(null);

  useEffect(() => {
    const prev = prevStreakRef.current;

    // Skip the very first render (initial profile load)
    if (prev === null) {
      prevStreakRef.current = streak;
      return;
    }

    // Only celebrate a genuine increase
    if (streak > prev) {
      setCelebrated(streak);
      const timer = setTimeout(() => setCelebrated(null), 3_800);
      prevStreakRef.current = streak;
      return () => clearTimeout(timer);
    }

    prevStreakRef.current = streak;
  }, [streak]);

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed left-4 top-[calc(env(safe-area-inset-top)+0.75rem)] z-[70]"
    >
      <AnimatePresence>
        {celebrated !== null && (
          <motion.div
            key={celebrated}
            initial={{ opacity: 0, x: -28, scale: 0.8 }}
            animate={{ opacity: 1, x: 0,   scale: 1   }}
            exit={{    opacity: 0, x: -20,  scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            className="flex items-center gap-2 rounded-2xl bg-orange-500 px-3.5 py-2 shadow-xl shadow-orange-500/30"
          >
            <span className="text-xl leading-none" role="img" aria-label="fire">
              🔥
            </span>
            <div className="leading-tight">
              <p className="text-[11px] font-black uppercase tracking-widest text-orange-100">
                {t('streak.achieved')}
              </p>
              <p className="text-lg font-black leading-none text-white">
                {t('common.days', { count: celebrated ?? 0 })}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Floating XP notification — shows "+12 XP • Focused Learning" for 2.2 s.
// Multiple awards are queued and shown one at a time.

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'motion/react';
import { layer } from '../../lib/theme/layers';
import { Zap } from 'lucide-react';
import type { XpAward } from '../../lib/progress/learningSession';

interface QueuedToast {
  award: XpAward;
  id:    number;
}

let _seq = 0;

interface XpToastProps {
  /** The most recent XpAward. Toast fires whenever this reference changes. */
  award: XpAward | null;
}

export function XpToast({ award }: XpToastProps) {
  const { t } = useTranslation();
  const [queue, setQueue]     = useState<QueuedToast[]>([]);
  const lastSeenRef           = useRef<XpAward | null>(null);

  // Enqueue a new toast when `award` reference changes
  useEffect(() => {
    if (!award || award === lastSeenRef.current) return;
    lastSeenRef.current = award;
    setQueue((prev) => [...prev, { award, id: ++_seq }]);
  }, [award]);

  // Auto-dismiss the front of the queue after 2.2 s
  useEffect(() => {
    if (queue.length === 0) return;
    const timer = setTimeout(
      () => setQueue((prev) => prev.slice(1)),
      2_200,
    );
    return () => clearTimeout(timer);
  }, [queue]);

  const current = queue[0] ?? null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      // Bottom-centre, above the tab bar. This used to sit at top-20, the
      // exact coordinates GameToast also claims, so an XP award and a challenge
      // result landing together drew on top of each other. XP is ambient
      // feedback; the top slot belongs to the thing that needs a decision.
      style={{ zIndex: layer.toast }}
      className="pointer-events-none fixed left-1/2 -translate-x-1/2 bottom-[calc(4.5rem+env(safe-area-inset-bottom)+0.75rem)] lg:bottom-8 lg:left-[calc(50%+7.5rem)] xl:left-[calc(50%+8rem)]"
    >
      <AnimatePresence mode="wait">
        {current && (
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14, scale: 0.86 }}
            animate={{ opacity: 1, y: 0,  scale: 1    }}
            exit={{    opacity: 0, y: 10, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className="flex items-center gap-2 rounded-full bg-df-s1/90 px-4 py-2.5 shadow-2xl shadow-black/25 backdrop-blur-md dark:bg-white/10 dark:shadow-black/50"
          >
            <Zap
              size={15}
              className="shrink-0 fill-amber-400 text-df-amber"
            />
            <span className="text-sm font-bold leading-none text-white">
              {t('xp.plusXp', { xp: current.award.finalXp })}
            </span>
            <span className="text-sm leading-none text-white/55">
              • {t(`xp.events.${current.award.eventType}`, { defaultValue: current.award.label })}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import {
  BookOpen, CalendarPlus, Check, ChevronRight, Clock, Layers, RotateCcw, Sparkles,
} from 'lucide-react';

import { useDailyFocus } from '../../hooks/useDailyFocus';
import { CEFRBadge } from '../ui/Badge';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';

/**
 * One topic a day, and three honest ways to be done with it.
 *
 * The app holds hundreds of grammar topics and dozens of decks, which is a
 * paralysing amount of choice for a daily habit. This names one thing.
 *
 * The three dispositions exist because "done" is not one thing. Saying you know
 * something and saying you do not want it right now have opposite consequences,
 * and an app that offers only "skip" learns nothing from either. "Fertig" is
 * also the only irreversible action here, so it keeps an undo for as long as
 * the card is on screen.
 */
export function DailyFocusCard({ setView }: { setView: (view: AppView) => void }) {
  const { t } = useTranslation();
  const {
    focus, settled, canUndo, remaining, loading,
    markFinished, markLater, markTomorrow, undoLast, openFocus,
  } = useDailyFocus();

  if (loading) {
    return (
      <section className="rounded-[2rem] border border-df-line bg-df-s1 p-5 shadow-sm">
        <div className="h-3 w-28 animate-pulse rounded-full bg-df-s3" />
        <div className="mt-4 h-6 w-2/3 animate-pulse rounded-full bg-df-s3" />
        <div className="mt-3 h-10 w-full animate-pulse rounded-2xl bg-df-s2" />
      </section>
    );
  }

  // Nothing left at this level is an achievement, not an error state.
  if (!focus) {
    return (
      <section className="rounded-[2rem] border border-df-line bg-df-s1 p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-df-mint/10 p-3 text-df-mint">
            <Check size={18} />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
              {t('dailyFocus.eyebrow')}
            </p>
            <h2 className="mt-1 text-lg font-black tracking-tight text-df-tx">
              {t('dailyFocus.allDone')}
            </h2>
          </div>
        </div>
        <p className="mt-3 text-sm text-df-tx3">{t('dailyFocus.allDoneHint')}</p>
      </section>
    );
  }

  const open = () => {
    const view = openFocus();
    if (view) setView(view);
  };

  const isGrammar = focus.kind === 'grammar';

  return (
    <section className="rounded-[2rem] border border-df-line bg-df-s1 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={cn(
              'rounded-2xl p-3',
              isGrammar ? 'bg-df-indigo/10 text-df-indigo' : 'bg-df-coral/10 text-df-coral',
            )}
          >
            {isGrammar ? <BookOpen size={18} /> : <Layers size={18} />}
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
              {t('dailyFocus.eyebrow')}
            </p>
            <p className="mt-0.5 text-xs font-bold text-df-tx3">
              {isGrammar ? t('dailyFocus.kindGrammar') : t('dailyFocus.kindDeck')}
            </p>
          </div>
        </div>
        <CEFRBadge level={focus.level} />
      </div>

      <motion.div
        key={focus.key}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4"
      >
        <h2 className="font-display text-2xl leading-tight tracking-tight text-df-tx">
          {focus.title}
        </h2>
        {focus.detail && (
          <p className="mt-1 text-sm text-df-tx3">
            {isGrammar ? focus.detail : t('dailyFocus.cardCount', { count: Number(focus.detail) })}
          </p>
        )}
      </motion.div>

      {settled ? (
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-2xl bg-df-mint/10 px-4 py-2.5 text-sm font-bold text-df-mint">
            <Check size={16} /> {t('dailyFocus.settled')}
          </span>
          {canUndo && (
            <button
              onClick={undoLast}
              className="inline-flex items-center gap-1.5 rounded-2xl px-3 py-2 text-sm font-bold text-df-tx3 transition-colors hover:bg-df-s2 hover:text-df-tx"
            >
              <RotateCcw size={14} /> {t('dailyFocus.undo')}
            </button>
          )}
        </div>
      ) : (
        <>
          <button
            onClick={open}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-df-coral px-4 py-3.5 text-sm font-black text-white transition-transform active:scale-[0.98]"
          >
            {t('dailyFocus.start')} <ChevronRight size={16} />
          </button>

          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <FocusAction icon={<Check size={15} />} label={t('dailyFocus.finished')} onClick={markFinished} />
            <FocusAction icon={<Clock size={15} />} label={t('dailyFocus.later')} onClick={markLater} />
            <FocusAction icon={<CalendarPlus size={15} />} label={t('dailyFocus.tomorrow')} onClick={markTomorrow} />
          </div>
        </>
      )}

      <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-df-tx4">
        <Sparkles size={12} />
        {t('dailyFocus.remaining', { count: remaining })}
      </p>
    </section>
  );
}

function FocusAction({
  icon, label, onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-df-line bg-df-s2 px-2 py-2.5 text-df-tx3 transition-colors hover:border-df-coral hover:text-df-tx active:scale-[0.97]"
    >
      {icon}
      <span className="text-[11px] font-bold leading-tight">{label}</span>
    </button>
  );
}

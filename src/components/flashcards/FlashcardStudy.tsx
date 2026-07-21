import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Palette } from 'lucide-react';
import { motion } from 'motion/react';

import { cn } from '../../lib/utils';
import type { SRSItem, SRSRating } from '../../types';
import { FlashcardCard } from './FlashcardCard';
import { LeechWarningCard } from './LeechWarningCard';
import { SRSDifficultyButtons } from './SRSDifficultyButtons';

const COLOR_MODE_KEY = 'df:flashcard-color-mode';

function readColorMode(): boolean {
  if (typeof window === 'undefined') return false;
  return window.localStorage.getItem(COLOR_MODE_KEY) === 'coloured';
}

interface FlashcardStudyProps {
  title: string;
  item: SRSItem;
  queueLength: number;
  currentIndex: number;
  progress: number;
  flipped: boolean;
  pending: boolean;
  error?: string | null;
  editable?: boolean;
  speechError?: string | null;
  speechTip?: string;
  onBack: () => void;
  onFlip: () => void;
  onRate: (rating: SRSRating) => void;
  onKnown: () => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onSpeakWord: () => void;
  onSpeakExample: (text: string) => void;
  onSuspendCard?: (item: SRSItem) => void;
}

export function FlashcardStudy({
  title,
  item,
  queueLength,
  currentIndex,
  progress,
  flipped,
  pending,
  error,
  editable,
  speechError,
  speechTip,
  onBack,
  onFlip,
  onRate,
  onKnown,
  onToggleStar,
  onEdit,
  onSpeakWord,
  onSpeakExample,
  onSuspendCard,
}: FlashcardStudyProps) {
  const { t } = useTranslation();
  const [leechDismissed, setLeechDismissed] = useState(false);
  const [colored, setColored] = useState(readColorMode);
  const showLeechWarning = item.leech && !leechDismissed && flipped;

  const toggleColored = useCallback(() => {
    setColored((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(COLOR_MODE_KEY, next ? 'coloured' : 'simple');
      }
      return next;
    });
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col gap-3 p-3 sm:gap-4 sm:p-4">
      {/* ── Header ── */}
      <header className="shrink-0 rounded-[1.5rem] border border-df-line bg-white/95 px-4 py-3 shadow-sm backdrop-blur bg-df-s1/95">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-df-s2 text-df-tx3 transition-colors hover:bg-df-s3 active:scale-90"
            aria-label="Leave flashcard study session"
          >
            <ArrowLeft size={17} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-black uppercase tracking-[0.28em] text-df-tx4">
              {t('srs.studySession')}
            </p>
            <h2 className="truncate text-base font-black tracking-tight text-df-tx">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={toggleColored}
            aria-pressed={colored}
            title={colored ? t('srs.colourThemeOn', { defaultValue: 'Coloured by gender — tap for simple' }) : t('srs.colourThemeOff', { defaultValue: 'Simple cards — tap to colour by gender' })}
            aria-label={colored ? 'Switch to simple flashcard theme' : 'Switch to coloured flashcard theme'}
            className={cn(
              'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-all active:scale-90',
              colored
                ? 'border-transparent bg-gradient-to-br from-df-coral to-violet-500 text-white shadow-sm shadow-df-coral/30'
                : 'border-df-line bg-df-s2 text-df-tx3 hover:bg-df-s3',
            )}
          >
            <Palette size={17} />
          </button>
          <span className="shrink-0 rounded-full bg-df-s2 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-df-tx3">
            {currentIndex + 1}/{queueLength}
          </span>
        </div>

        {/* Progress bar */}
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 overflow-hidden rounded-full bg-df-s2">
            <motion.div
              className="h-full rounded-full bg-df-coral bg-df-coral/10"
              initial={false}
              animate={{ width: `${Math.max(5, progress * 100)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
          </div>
          {/* One-line hint — short enough not to wrap at 320px */}
          <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-df-tx4">
            <span>{t('srs.tapToFlip')}</span>
            <span>{t('srs.hardKnown')}</span>
          </div>
        </div>
      </header>

      {/* ── Card ── */}
      <div className="shrink-0">
        <FlashcardCard
          item={item}
          flipped={flipped}
          disabled={pending}
          editable={editable}
          colored={colored}
          onFlip={onFlip}
          onRate={onRate}
          onKnown={onKnown}
          onToggleStar={onToggleStar}
          onEdit={onEdit}
          onSpeakWord={onSpeakWord}
          onSpeakExample={onSpeakExample}
        />
      </div>

      {/* ── Error banner ── */}
      {error && (
        <div className="shrink-0 rounded-2xl border border-df-rose/25 bg-df-rose/10 px-4 py-3 text-sm font-medium text-df-rose dark:text-df-rose">
          {error}
        </div>
      )}

      {/* ── Leech warning ── */}
      {showLeechWarning && onSuspendCard && (
        <LeechWarningCard
          item={item}
          onSuspend={(i) => { onSuspendCard(i); setLeechDismissed(true); }}
          onDismiss={() => setLeechDismissed(true)}
        />
      )}

      {/* ── Rating buttons ── */}
      <div className="shrink-0">
        <SRSDifficultyButtons
          item={item}
          disabled={pending}
          flipped={flipped}
          onFlip={onFlip}
          onRate={(rating) => { setLeechDismissed(false); onRate(rating); }}
          onKnown={() => { setLeechDismissed(false); onKnown(); }}
        />
      </div>

      {/* ── Desktop keyboard hints ── */}
      <div className="hidden shrink-0 rounded-[1.25rem] border border-df-line bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur bg-df-s1/90 sm:block">
        <div className="flex items-center justify-between gap-4 text-[9px] font-black uppercase tracking-[0.22em] text-df-tx4">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-df-s2 px-2.5 py-1.5">Space</span>
            <span>{t('srs.flip')}</span>
            <span className="ml-2 rounded-lg bg-df-s2 px-2.5 py-1.5">S</span>
            <span>{t('srs.star')}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-yellow-100 px-2.5 py-1.5 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">←</span>
            <span>{t('srs.hard')}</span>
            <span className="ml-1 rounded-lg bg-df-mint/10 px-2.5 py-1.5 text-df-mint dark:text-df-mint">→</span>
            <span>{t('srs.known')}</span>
          </div>
        </div>
      </div>

      {/* ── Speech hint ── */}
      {(speechError || speechTip) && (
        <p className={cn(
          'shrink-0 rounded-2xl bg-white/80 px-4 py-3 text-xs font-medium shadow-sm bg-df-s1/80',
          speechError ? 'text-df-rose' : 'text-df-tx3',
        )}>
          {speechError ?? speechTip}
        </p>
      )}
    </div>
  );
}

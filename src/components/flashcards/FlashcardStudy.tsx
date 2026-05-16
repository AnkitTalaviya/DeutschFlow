import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

import { cn } from '../../lib/utils';
import type { SRSItem, SRSRating } from '../../types';
import { FlashcardCard } from './FlashcardCard';
import { LeechWarningCard } from './LeechWarningCard';
import { SRSDifficultyButtons } from './SRSDifficultyButtons';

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
  const [leechDismissed, setLeechDismissed] = useState(false);
  const showLeechWarning = item.leech && !leechDismissed && flipped;

  return (
    <div className="flex min-h-[100dvh] flex-col gap-3 bg-[#FAF6EC] dark:bg-[#0E2547] p-4 sm:gap-4">
      {/* ── Header ── */}
      <header className="shrink-0 pt-safe">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[#0E2547] dark:text-[#FAF6EC] transition-colors"
            aria-label="Leave flashcard study session"
          >
            <ArrowLeft size={16} />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="df-eyebrow">Studiensitzung</p>
            <h2 className="truncate font-serif text-base font-semibold tracking-[-0.01em] text-[#0E2547] dark:text-[#FAF6EC]">
              {title}
            </h2>
          </div>
          <span className="shrink-0 font-serif text-sm font-semibold italic text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
            {currentIndex + 1}/{queueLength}
          </span>
        </div>

        {/* Gold progress bar */}
        <div className="mt-3">
          <div className="h-0.5 overflow-hidden rounded-full bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]">
            <motion.div
              className="h-full bg-[#C9A24E]"
              initial={false}
              animate={{ width: `${Math.max(3, progress * 100)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            />
          </div>
          <div className="mt-1.5 flex items-center justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            <span>Tippen zum Umdrehen</span>
            <span>← Schwer · Bekannt →</span>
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
        <div className="shrink-0 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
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
      <div className="hidden shrink-0 rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white/80 dark:bg-[rgba(250,246,236,0.04)] px-4 py-2.5 sm:block">
        <div className="flex items-center justify-between gap-4 text-[9px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] px-2.5 py-1.5">Space</span>
            <span>Flip</span>
            <span className="ml-2 rounded-lg bg-[rgba(14,37,71,0.06)] dark:bg-[rgba(250,246,236,0.06)] px-2.5 py-1.5">S</span>
            <span>Star</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[rgba(179,35,42,0.10)] px-2.5 py-1.5 text-[#B3232A]">←</span>
            <span>Schwer</span>
            <span className="ml-1 rounded-lg bg-[rgba(59,122,77,0.10)] px-2.5 py-1.5 text-[#3B7A4D]">→</span>
            <span>Bekannt</span>
          </div>
        </div>
      </div>

      {/* ── Speech hint ── */}
      {(speechError || speechTip) && (
        <p className={cn(
          'shrink-0 rounded-xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white/80 dark:bg-[rgba(250,246,236,0.04)] px-4 py-3 text-xs font-medium',
          speechError ? 'text-[#B3232A]' : 'text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]',
        )}>
          {speechError ?? speechTip}
        </p>
      )}
    </div>
  );
}

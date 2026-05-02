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
  onToggleStar,
  onEdit,
  onSpeakWord,
  onSpeakExample,
  onSuspendCard,
}: FlashcardStudyProps) {
  const [leechDismissed, setLeechDismissed] = useState(false);
  const showLeechWarning = item.leech && !leechDismissed && flipped;

  return (
    <div className="space-y-4">
      <header className="rounded-[1.5rem] border border-slate-100 bg-white/90 p-4 shadow-[0_18px_50px_-34px_rgba(15,23,42,0.45)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/92 dark:shadow-none">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-2xl bg-slate-100 p-2.5 text-slate-500 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            aria-label="Leave flashcard study session"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Study Session</p>
            <h2 className="truncate text-lg font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
          </div>
          <div className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            {currentIndex + 1}/{queueLength}
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400"
              initial={false}
              animate={{ width: `${Math.max(6, progress * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            <span>Tap card to flip</span>
            <span>Swipe left Hard / right Good</span>
          </div>
        </div>
      </header>

      <div className="relative px-1 pt-2">
        <div className="absolute inset-x-14 top-0 h-[72%] rounded-[2rem] bg-indigo-300/30 blur-2xl dark:bg-indigo-900/25" />
        <div className="absolute inset-x-4 top-3 h-full rounded-[2rem] border border-white/70 bg-white/45 backdrop-blur dark:border-slate-700/70 dark:bg-slate-900/35" />
        <FlashcardCard
          item={item}
          flipped={flipped}
          disabled={pending}
          editable={editable}
          onFlip={onFlip}
          onRate={onRate}
          onToggleStar={onToggleStar}
          onEdit={onEdit}
          onSpeakWord={onSpeakWord}
          onSpeakExample={onSpeakExample}
        />
      </div>

      {error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
          {error}
        </div>
      )}

      {showLeechWarning && onSuspendCard && (
        <LeechWarningCard
          item={item}
          onSuspend={(i) => {
            onSuspendCard(i);
            setLeechDismissed(true);
          }}
          onDismiss={() => setLeechDismissed(true)}
        />
      )}

      <SRSDifficultyButtons
        item={item}
        disabled={pending}
        flipped={flipped}
        onFlip={onFlip}
        onRate={(rating) => {
          setLeechDismissed(false);
          onRate(rating);
        }}
      />

      <div className="hidden rounded-[1.5rem] border border-slate-100 bg-white/90 p-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/92 sm:block">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
              Space to flip
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
              S to star
            </span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            Keys 1 Again / 2 Hard / 3 Good / 4 Easy
          </div>
        </div>
      </div>

      {(speechError || speechTip) && (
        <p className={cn('rounded-2xl bg-white/80 px-4 py-3 text-xs font-medium shadow-sm dark:bg-slate-900/80', speechError ? 'text-rose-500' : 'text-slate-500 dark:text-slate-400')}>
          {speechError ?? speechTip}
        </p>
      )}
    </div>
  );
}

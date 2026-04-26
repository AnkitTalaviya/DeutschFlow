import { ArrowLeft, Check, Space, X } from 'lucide-react';
import { motion } from 'motion/react';

import { cn } from '../../lib/utils';
import type { SRSItem } from '../../types';
import { FlashcardCard } from './FlashcardCard';

interface FlashcardStudyProps {
  title: string;
  item: SRSItem;
  queueLength: number;
  currentIndex: number;
  progress: number;
  flipped: boolean;
  pending: boolean;
  editable?: boolean;
  speechError?: string | null;
  speechTip?: string;
  onBack: () => void;
  onFlip: () => void;
  onRate: (rating: 'learn_again' | 'know') => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onSpeakWord: () => void;
  onSpeakExample: (text: string) => void;
}

export function FlashcardStudy({
  title,
  item,
  queueLength,
  currentIndex,
  progress,
  flipped,
  pending,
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
}: FlashcardStudyProps) {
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
            <span>Flip with tap or space</span>
            <span>Swipe or use buttons</span>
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

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <button
          onClick={() => onRate('learn_again')}
          disabled={pending}
          className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-rose-500 px-2 py-3 text-center text-[10px] font-black uppercase leading-tight tracking-[0.14em] text-white shadow-lg shadow-rose-500/20 transition-transform hover:-translate-y-0.5 disabled:bg-rose-300 disabled:shadow-none dark:disabled:bg-rose-900/40 sm:flex-row sm:gap-2 sm:px-4 sm:py-4 sm:tracking-widest"
          aria-label={`Mark ${item.word} as learn again`}
        >
          <X size={16} />
          <span className="wrap-anywhere">Learn Again</span>
        </button>
        <button
          onClick={onFlip}
          disabled={pending}
          className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl border border-slate-200 bg-white px-2 py-3 text-center text-[10px] font-black uppercase leading-tight tracking-[0.14em] text-slate-700 shadow-sm transition-transform hover:-translate-y-0.5 disabled:border-slate-200 disabled:text-slate-400 disabled:shadow-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:disabled:text-slate-500 sm:flex-row sm:gap-2 sm:px-4 sm:py-4 sm:tracking-widest"
          aria-label={`Flip ${item.word}`}
        >
          <Space size={16} />
          <span className="wrap-anywhere">{flipped ? 'Show Front' : 'Flip'}</span>
        </button>
        <button
          onClick={() => onRate('know')}
          disabled={pending}
          className="flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-2xl bg-emerald-500 px-2 py-3 text-center text-[10px] font-black uppercase leading-tight tracking-[0.14em] text-white shadow-lg shadow-emerald-500/20 transition-transform hover:-translate-y-0.5 disabled:bg-emerald-300 disabled:shadow-none dark:disabled:bg-emerald-900/40 sm:flex-row sm:gap-2 sm:px-4 sm:py-4 sm:tracking-widest"
          aria-label={`Mark ${item.word} as known`}
        >
          <Check size={16} />
          <span className="wrap-anywhere">I Know This</span>
        </button>
      </div>

      <div className="hidden rounded-[1.5rem] border border-slate-100 bg-white/90 p-3 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/92 sm:block">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
              German audio
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 dark:bg-slate-800">
              Press S to star
            </span>
          </div>
          <div className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-400 dark:text-slate-500">
            Keyboard: Left retry / Right know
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

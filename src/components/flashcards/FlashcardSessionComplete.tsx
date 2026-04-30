import { CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

interface FlashcardSessionCompleteProps {
  title: string;
  againCount: number;
  hardCount: number;
  goodCount: number;
  easyCount: number;
  xpEarned: number;
  nextReviewSummary: string;
  canRetryAgain: boolean;
  onRetryAgain: () => void;
  onBackToHub: () => void;
}

export function FlashcardSessionComplete({
  title,
  againCount,
  hardCount,
  goodCount,
  easyCount,
  xpEarned,
  nextReviewSummary,
  canRetryAgain,
  onRetryAgain,
  onBackToHub,
}: FlashcardSessionCompleteProps) {
  const ratingStats = [
    { label: 'Again', value: againCount, accent: 'text-rose-600 dark:text-rose-400' },
    { label: 'Hard', value: hardCount, accent: 'text-orange-500 dark:text-orange-400' },
    { label: 'Good', value: goodCount, accent: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Easy', value: easyCount, accent: 'text-indigo-600 dark:text-indigo-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_60%),linear-gradient(180deg,_rgba(255,255,255,1),_rgba(248,250,252,1))] p-7 text-center shadow-xl dark:bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.22),_transparent_55%),linear-gradient(180deg,_rgba(15,23,42,1),_rgba(2,6,23,1))]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-emerald-100 text-emerald-600 shadow-sm dark:bg-emerald-900/30 dark:text-emerald-300">
          <CheckCircle2 size={38} />
        </div>
        <div className="mt-5 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 dark:text-emerald-300">
            Session Complete
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
          <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Strong work. Your deck is already scheduled for the next round.
          </p>
        </div>
      </div>

      {/* Per-rating breakdown */}
      <div className="grid grid-cols-4 gap-2">
        {ratingStats.map((entry) => (
          <div
            key={entry.label}
            className="rounded-2xl border border-slate-100 bg-white p-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <p className={`text-xl font-black ${entry.accent}`}>{entry.value}</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {entry.label}
            </p>
          </div>
        ))}
      </div>

      {/* XP earned */}
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-center dark:border-indigo-900/40 dark:bg-indigo-950/20">
        <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">+{xpEarned}</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          XP Earned
        </p>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-1 text-indigo-500 dark:text-indigo-400" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              Next Review
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
              {nextReviewSummary}
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {canRetryAgain && (
          <button
            onClick={onRetryAgain}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-200 transition-transform active:scale-[0.99] dark:shadow-none"
          >
            <RotateCcw size={16} />
            Retry Again Cards ({againCount})
          </button>
        )}

        <button
          onClick={onBackToHub}
          className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          Back to Flashcards
        </button>
      </div>
    </div>
  );
}

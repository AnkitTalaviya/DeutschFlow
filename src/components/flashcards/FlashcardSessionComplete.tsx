import { useTranslation } from 'react-i18next';
import { CheckCircle2, Sparkles } from 'lucide-react';

interface FlashcardSessionCompleteProps {
  title: string;
  hardCount: number;
  knownCount: number;
  xpEarned: number;
  nextReviewSummary: string;
  onBackToHub: () => void;
  // Legacy compat — unused
  againCount?: number;
  goodCount?: number;
  easyCount?: number;
  canRetryAgain?: boolean;
  onRetryAgain?: () => void;
}

export function FlashcardSessionComplete({
  title,
  hardCount,
  knownCount,
  xpEarned,
  nextReviewSummary,
  onBackToHub,
}: FlashcardSessionCompleteProps) {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.18),_transparent_60%),linear-gradient(180deg,_rgba(255,255,255,1),_rgba(248,250,252,1))] p-7 text-center shadow-xl dark:bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.22),_transparent_55%),linear-gradient(180deg,_rgba(15,23,42,1),_rgba(2,6,23,1))]">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-emerald-100 text-emerald-600 shadow-sm dark:bg-emerald-900/30 dark:text-emerald-300">
          <CheckCircle2 size={38} />
        </div>
        <div className="mt-5 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 dark:text-emerald-300">
            {t('srs.sessionComplete')}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
          <p className="text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            {t('srs.sessionCompleteDesc')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-2xl font-black text-yellow-500 dark:text-yellow-400">{hardCount}</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('srs.hard')}
          </p>
          <p className="mt-0.5 text-[9px] font-medium text-slate-400 dark:text-slate-600">{t('srs.savedToDeck')}</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <p className="text-2xl font-black text-emerald-500 dark:text-emerald-400">{knownCount}</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            {t('srs.known')}
          </p>
          <p className="mt-0.5 text-[9px] font-medium text-slate-400 dark:text-slate-600">{t('srs.skipped')}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-4 text-center dark:border-indigo-900/40 dark:bg-indigo-950/20">
        <p className="text-3xl font-black text-indigo-600 dark:text-indigo-400">+{xpEarned}</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
          {t('srs.xpEarned')}
        </p>
      </div>

      <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-1 text-indigo-500 dark:text-indigo-400" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              {t('srs.nextReview')}
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-300">
              {nextReviewSummary}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onBackToHub}
        className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      >
        {t('srs.backToFlashcards')}
      </button>
    </div>
  );
}

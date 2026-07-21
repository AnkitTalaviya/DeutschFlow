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
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.75rem] bg-df-mint/10 text-df-mint shadow-sm dark:text-df-mint">
          <CheckCircle2 size={38} />
        </div>
        <div className="mt-5 space-y-2">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-df-mint dark:text-df-mint">
            {t('srs.sessionComplete')}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-df-tx">{title}</h2>
          <p className="text-sm font-medium leading-relaxed text-df-tx3">
            {t('srs.sessionCompleteDesc')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-df-line p-4 text-center shadow-sm bg-df-s1">
          <p className="text-2xl font-black text-yellow-500 dark:text-yellow-400">{hardCount}</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-df-tx4">
            {t('srs.hard')}
          </p>
          <p className="mt-0.5 text-[9px] font-medium text-df-tx4">{t('srs.savedToDeck')}</p>
        </div>
        <div className="rounded-2xl border border-df-line p-4 text-center shadow-sm bg-df-s1">
          <p className="text-2xl font-black text-df-mint dark:text-df-mint">{knownCount}</p>
          <p className="mt-1 text-[9px] font-bold uppercase tracking-widest text-df-tx4">
            {t('srs.known')}
          </p>
          <p className="mt-0.5 text-[9px] font-medium text-df-tx4">{t('srs.skipped')}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-df-coral/25 bg-df-coral/10 p-4 text-center">
        <p className="text-3xl font-black text-df-coral">+{xpEarned}</p>
        <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-df-coral dark:text-df-coral">
          {t('srs.xpEarned')}
        </p>
      </div>

      <div className="rounded-3xl border border-df-line p-5 shadow-sm bg-df-s1">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-1 text-df-coral dark:text-df-coral" />
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
              {t('srs.nextReview')}
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-df-tx2">
              {nextReviewSummary}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={onBackToHub}
        className="w-full rounded-2xl border border-df-line px-5 py-4 text-[10px] font-black uppercase tracking-widest text-df-tx2 transition-colors hover:border-df-line hover:bg-df-s2 bg-df-s1 dark:hover:bg-df-s2"
      >
        {t('srs.backToFlashcards')}
      </button>
    </div>
  );
}

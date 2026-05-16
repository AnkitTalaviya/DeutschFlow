import { Sparkles } from 'lucide-react';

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
  return (
    <div className="space-y-4">
      {/* Hero */}
      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-7 text-center">
        {/* Gold circle ornament */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center">
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="26" fill="none" stroke="#C9A24E" strokeWidth="1"/>
            <circle cx="28" cy="28" r="18" fill="none" stroke="#C9A24E" strokeWidth="0.5" opacity="0.5"/>
            <path d="M19 28 L25 34 L38 22" fill="none" stroke="#C9A24E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p className="df-eyebrow text-center mb-2">Sitzung abgeschlossen</p>
        <h2 className="font-serif text-[32px] font-semibold tracking-[-0.02em] leading-tight text-[#0E2547] dark:text-[#FAF6EC]">
          Gut gemacht,<br/>
          <em style={{ fontStyle: 'italic', color: '#C9A24E' }}>weiter so.</em>
        </h2>
        <p className="mt-3 font-serif text-sm font-medium italic text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)] leading-relaxed px-4">
          „Übung macht den Meister."
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 divide-x divide-[rgba(14,37,71,0.10)] dark:divide-[rgba(250,246,236,0.10)] rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] overflow-hidden">
        <div className="py-4 text-center">
          <p className="font-serif text-[28px] font-semibold leading-none text-[#B3232A]">{hardCount}</p>
          <p className="df-eyebrow mt-1.5" style={{ letterSpacing: '0.14em', color: 'rgba(14,37,71,0.55)' }}>Schwer</p>
        </div>
        <div className="py-4 text-center">
          <p className="font-serif text-[28px] font-semibold leading-none text-[#3B7A4D]">{knownCount}</p>
          <p className="df-eyebrow mt-1.5" style={{ letterSpacing: '0.14em', color: 'rgba(14,37,71,0.55)' }}>Bekannt</p>
        </div>
        <div className="py-4 text-center">
          <p className="font-serif text-[28px] font-semibold leading-none text-[#C9A24E]">+{xpEarned}</p>
          <p className="df-eyebrow mt-1.5" style={{ letterSpacing: '0.14em', color: 'rgba(14,37,71,0.55)' }}>XP</p>
        </div>
      </div>

      {/* Next review */}
      <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] bg-white dark:bg-[#16315A] p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[rgba(201,162,78,0.18)]">
            <Sparkles size={14} className="text-[#C9A24E]" />
          </div>
          <div>
            <p className="df-eyebrow mb-1">Als Nächstes</p>
            <p className="font-serif text-sm font-medium italic leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
              {nextReviewSummary}
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={onBackToHub}
        className="w-full rounded-full bg-[#0E2547] dark:bg-[#C9A24E] px-5 py-4 text-[11px] font-bold uppercase tracking-[0.08em] text-[#FAF6EC] dark:text-[#0E2547] transition-colors hover:opacity-90 active:scale-[0.98]"
      >
        Zur Übersicht
      </button>
    </div>
  );
}

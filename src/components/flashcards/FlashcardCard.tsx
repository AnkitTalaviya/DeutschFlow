import { useRef } from 'react';
import { Edit3, Star, Volume2 } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';

import { buildDisplayWord } from '../../lib/srs/defaults';
import { cn } from '../../lib/utils';
import type { SRSItem, SRSRating } from '../../types';

interface FlashcardCardProps {
  item: SRSItem;
  flipped: boolean;
  disabled?: boolean;
  editable?: boolean;
  onFlip: () => void;
  onRate: (rating: SRSRating) => void;
  onKnown: () => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onSpeakWord: () => void;
  onSpeakExample: (text: string) => void;
}

function getWordSizeClass(value: string) {
  const len = value.trim().length;
  if (len >= 28) return 'text-[clamp(1.4rem,5.5vw,2.1rem)]';
  if (len >= 18) return 'text-[clamp(1.75rem,6.5vw,2.6rem)]';
  return 'text-[clamp(2.1rem,8vw,3.2rem)]';
}

function getTranslationSizeClass(value: string) {
  const len = value.trim().length;
  if (len >= 40) return 'text-[clamp(1.2rem,4.5vw,1.8rem)]';
  if (len >= 22) return 'text-[clamp(1.5rem,5.5vw,2.1rem)]';
  return 'text-[clamp(1.9rem,7vw,2.6rem)]';
}

export function FlashcardCard({
  item,
  flipped,
  disabled,
  editable = false,
  onFlip,
  onRate,
  onKnown,
  onToggleStar,
  onEdit,
  onSpeakWord,
  onSpeakExample,
}: FlashcardCardProps) {
  const suppressTapRef = useRef(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-140, 0, 140], [-7, 0, 7]);
  const leftOpacity = useTransform(x, [-100, -40, 0], [1, 0.7, 0]);
  const rightOpacity = useTransform(x, [0, 40, 100], [0, 0.7, 1]);
  const leftScale = useTransform(x, [-100, -40], [1.05, 0.85]);
  const rightScale = useTransform(x, [40, 100], [0.85, 1.05]);

  const examples = (item.examples ?? []).slice(0, 2);
  const displayWord = buildDisplayWord(item.word, item.article);

  const handleCardClick = () => {
    if (suppressTapRef.current) return;
    onFlip();
  };

  return (
    <div className="relative w-full">
      {/* Swipe labels */}
      <motion.div
        style={{ opacity: leftOpacity, scale: leftScale }}
        className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-[#B3232A] bg-[#B3232A] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white"
      >
        Schwer
      </motion.div>
      <motion.div
        style={{ opacity: rightOpacity, scale: rightScale }}
        className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-[#3B7A4D] bg-[#3B7A4D] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-white"
      >
        Bekannt
      </motion.div>

      {/* Draggable wrapper */}
      <motion.div
        drag="x"
        dragDirectionLock
        dragElastic={0.14}
        dragMomentum={false}
        dragSnapToOrigin
        dragConstraints={{ left: -140, right: 140 }}
        style={{ x, rotate }}
        onDragStart={() => { suppressTapRef.current = false; }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 8) {
            suppressTapRef.current = true;
            window.setTimeout(() => { suppressTapRef.current = false; }, 120);
          }
          if (disabled) return;
          if (info.offset.x <= -90 || info.velocity.x <= -660) { onRate('hard'); return; }
          if (info.offset.x >= 90 || info.velocity.x >= 660) { onKnown(); }
        }}
        className={cn(
          'relative w-full select-none touch-pan-y',
          'h-[clamp(15rem,calc(100dvh-21rem),27rem)]',
          'sm:h-[clamp(19rem,calc(100dvh-18rem),32rem)]',
          disabled && 'pointer-events-none opacity-75',
        )}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 230, damping: 22 }}
          className="relative h-full w-full [transform-style:preserve-3d]"
        >

          {/* ══════════════ FRONT FACE ══════════════ */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip(); } }}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border border-[rgba(14,37,71,0.10)] bg-white dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] [backface-visibility:hidden]"
            style={{ boxShadow: '0 1px 0 rgba(14,37,71,0.04), 0 14px 30px -22px rgba(14,37,71,0.18)' }}
            aria-label={`Flip flashcard for ${item.word}`}
          >
            {/* ── Row 1: meta badges + star ── */}
            <div className="relative flex shrink-0 items-center justify-between gap-2 px-5 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {item.partOfSpeech && (
                  <span className="df-eyebrow" style={{ letterSpacing: '0.18em' }}>
                    {item.partOfSpeech}
                  </span>
                )}
                {item.level && (
                  <span className="font-sans font-bold text-[9px] tracking-[0.14em] uppercase px-2 py-0.5 rounded-[4px] bg-[rgba(201,162,78,0.14)] text-[#A8842F] dark:text-[#E0BC6B] border border-[rgba(201,162,78,0.30)]">
                    {item.level}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onToggleStar(); }}
                aria-label={item.isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                className={cn(
                  'shrink-0 flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-90',
                  item.isStarred
                    ? 'border-[rgba(201,162,78,0.5)] bg-[rgba(201,162,78,0.12)] text-[#C9A24E]'
                    : 'border-[rgba(14,37,71,0.10)] dark:border-[rgba(250,246,236,0.10)] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]',
                )}
              >
                <Star size={14} fill={item.isStarred ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* ── Row 2: word (grows to fill space) ── */}
            <div className="relative flex min-h-0 flex-1 flex-col items-start justify-center gap-2 px-6 py-3">
              {item.article && (
                <span className="font-serif text-[18px] font-medium italic text-[#C9A24E]">
                  {item.article}
                </span>
              )}
              <h2
                className={cn(
                  'wrap-anywhere max-w-full font-serif font-semibold leading-[1.0] tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]',
                  getWordSizeClass(displayWord),
                )}
              >
                {displayWord}
              </h2>
              {item.pronunciation && (
                <p className="font-mono text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  {item.pronunciation}
                </p>
              )}
              {item.theme && (
                <span className="font-sans font-bold text-[9px] tracking-[0.14em] uppercase px-2.5 py-1 rounded-[4px] bg-[rgba(59,122,77,0.12)] text-[#3B7A4D] border border-[rgba(59,122,77,0.25)]">
                  {item.theme}
                </span>
              )}
            </div>

            {/* Gold corner ornament */}
            <div className="pointer-events-none absolute bottom-14 right-5 flex flex-col gap-0.5 items-end">
              <div className="h-px w-7 bg-[#C9A24E] opacity-70" />
              <div className="h-px w-3.5 bg-[#C9A24E] opacity-40" />
            </div>

            {/* ── Row 3: audio + flip hint ── */}
            <div className="flex shrink-0 items-center gap-3 px-5 pb-5 border-t border-[rgba(14,37,71,0.06)] dark:border-[rgba(250,246,236,0.06)] pt-3 mt-2">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onSpeakWord(); }}
                aria-label={`Play German audio for ${item.word}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C9A24E] text-[#0E2547] transition-all active:scale-90 shadow-[0_4px_12px_rgba(201,162,78,0.35)]"
              >
                <Volume2 size={16} />
              </button>
              <p className="flex-1 text-center text-[10px] font-bold uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                Tippen, um umzudrehen
              </p>
            </div>
          </div>

          {/* ══════════════ BACK FACE ══════════════ */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip(); } }}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] bg-[#0E2547] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            aria-label={`Flip flashcard back for ${item.word}`}
          >
            {/* ── Row 1: translation + star ── */}
            <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5">
              <div className="min-w-0 flex-1">
                <p className="df-eyebrow mb-1">Bedeutung</p>
                <h3
                  className={cn(
                    'wrap-anywhere font-serif font-semibold leading-tight text-[#FAF6EC] tracking-[-0.01em]',
                    getTranslationSizeClass(item.translation),
                  )}
                >
                  {item.translation}
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onToggleStar(); }}
                aria-label={item.isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                className={cn(
                  'shrink-0 flex h-8 w-8 items-center justify-center rounded-full border transition-all active:scale-90',
                  item.isStarred
                    ? 'border-[rgba(201,162,78,0.5)] bg-[rgba(201,162,78,0.18)] text-[#C9A24E]'
                    : 'border-[rgba(250,246,236,0.15)] text-[rgba(250,246,236,0.40)]',
                )}
              >
                <Star size={14} fill={item.isStarred ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Divider */}
            <div className="mx-5 mt-4 shrink-0 border-t border-[rgba(250,246,236,0.12)]" />

            {/* ── Row 2: examples (scrollable, never clips) ── */}
            <div className="min-h-0 flex-1 touch-pan-y space-y-2.5 overflow-y-auto overscroll-contain px-5 py-3">
              {examples.map((example, idx) => (
                <div
                  key={`${example.de}-${idx}`}
                  className="border-l-2 border-[#C9A24E] pl-3"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="wrap-anywhere font-serif text-[13px] font-medium italic leading-relaxed text-[#FAF6EC]">
                        „{example.de}"
                      </p>
                      {example.en && (
                        <p className="wrap-anywhere mt-1 text-[11px] leading-relaxed text-[rgba(250,246,236,0.55)]">
                          {example.en}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onSpeakExample(example.de); }}
                      aria-label={`Play German example ${idx + 1}`}
                      className="mt-0.5 shrink-0 flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(250,246,236,0.18)] bg-[rgba(250,246,236,0.08)] text-[rgba(250,246,236,0.60)] transition-colors hover:bg-[rgba(250,246,236,0.15)]"
                    >
                      <Volume2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
              {examples.length === 0 && (
                <div className="p-4 text-center text-sm font-medium text-[rgba(250,246,236,0.40)]">
                  Noch keine Beispiele gespeichert.
                </div>
              )}
            </div>

            {/* ── Row 3: footer ── */}
            <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-5">
              {editable ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onEdit(); }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(250,246,236,0.18)] bg-[rgba(250,246,236,0.08)] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[rgba(250,246,236,0.70)] transition-all hover:bg-[rgba(250,246,236,0.15)] active:scale-95"
                >
                  <Edit3 size={12} />
                  Bearbeiten
                </button>
              ) : (
                <div />
              )}
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[rgba(250,246,236,0.38)]">
                Wischen zum Bewerten
              </p>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </div>
  );
}

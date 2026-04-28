import { useRef } from 'react';
import { Edit3, RotateCw, Star, Volume2 } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';

import { buildDisplayWord } from '../../lib/srs/defaults';
import { cn } from '../../lib/utils';
import type { SRSItem } from '../../types';

interface FlashcardCardProps {
  item: SRSItem;
  flipped: boolean;
  disabled?: boolean;
  editable?: boolean;
  onFlip: () => void;
  onRate: (rating: 'learn_again' | 'know') => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onSpeakWord: () => void;
  onSpeakExample: (text: string) => void;
}

function getWordSizeClass(value: string) {
  const length = value.trim().length;

  if (length >= 30) {
    return 'text-[clamp(1.35rem,5vw,2.15rem)] sm:text-[clamp(1.65rem,4.4vw,2.55rem)]';
  }

  if (length >= 20) {
    return 'text-[clamp(1.65rem,6.4vw,2.7rem)] sm:text-[clamp(1.95rem,5vw,3rem)]';
  }

  return 'text-[clamp(2.05rem,8.4vw,3.45rem)]';
}

function getTranslationSizeClass(value: string) {
  const length = value.trim().length;

  if (length >= 42) {
    return 'text-[clamp(1.15rem,4.6vw,1.85rem)]';
  }

  if (length >= 24) {
    return 'text-[clamp(1.35rem,5.4vw,2.2rem)]';
  }

  return 'text-[clamp(1.75rem,7vw,2.65rem)]';
}

export function FlashcardCard({
  item,
  flipped,
  disabled,
  editable = false,
  onFlip,
  onRate,
  onToggleStar,
  onEdit,
  onSpeakWord,
  onSpeakExample,
}: FlashcardCardProps) {
  const suppressTapRef = useRef(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-140, 0, 140], [-8, 0, 8]);
  const leftLabelOpacity = useTransform(x, [-86, -36, 0], [1, 0.72, 0]);
  const rightLabelOpacity = useTransform(x, [0, 36, 86], [0, 0.72, 1]);

  const themeBadge = item.theme?.trim();
  const examples = (item.examples ?? []).slice(0, 2);
  const displayWord = buildDisplayWord(item.word, item.article);
  const wordSizeClass = getWordSizeClass(displayWord);
  const translationSizeClass = getTranslationSizeClass(item.translation);
  const swipeThreshold = 90;
  const flickVelocityThreshold = 660;

  const handleCardClick = () => {
    if (suppressTapRef.current) {
      return;
    }

    onFlip();
  };

  return (
    <div className="relative w-full">
      <motion.div
        drag="x"
        dragDirectionLock
        dragElastic={0.16}
        dragMomentum={false}
        dragSnapToOrigin
        dragConstraints={{ left: -135, right: 135 }}
        style={{ x, rotate }}
        onDragStart={() => {
          suppressTapRef.current = false;
        }}
        onDragEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 8) {
            suppressTapRef.current = true;
            window.setTimeout(() => {
              suppressTapRef.current = false;
            }, 120);
          }

          if (disabled) {
            return;
          }

          if (info.offset.x <= -swipeThreshold || info.velocity.x <= -flickVelocityThreshold) {
            onRate('learn_again');
            return;
          }

          if (info.offset.x >= swipeThreshold || info.velocity.x >= flickVelocityThreshold) {
            onRate('know');
          }
        }}
        className={cn(
          'relative h-[clamp(19rem,48dvh,28rem)] w-full touch-pan-y select-none sm:h-[clamp(22rem,54dvh,31rem)]',
          disabled && 'pointer-events-none opacity-80',
        )}
      >
        <motion.div
          style={{ opacity: leftLabelOpacity }}
          className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-rose-300 bg-rose-500/95 px-5 py-2.5 text-xs font-black uppercase tracking-[0.28em] text-white shadow-lg shadow-rose-500/25"
        >
          Learn Again
        </motion.div>
        <motion.div
          style={{ opacity: rightLabelOpacity }}
          className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-emerald-300 bg-emerald-500/95 px-5 py-2.5 text-xs font-black uppercase tracking-[0.28em] text-white shadow-lg shadow-emerald-500/25"
        >
          I Know This
        </motion.div>

        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          className="relative h-full w-full rounded-[2rem] [transform-style:preserve-3d] sm:rounded-[2.25rem]"
        >
          <div
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onFlip();
              }
            }}
            className="absolute inset-0 overflow-hidden rounded-[2rem] border border-slate-200/90 bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(238,242,255,0.94))] p-0 text-left shadow-[0_20px_60px_-38px_rgba(15,23,42,0.55)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-700/80 dark:bg-[linear-gradient(180deg,_rgba(30,41,59,0.98),_rgba(2,6,23,0.98))] dark:shadow-[0_20px_60px_-40px_rgba(2,6,23,0.95)] [backface-visibility:hidden] sm:rounded-[2.25rem]"
            aria-label={`Flip flashcard for ${item.word}`}
          >
            <div className="absolute inset-x-8 top-0 h-16 rounded-b-[2rem] bg-indigo-500/10 blur-2xl dark:bg-indigo-400/10" />
            <div className="relative flex h-full min-h-0 flex-col justify-between gap-3 p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <div />
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleStar();
                  }}
                  aria-label={item.isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                  className={cn(
                    'rounded-2xl border p-3 shadow-sm transition-all hover:scale-105',
                    item.isStarred
                      ? 'border-amber-200 bg-amber-100 text-amber-500 shadow-amber-200/60 dark:border-amber-900/50 dark:bg-amber-900/30 dark:text-amber-300'
                      : 'border-slate-200 bg-white/80 text-slate-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-500',
                  )}
                >
                  <Star size={20} fill={item.isStarred ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="min-h-0 space-y-4 text-center">
                <h2 className={cn(
                  'wrap-anywhere mx-auto max-w-full px-1 font-black leading-[0.98] tracking-normal text-slate-950 dark:text-white',
                  wordSizeClass,
                )}>
                  {displayWord}
                </h2>

                {(item.article || item.gender) && (
                  <div className="flex justify-center gap-2">
                    {item.article && (
                      <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-black uppercase tracking-[0.18em] text-white dark:bg-white dark:text-slate-900">
                        {item.article}
                      </span>
                    )}
                    {item.gender && (
                      <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {item.gender}
                      </span>
                    )}
                  </div>
                )}

                {item.pronunciation && (
                  <p className="text-sm font-semibold tracking-wide text-slate-500 dark:text-slate-300">
                    [{item.pronunciation}]
                  </p>
                )}

                <div className="flex flex-wrap justify-center gap-2">
                  {item.partOfSpeech && (
                    <span className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200">
                      {item.partOfSpeech}
                    </span>
                  )}
                  {item.level && (
                    <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-300">
                      {item.level}
                    </span>
                  )}
                  {themeBadge && (
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200">
                      {themeBadge}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onSpeakWord();
                  }}
                  aria-label={`Play German audio for ${item.word}`}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white/90 text-indigo-600 shadow-sm transition-all hover:scale-105 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800/90 dark:text-indigo-300 dark:hover:bg-slate-700"
                >
                  <Volume2 size={22} />
                </button>
                <div className="flex min-w-0 items-center justify-end gap-2 text-right text-[11px] font-black uppercase leading-tight tracking-[0.18em] text-slate-400 dark:text-slate-500">
                  <RotateCw size={15} />
                  Tap to flip
                </div>
              </div>
            </div>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onFlip();
              }
            }}
            className="absolute inset-0 overflow-hidden rounded-[2rem] border border-indigo-300 bg-[linear-gradient(180deg,_rgba(99,102,241,0.96),_rgba(49,46,129,0.98))] p-0 text-left text-white shadow-[0_22px_70px_-42px_rgba(79,70,229,0.72)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-indigo-300/60 dark:bg-[linear-gradient(180deg,_rgba(79,70,229,0.94),_rgba(30,27,75,0.98))] dark:shadow-[0_20px_70px_-42px_rgba(49,46,129,0.85)] [backface-visibility:hidden] [transform:rotateY(180deg)] sm:rounded-[2.25rem]"
            aria-label={`Flip flashcard back to German for ${item.word}`}
          >
            <div className="absolute inset-x-8 top-0 h-16 rounded-b-[2rem] bg-white/12 blur-2xl" />
            <div className="relative flex h-full min-h-0 flex-col gap-3 p-4 sm:p-5">
              <div className="flex max-h-[32%] shrink-0 items-start justify-between gap-4 overflow-y-auto pr-1">
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-100/85">English</p>
                  <h3 className={cn(
                    'wrap-anywhere mt-2 font-black leading-tight tracking-normal',
                    translationSizeClass,
                  )}>
                    {item.translation}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onToggleStar();
                  }}
                  aria-label={item.isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                  className={cn(
                    'rounded-2xl border p-3 shadow-sm transition-all hover:scale-105',
                    item.isStarred
                      ? 'border-amber-200/70 bg-white/25 text-amber-200'
                      : 'border-white/20 bg-white/10 text-indigo-100',
                  )}
                >
                  <Star size={20} fill={item.isStarred ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div
                className="min-h-0 flex-1 touch-pan-y space-y-2 overflow-y-auto overscroll-contain pr-1"
              >
                {examples.map((example, index) => (
                  <div key={`${example.de}-${index}`} className="rounded-2xl border border-white/12 bg-white/12 p-3 backdrop-blur-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="wrap-anywhere text-xs font-semibold leading-relaxed text-white sm:text-[13px]">{example.de}</p>
                        {example.en && <p className="wrap-anywhere mt-1 text-xs leading-relaxed text-indigo-100/90">{example.en}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onSpeakExample(example.de);
                        }}
                        aria-label={`Play German example ${index + 1} for ${item.word}`}
                        className="mt-0.5 rounded-xl border border-white/15 bg-white/10 p-1.5 text-white transition-colors hover:bg-white/20"
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}

                {examples.length === 0 && (
                  <div className="rounded-2xl border border-white/12 bg-white/10 p-3 text-sm font-medium text-indigo-100/90">
                    No example sentences saved yet.
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center justify-between gap-3">
                {editable ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEdit();
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-3 py-2.5 text-center text-[10px] font-black uppercase leading-tight tracking-[0.14em] text-indigo-700 transition-all hover:scale-[1.02] hover:bg-indigo-50"
                  >
                    <Edit3 size={14} />
                    Edit Card
                  </button>
                ) : (
                  <div />
                )}
                <div className="min-w-0 text-right text-[10px] font-black uppercase leading-tight tracking-[0.18em] text-indigo-100">Swipe to review</div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

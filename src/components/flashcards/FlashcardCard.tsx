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
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-11, 0, 11]);
  const leftLabelOpacity = useTransform(x, [-150, -90, 0], [1, 0.75, 0]);
  const rightLabelOpacity = useTransform(x, [0, 90, 150], [0, 0.75, 1]);

  const themeBadge = item.theme?.trim();
  const examples = (item.examples ?? []).slice(0, 2);
  const displayWord = buildDisplayWord(item.word, item.article);

  return (
    <div className="relative w-full">
      <motion.div
        drag="x"
        dragElastic={0.12}
        dragConstraints={{ left: 0, right: 0 }}
        style={{ x, rotate }}
        onDragEnd={(_, info) => {
          if (disabled) {
            return;
          }

          if (info.offset.x <= -110) {
            onRate('learn_again');
            return;
          }

          if (info.offset.x >= 110) {
            onRate('know');
          }
        }}
        className={cn('relative aspect-[4/5] w-full touch-pan-y', disabled && 'pointer-events-none opacity-80')}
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
          className="relative h-full w-full rounded-[2.75rem] [transform-style:preserve-3d]"
        >
          <div
            role="button"
            tabIndex={0}
            onClick={onFlip}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onFlip();
              }
            }}
            className="absolute inset-0 overflow-hidden rounded-[2.75rem] border border-slate-200/90 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.98),_rgba(238,242,255,0.92)_60%,_rgba(224,231,255,0.92)_100%)] p-0 text-left shadow-[0_28px_90px_-42px_rgba(15,23,42,0.6)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-slate-700/80 dark:bg-[radial-gradient(circle_at_top,_rgba(30,41,59,0.96),_rgba(15,23,42,0.96)_58%,_rgba(2,6,23,0.98)_100%)] dark:shadow-[0_24px_80px_-40px_rgba(2,6,23,0.95)] [backface-visibility:hidden]"
            aria-label={`Flip flashcard for ${item.word}`}
          >
            <div className="absolute inset-x-6 top-0 h-24 rounded-b-[2rem] bg-indigo-500/10 blur-2xl dark:bg-indigo-400/10" />
            <div className="relative flex h-full flex-col justify-between p-6">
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
                    'rounded-[1.3rem] border p-3.5 shadow-sm transition-all hover:scale-105',
                    item.isStarred
                      ? 'border-amber-200 bg-amber-100 text-amber-500 shadow-amber-200/60 dark:border-amber-900/50 dark:bg-amber-900/30 dark:text-amber-300'
                      : 'border-slate-200 bg-white/80 text-slate-400 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-500',
                  )}
                >
                  <Star size={20} fill={item.isStarred ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="space-y-6 text-center">
                <h2 className="text-[clamp(2.6rem,10vw,4.4rem)] font-black leading-[0.94] tracking-[-0.04em] text-slate-950 dark:text-white">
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
                  <p className="text-base font-semibold tracking-wide text-slate-500 dark:text-slate-300">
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
                  className="flex h-14 w-14 items-center justify-center rounded-[1.4rem] border border-slate-200 bg-white/90 text-indigo-600 shadow-sm transition-all hover:scale-105 hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800/90 dark:text-indigo-300 dark:hover:bg-slate-700"
                >
                  <Volume2 size={22} />
                </button>
                <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.24em] text-slate-400 dark:text-slate-500">
                  <RotateCw size={15} />
                  Tap to flip
                </div>
              </div>
            </div>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={onFlip}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onFlip();
              }
            }}
            className="absolute inset-0 overflow-hidden rounded-[2.75rem] border border-indigo-300 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.95),_rgba(79,70,229,0.96)_52%,_rgba(55,48,163,0.98)_100%)] p-0 text-left text-white shadow-[0_28px_90px_-42px_rgba(79,70,229,0.68)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-indigo-300/60 dark:bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.9),_rgba(67,56,202,0.94)_48%,_rgba(49,46,129,0.98)_100%)] dark:shadow-[0_24px_80px_-40px_rgba(49,46,129,0.85)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            aria-label={`Flip flashcard back to German for ${item.word}`}
          >
            <div className="absolute inset-x-6 top-0 h-24 rounded-b-[2rem] bg-white/15 blur-2xl" />
            <div className="relative flex h-full flex-col justify-between p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-100/85">English</p>
                  <h3 className="mt-2 text-[clamp(2rem,8vw,3.25rem)] font-black leading-tight tracking-tight">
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
                    'rounded-[1.3rem] border p-3.5 shadow-sm transition-all hover:scale-105',
                    item.isStarred
                      ? 'border-amber-200/70 bg-white/25 text-amber-200'
                      : 'border-white/20 bg-white/10 text-indigo-100',
                  )}
                >
                  <Star size={20} fill={item.isStarred ? 'currentColor' : 'none'} />
                </button>
              </div>

              <div className="space-y-3">
                {examples.map((example, index) => (
                  <div key={`${example.de}-${index}`} className="rounded-[1.7rem] border border-white/12 bg-white/12 p-4 backdrop-blur-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold leading-relaxed text-white">{example.de}</p>
                        {example.en && <p className="mt-1 text-xs leading-relaxed text-indigo-100/90">{example.en}</p>}
                      </div>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onSpeakExample(example.de);
                        }}
                        aria-label={`Play German example ${index + 1} for ${item.word}`}
                        className="mt-0.5 rounded-xl border border-white/15 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                      >
                        <Volume2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}

                {examples.length === 0 && (
                  <div className="rounded-[1.7rem] border border-white/12 bg-white/10 p-4 text-sm font-medium text-indigo-100/90">
                    No example sentences saved yet.
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                {editable ? (
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onEdit();
                    }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-[10px] font-black uppercase tracking-widest text-indigo-700 transition-all hover:scale-[1.02] hover:bg-indigo-50"
                  >
                    <Edit3 size={14} />
                    Edit Card
                  </button>
                ) : (
                  <div />
                )}
                <div className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-100">Swipe to review</div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

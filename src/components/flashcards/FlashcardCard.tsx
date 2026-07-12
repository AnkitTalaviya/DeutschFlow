import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Edit3, Star, Volume2 } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';

import { buildDisplayWord, resolveArticle } from '../../lib/srs/defaults';
import { GenderChip } from '../ui';
import { cn } from '../../lib/utils';
import type { SRSItem, SRSRating } from '../../types';

interface FlashcardCardProps {
  item: SRSItem;
  flipped: boolean;
  disabled?: boolean;
  editable?: boolean;
  /** When true, tint the card background by grammatical gender / word type. */
  colored?: boolean;
  onFlip: () => void;
  onRate: (rating: SRSRating) => void;
  onKnown: () => void;
  onToggleStar: () => void;
  onEdit: () => void;
  onSpeakWord: () => void;
  onSpeakExample: (text: string) => void;
}

// Shrink the headword until it fits its container width. A single long compound
// (e.g. "Energieeffizienz") lands on ONE line instead of breaking mid-word;
// genuine multi-word phrases still wrap at spaces (overflow-wrap stays 'normal')
// and only shrink if a single token is wider than the card.
function useFitText(text: string, min = 16, max = 52, maxLines = 3) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const [fontSize, setFontSize] = useState(max);
  const lastWidth = useRef(-1);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const el = textRef.current;
    if (!container || !el) return;

    const fit = () => {
      const available = container.clientWidth;
      if (!available) return;
      let size = max;
      el.style.fontSize = `${size}px`;
      el.style.overflowWrap = 'normal';
      // Shrink while a token overflows the width OR the text exceeds maxLines
      // (line-height is 1.02, so ~size*1.05 per line gives a little headroom).
      const tooBig = () =>
        el.scrollWidth > available || el.scrollHeight > maxLines * size * 1.05;
      while (size > min && tooBig()) {
        size -= 1;
        el.style.fontSize = `${size}px`;
      }
      // Pathological word longer than the card even at min: let it wrap rather
      // than bleed off-screen.
      el.style.overflowWrap = el.scrollWidth > available ? 'anywhere' : 'normal';
      setFontSize(size);
    };

    fit();
    lastWidth.current = container.clientWidth;

    // Observe the container (not the text) so our own font changes don't loop.
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      if (Math.abs(width - lastWidth.current) < 1) return;
      lastWidth.current = width;
      fit();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [text, min, max, maxLines]);

  return { containerRef, textRef, fontSize };
}

function getTranslationSizeClass(value: string) {
  const len = value.trim().length;
  if (len >= 40) return 'text-[clamp(1.2rem,4.5vw,1.8rem)]';
  if (len >= 22) return 'text-[clamp(1.5rem,5.5vw,2.1rem)]';
  return 'text-[clamp(1.9rem,7vw,2.6rem)]';
}

// ── Coloured-theme surfaces ──────────────────────────────────────────────────
// Front-face background tinted by the word's grammatical type. Genders follow
// the app's design tokens (der #7B8CFF blue · die #FF7A8A pink · das green in
// the token set, rendered as grey here per product choice) and the common
// "colour the article" learning convention; verbs/adjectives/adverbs and
// plural-only nouns get their own tints so a deck is scannable at a glance.
type CardColorKey =
  | 'masculine' | 'feminine' | 'neuter' | 'plural'
  | 'verb' | 'adjective' | 'adverb' | 'other';

const CARD_SURFACE: Record<CardColorKey, string> = {
  masculine: 'border-blue-200/70 bg-blue-50 dark:border-blue-900/50 dark:bg-blue-950/40',
  feminine:  'border-pink-200/70 bg-pink-50 dark:border-pink-900/50 dark:bg-pink-950/40',
  // Product choice: neuter = grey. (Design token das = mint #6BE2B5 — swap here to switch.)
  neuter:    'border-slate-300/70 bg-slate-100 dark:border-slate-600/50 dark:bg-slate-800/70',
  plural:    'border-emerald-200/70 bg-emerald-50 dark:border-emerald-900/50 dark:bg-emerald-950/40',
  verb:      'border-amber-200/70 bg-amber-50 dark:border-amber-900/50 dark:bg-amber-950/40',
  adjective: 'border-violet-200/70 bg-violet-50 dark:border-violet-900/50 dark:bg-violet-950/40',
  adverb:    'border-sky-200/70 bg-sky-50 dark:border-sky-900/50 dark:bg-sky-950/40',
  other:     'border-slate-200/70 bg-white dark:border-slate-700/50 dark:bg-slate-900',
};

// Headword colour matching the surface — readable on the tinted background.
const CARD_TEXT: Record<CardColorKey, string> = {
  masculine: 'text-blue-700 dark:text-blue-200',
  feminine:  'text-pink-700 dark:text-pink-200',
  neuter:    'text-slate-800 dark:text-slate-200',
  plural:    'text-emerald-700 dark:text-emerald-200',
  verb:      'text-amber-700 dark:text-amber-200',
  adjective: 'text-violet-700 dark:text-violet-200',
  adverb:    'text-sky-700 dark:text-sky-200',
  other:     'text-slate-950 dark:text-white',
};

// Soft top accent matching the surface (replaces the default indigo wash).
const CARD_ACCENT: Record<CardColorKey, string> = {
  masculine: 'from-blue-100/80 dark:from-blue-950/40',
  feminine:  'from-pink-100/80 dark:from-pink-950/40',
  neuter:    'from-slate-200/80 dark:from-slate-800/50',
  plural:    'from-emerald-100/80 dark:from-emerald-950/40',
  verb:      'from-amber-100/80 dark:from-amber-950/40',
  adjective: 'from-violet-100/80 dark:from-violet-950/40',
  adverb:    'from-sky-100/80 dark:from-sky-950/40',
  other:     'from-indigo-50/80 dark:from-indigo-950/25',
};

function isPluralOnly(item: SRSItem): boolean {
  // Best-effort: cards can be tagged as plural-only. (Most plural-only nouns in
  // the current decks carry the article "die" and colour as feminine, which is
  // grammatically correct — plural always takes "die".)
  return (item.tags ?? []).some((tag) => {
    const t = tag.toLowerCase();
    return t === 'plural' || t === 'pluraletantum' || t === 'pl';
  });
}

function resolveCardColorKey(item: SRSItem): CardColorKey {
  const hasVerbForms = Boolean(
    item.forms && (item.forms.present || item.forms.preterite || item.forms.perfect),
  );
  if (item.partOfSpeech === 'verb' || hasVerbForms) return 'verb';
  if (item.partOfSpeech === 'adjective') return 'adjective';
  if (item.partOfSpeech === 'adverb') return 'adverb';
  if (isPluralOnly(item)) return 'plural';

  const article = resolveArticle(item);
  if (article === 'der') return 'masculine';
  if (article === 'die') return 'feminine';
  if (article === 'das') return 'neuter';

  if (item.gender === 'masculine') return 'masculine';
  if (item.gender === 'feminine') return 'feminine';
  if (item.gender === 'neuter') return 'neuter';

  return 'other';
}

export function FlashcardCard({
  item,
  flipped,
  disabled,
  editable = false,
  colored = false,
  onFlip,
  onRate,
  onKnown,
  onToggleStar,
  onEdit,
  onSpeakWord,
  onSpeakExample,
}: FlashcardCardProps) {
  const { t } = useTranslation();
  const colorKey = resolveCardColorKey(item);
  const suppressTapRef = useRef(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-140, 0, 140], [-7, 0, 7]);
  const leftOpacity = useTransform(x, [-100, -40, 0], [1, 0.7, 0]);
  const rightOpacity = useTransform(x, [0, 40, 100], [0, 0.7, 1]);
  const leftScale = useTransform(x, [-100, -40], [1.05, 0.85]);
  const rightScale = useTransform(x, [40, 100], [0.85, 1.05]);

  const examples = (item.examples ?? []).slice(0, 3);
  const displayWord = buildDisplayWord(item.word, item.article);
  const genderArticle = resolveArticle(item);

  const verbForms = item.forms;
  const hasVerbForms = Boolean(verbForms && (verbForms.present || verbForms.preterite || verbForms.perfect));
  const pluralForm = item.plural?.trim();
  const showFormsBlock = hasVerbForms || Boolean(pluralForm);
  const { containerRef: wordContainerRef, textRef: wordRef, fontSize: wordFontSize } = useFitText(displayWord);

  const handleCardClick = () => {
    if (suppressTapRef.current) return;
    onFlip();
  };

  return (
    <div className="relative w-full">
      {/* Swipe labels */}
      <motion.div
        style={{ opacity: leftOpacity, scale: leftScale }}
        className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border-2 border-yellow-400 bg-yellow-400 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-yellow-900 shadow-xl shadow-yellow-400/30"
      >
        {t('srs.hard')}
      </motion.div>
      <motion.div
        style={{ opacity: rightOpacity, scale: rightScale }}
        className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border-2 border-emerald-400 bg-emerald-500 px-4 py-2 text-[11px] font-black uppercase tracking-[0.22em] text-white shadow-xl shadow-emerald-500/30"
      >
        {t('srs.known')}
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
            className={cn(
              'absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border [backface-visibility:hidden] transition-colors',
              colored ? CARD_SURFACE[colorKey] : CARD_SURFACE.other,
            )}
            style={{ boxShadow: '0 4px 6px -1px rgba(0,0,0,0.07), 0 16px 48px -10px rgba(15,23,42,0.16)' }}
            aria-label={`Flip flashcard for ${item.word}`}
          >
            {/* Top gradient accent — matches the surface tint in coloured mode */}
            <div
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 h-28 rounded-t-[2rem] bg-gradient-to-b to-transparent',
                colored ? CARD_ACCENT[colorKey] : CARD_ACCENT.other,
              )}
            />

            {/* ── Row 1: meta badges + star ── */}
            <div className="relative flex shrink-0 items-center justify-between gap-2 px-5 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {item.partOfSpeech && (
                  <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-indigo-600 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-300">
                    {item.partOfSpeech}
                  </span>
                )}
                {item.level && (
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                    {item.level}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onToggleStar(); }}
                aria-label={item.isStarred ? `Unstar ${item.word}` : `Star ${item.word}`}
                className={cn(
                  'shrink-0 rounded-xl border p-2 transition-all active:scale-90',
                  item.isStarred
                    ? 'border-amber-200 bg-amber-50 text-amber-500 dark:border-amber-800/50 dark:bg-amber-900/25 dark:text-amber-300'
                    : 'border-slate-200 bg-white text-slate-300 hover:text-amber-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-600',
                )}
              >
                <Star size={17} fill={item.isStarred ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* ── Row 2: word (grows to fill space) ── */}
            <div className="relative flex min-h-0 flex-1 flex-col items-center justify-center gap-2.5 px-5 py-3 text-center">
              {genderArticle && <GenderChip article={genderArticle} size="lg" />}
              <div ref={wordContainerRef} className="w-full">
                <h2
                  ref={wordRef}
                  style={{ fontSize: `${wordFontSize}px` }}
                  className={cn(
                    'max-w-full text-center font-black leading-[1.02] tracking-tight transition-colors',
                    colored ? CARD_TEXT[colorKey] : CARD_TEXT.other,
                  )}
                >
                  {displayWord}
                </h2>
              </div>
              {item.pronunciation && (
                <p className="text-sm font-medium text-slate-400 dark:text-slate-500">
                  /{item.pronunciation}/
                </p>
              )}

              {/* Verb tenses / noun plural — shown on the front with the word */}
              {showFormsBlock && (
                <div className="w-full max-w-[16rem] rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/60">
                  {hasVerbForms ? (
                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-left">
                      {verbForms?.present && (
                        <>
                          <dt className="text-[8px] font-black uppercase tracking-[0.14em] text-indigo-500/80 self-center dark:text-indigo-300/80">Präsens</dt>
                          <dd className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{verbForms.present}</dd>
                        </>
                      )}
                      {verbForms?.preterite && (
                        <>
                          <dt className="text-[8px] font-black uppercase tracking-[0.14em] text-indigo-500/80 self-center dark:text-indigo-300/80">Präteritum</dt>
                          <dd className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{verbForms.preterite}</dd>
                        </>
                      )}
                      {verbForms?.perfect && (
                        <>
                          <dt className="text-[8px] font-black uppercase tracking-[0.14em] text-indigo-500/80 self-center dark:text-indigo-300/80">Perfekt</dt>
                          <dd className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{verbForms.perfect}</dd>
                        </>
                      )}
                    </dl>
                  ) : (
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-[8px] font-black uppercase tracking-[0.14em] text-indigo-500/80 dark:text-indigo-300/80">Plural</span>
                      <span className="text-[13px] font-bold text-slate-800 dark:text-slate-100">{pluralForm}</span>
                    </div>
                  )}
                </div>
              )}

            </div>

            {/* ── Row 3: audio + flip hint (always at bottom, never overlaps) ── */}
            <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-5">
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); onSpeakWord(); }}
                aria-label={`Play German audio for ${item.word}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-indigo-600 transition-all hover:border-indigo-200 hover:bg-indigo-50 active:scale-90 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-400"
              >
                <Volume2 size={18} />
              </button>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 dark:text-slate-600">
                {t('srs.tapToFlip')}
              </p>
            </div>
          </div>

          {/* ══════════════ BACK FACE ══════════════ */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleCardClick}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFlip(); } }}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] [backface-visibility:hidden] [transform:rotateY(180deg)]"
            style={{
              background: 'linear-gradient(145deg, #4f46e5 0%, #6d28d9 60%, #5b21b6 100%)',
              boxShadow: '0 4px 6px -1px rgba(79,70,229,0.2), 0 20px 56px -12px rgba(79,70,229,0.55)',
            }}
            aria-label={`Flip flashcard back for ${item.word}`}
          >
            {/* Glass radial highlight */}
            <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(255,255,255,0.14),transparent)]" />

            {/* ── Row 1: translation + star ── */}
            <div className="flex shrink-0 items-start justify-between gap-3 px-5 pt-5">
              <div className="min-w-0 flex-1">
                <p className="mb-1 text-[9px] font-black uppercase tracking-[0.3em] text-indigo-200/70">
                  {t('common.english', { defaultValue: 'English' })}
                </p>
                <h3
                  className={cn(
                    'wrap-anywhere font-black leading-tight text-white',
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
                  'shrink-0 rounded-xl border p-2 transition-all active:scale-90',
                  item.isStarred
                    ? 'border-amber-300/50 bg-white/20 text-amber-300'
                    : 'border-white/15 bg-white/8 text-white/40 hover:text-white/70',
                )}
              >
                <Star size={17} fill={item.isStarred ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Divider */}
            <div className="mx-5 mt-4 shrink-0 border-t border-white/15" />

            {/* ── Row 2: examples (scrollable, never clips) ── */}
            <div className="min-h-0 flex-1 touch-pan-y space-y-2.5 overflow-y-auto overscroll-contain px-5 py-3">
              {examples.map((example, idx) => (
                <div
                  key={`${example.de}-${idx}`}
                  className="rounded-2xl border border-white/12 bg-white/10 p-3.5 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0">
                      <p className="wrap-anywhere text-[13px] font-semibold leading-relaxed text-white">
                        {example.de}
                      </p>
                      {example.en && (
                        <p className="wrap-anywhere mt-1 text-xs leading-relaxed text-indigo-100/75">
                          {example.en}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); onSpeakExample(example.de); }}
                      aria-label={`Play German example ${idx + 1}`}
                      className="mt-0.5 shrink-0 rounded-xl border border-white/15 bg-white/10 p-1.5 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                    >
                      <Volume2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
              {examples.length === 0 && (
                <div className="rounded-2xl border border-white/10 bg-white/8 p-4 text-center text-sm font-medium text-indigo-100/60">
                  {t('srs.noExamples')}
                </div>
              )}
            </div>

            {/* ── Row 3: footer ── */}
            <div className="flex shrink-0 items-center justify-between gap-3 px-5 pb-5">
              {editable ? (
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); onEdit(); }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-white transition-all hover:bg-white/25 active:scale-95"
                >
                  <Edit3 size={13} />
                  {t('srs.edit')}
                </button>
              ) : (
                <div />
              )}
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-200/60">
                {t('srs.swipeToRate')}
              </p>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </div>
  );
}

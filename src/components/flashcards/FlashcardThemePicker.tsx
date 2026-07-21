import { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import {
  ALargeSmall, Blocks, Coffee, Briefcase, GraduationCap, BookMarked, Milestone,
  Search, X, Check, Database, type LucideIcon,
} from 'lucide-react';

import { cn } from '../../lib/utils';
import {
  FLASHCARD_THEMES, THEME_CATEGORIES, getThemeLetter,
  type ThemeOption, type ThemeCategory,
} from '../../data/themes';

const CATEGORY_ICONS: Record<ThemeCategory, LucideIcon> = {
  letters: ALargeSmall,
  core: Blocks,
  life: Coffee,
  work: Briefcase,
  specialized: GraduationCap,
  topics: BookMarked,
  chapters: Milestone,
};

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

interface FlashcardThemePickerProps {
  open: boolean;
  value: string;
  onSelect: (label: string) => void;
  onClose: () => void;
}

export function FlashcardThemePicker({ open, value, onSelect, onClose }: FlashcardThemePickerProps) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = useMemo(
    () => FLASHCARD_THEMES.filter(
      (th) => !q || th.label.toLowerCase().includes(q) || th.description.toLowerCase().includes(q),
    ),
    [q],
  );

  // letter → theme lookup for the A–Z grid
  const letterThemes = useMemo(() => {
    const m = new Map<string, ThemeOption>();
    for (const th of FLASHCARD_THEMES) {
      const L = getThemeLetter(th);
      if (L) m.set(L, th);
    }
    return m;
  }, []);

  const byCategory = useMemo(() => {
    const m = new Map<ThemeCategory, ThemeOption[]>();
    for (const th of filtered) {
      (m.get(th.category) ?? m.set(th.category, []).get(th.category)!).push(th);
    }
    return m;
  }, [filtered]);

  const pick = (label: string) => { onSelect(label); onClose(); };

  if (typeof document === 'undefined') return null;

  // Portal to <body> so the sheet escapes the animated (transformed) ancestor
  // that would otherwise trap `position: fixed` and let the bottom nav overlay it.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%', opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.6 }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="flex max-h-[88vh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-df-line shadow-2xl bg-df-s1 sm:max-h-[80vh] sm:max-w-lg sm:rounded-[1.75rem]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="shrink-0 border-b border-df-line px-5 pb-3 pt-4">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-df-s3 sm:hidden" />
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-black tracking-tight text-df-tx">
                  {t('srs.themePicker.title')}
                </h3>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('srs.themePicker.close')}
                  className="flex h-8 w-8 items-center justify-center rounded-xl bg-df-s2 text-df-tx3 transition-colors hover:bg-df-s3"
                >
                  <X size={16} />
                </button>
              </div>
              {/* Search */}
              <div className="relative mt-3">
                <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-df-tx4" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('srs.themePicker.search')}
                  className="w-full rounded-2xl border border-df-line bg-df-s2 py-2.5 pl-10 pr-9 text-sm font-medium text-df-tx placeholder:text-df-tx4 focus:border-df-coral focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-df-tx4 hover:text-df-tx2 dark:hover:text-df-tx2"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              {THEME_CATEGORIES.map((cat) => {
                const items = byCategory.get(cat.id);
                if (!items || items.length === 0) return null;
                const Icon = CATEGORY_ICONS[cat.id];
                const showLetterGrid = cat.id === 'letters' && !q;

                return (
                  <section key={cat.id} className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-df-coral/10 text-df-coral">
                        <Icon size={13} />
                      </div>
                      <h4 className="text-[11px] font-black uppercase tracking-[0.18em] text-df-tx3">
                        {cat.label}
                      </h4>
                      <span className="text-[11px] font-bold text-df-tx4">{items.length}</span>
                    </div>

                    {showLetterGrid ? (
                      <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9">
                        {ALPHABET.map((L) => {
                          const th = letterThemes.get(L);
                          const selected = th?.label === value;
                          return (
                            <button
                              key={L}
                              type="button"
                              disabled={!th}
                              onClick={() => th && pick(th.label)}
                              className={cn(
                                'flex aspect-square items-center justify-center rounded-xl text-sm font-black transition-all',
                                selected
                                  ? 'bg-df-coral text-white shadow-md shadow-indigo-600/25'
                                  : th
                                    ? 'bg-df-s2 text-df-tx2 hover:bg-df-coral/10 hover:text-df-coral active:scale-95 dark:hover:bg-df-coral/10 dark:hover:text-df-coral'
                                    : 'cursor-not-allowed bg-df-s2 text-df-tx4 bg-df-s2/40',
                              )}
                            >
                              {L}
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        {items.map((th) => {
                          const selected = th.label === value;
                          return (
                            <button
                              key={th.id}
                              type="button"
                              onClick={() => pick(th.label)}
                              className={cn(
                                'flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-all',
                                selected
                                  ? 'border-df-coral bg-df-coral/10 ring-1 ring-indigo-500 dark:border-df-coral'
                                  : 'border-df-line hover:border-df-line hover:bg-df-s2 bg-df-s1 dark:hover:border-df-line dark:hover:bg-df-s2/60',
                              )}
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className={cn('truncate text-sm font-bold', selected ? 'text-df-coral' : 'text-df-tx')}>
                                    {th.label}
                                  </span>
                                  {th.curated && (
                                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-df-mint/10 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-df-mint dark:text-df-mint">
                                      <Database size={9} />
                                      {t('srs.themePicker.deck')}
                                    </span>
                                  )}
                                </div>
                                <p className="mt-0.5 line-clamp-2 text-xs font-medium text-df-tx3">
                                  {th.description}
                                </p>
                              </div>
                              {selected && (
                                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-df-coral text-white">
                                  <Check size={12} />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </section>
                );
              })}

              {filtered.length === 0 && (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-df-tx3">
                    {t('srs.themePicker.noResults', { query })}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

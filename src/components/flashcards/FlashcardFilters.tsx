import { useTranslation } from 'react-i18next';
import { SlidersHorizontal, X } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { cn } from '../../lib/utils';
import type { DeckFiltersState } from '../../lib/srs/filters';
import type { FlashcardPartOfSpeech } from '../../types';

const STATUS_OPTIONS: Array<DeckFiltersState['status']> = ['all', 'new', 'learning', 'learn_again', 'mastered'];
const PARTS_OF_SPEECH: Array<'all' | FlashcardPartOfSpeech> = [
  'all',
  'noun',
  'verb',
  'adjective',
  'adverb',
  'phrase',
  'other',
];
// "All" is a large sentinel so filterDeck's slice(0, limit) returns every match
// (decks never approach this size); it serialises safely into saved presets.
export const ALL_SESSION_LIMIT = 9999;
const LIMIT_OPTIONS = [10, 20, 50, ALL_SESSION_LIMIT] as const;

interface FlashcardFiltersProps {
  open: boolean;
  filters: DeckFiltersState;
  themes: string[];
  matchCount: number;
  onClose: () => void;
  onChange: (patch: Partial<DeckFiltersState>) => void;
  onReset: () => void;
}

function FilterChip({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors',
        active
          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
          : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
      )}
    >
      {label}
    </button>
  );
}

export function FlashcardFilters({
  open,
  filters,
  themes,
  matchCount,
  onClose,
  onChange,
  onReset,
}: FlashcardFiltersProps) {
  useBodyScrollLock(open);
  const { t } = useTranslation();

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 transition-all',
        open ? 'pointer-events-auto bg-slate-950/40' : 'pointer-events-none bg-transparent',
      )}
      aria-hidden={!open}
    >
      <button className="absolute inset-0" onClick={onClose} aria-label="Close flashcard filters" />
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 rounded-t-[2rem] border border-slate-200 bg-white p-5 shadow-2xl transition-transform dark:border-slate-800 dark:bg-slate-900',
          open ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              <SlidersHorizontal size={18} />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">{t('srs.deckFilters')}</h3>
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('srs.cardsMatch', { count: matchCount })}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            aria-label="Close filters sheet"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5">
          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.reviewMode')}</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={filters.dueOnly}
                label={t('srs.dueNow')}
                onClick={() => onChange({ dueOnly: !filters.dueOnly })}
              />
              <FilterChip
                active={filters.starredOnly}
                label={t('srs.starred')}
                onClick={() => onChange({ starredOnly: !filters.starredOnly })}
              />
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.filterStatus')}</p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((status) => (
                <FilterChip
                  key={status}
                  active={filters.status === status}
                  label={status === 'all' ? t('srs.filterAll') : t(`srs.status_${status}`, { defaultValue: status.replace('_', ' ') })}
                  onClick={() => onChange({ status })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.filterPartOfSpeech')}</p>
            <div className="flex flex-wrap gap-2">
              {PARTS_OF_SPEECH.map((entry) => (
                <FilterChip
                  key={entry}
                  active={filters.partOfSpeech === entry}
                  label={entry === 'all' ? t('srs.filterAll') : t(`srs.pos_${entry}`, { defaultValue: entry })}
                  onClick={() => onChange({ partOfSpeech: entry })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.filterLevel')}</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={filters.level === 'all'}
                label={t('srs.filterAll')}
                onClick={() => onChange({ level: 'all' })}
              />
              {GERMAN_LEVELS.map((level) => (
                <FilterChip
                  key={level}
                  active={filters.level === level}
                  label={level}
                  onClick={() => onChange({ level })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.filterTheme')}</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip active={!filters.theme} label={t('srs.anyTheme')} onClick={() => onChange({ theme: '' })} />
              {themes.map((theme) => (
                <FilterChip
                  key={theme}
                  active={filters.theme === theme}
                  label={theme}
                  onClick={() => onChange({ theme })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.sessionSize')}</p>
            <div className="flex flex-wrap gap-2">
              {LIMIT_OPTIONS.map((limit) => (
                <FilterChip
                  key={limit}
                  active={filters.limit === limit}
                  label={limit === ALL_SESSION_LIMIT ? t('srs.filterAll') : `${limit}`}
                  onClick={() => onChange({ limit })}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {t('srs.resetFilters')}
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-2xl bg-indigo-600 px-4 py-4 text-[10px] font-black uppercase tracking-widest text-white"
          >
            {t('srs.applyFilters')}
          </button>
        </div>
      </div>
    </div>
  );
}

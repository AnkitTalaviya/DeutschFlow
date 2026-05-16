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
const LIMIT_OPTIONS = [5, 10, 15, 20] as const;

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
          ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
          : 'border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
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

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 transition-all',
        open ? 'pointer-events-auto bg-[#0E2547]/40' : 'pointer-events-none bg-transparent',
      )}
      aria-hidden={!open}
    >
      <button className="absolute inset-0" onClick={onClose} aria-label="Close flashcard filters" />
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 rounded-t-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]',
          open ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)]">
              <SlidersHorizontal size={18} />
            </div>
            <div>
              <h3 className="text-lg font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Deck Filters</h3>
              <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">{matchCount} cards match right now</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-[rgba(14,37,71,0.10)] w-9 h-9 flex items-center justify-center text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
            aria-label="Close filters sheet"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-5">
          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Review Mode</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={filters.dueOnly}
                label="Due Now"
                onClick={() => onChange({ dueOnly: !filters.dueOnly })}
              />
              <FilterChip
                active={filters.starredOnly}
                label="Starred"
                onClick={() => onChange({ starredOnly: !filters.starredOnly })}
              />
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Status</p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((status) => (
                <FilterChip
                  key={status}
                  active={filters.status === status}
                  label={status === 'all' ? 'All' : status.replace('_', ' ')}
                  onClick={() => onChange({ status })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Part Of Speech</p>
            <div className="flex flex-wrap gap-2">
              {PARTS_OF_SPEECH.map((entry) => (
                <FilterChip
                  key={entry}
                  active={filters.partOfSpeech === entry}
                  label={entry === 'all' ? 'All' : entry}
                  onClick={() => onChange({ partOfSpeech: entry })}
                />
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Level</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip
                active={filters.level === 'all'}
                label="All"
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
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Theme</p>
            <div className="flex flex-wrap gap-2">
              <FilterChip active={!filters.theme} label="Any Theme" onClick={() => onChange({ theme: '' })} />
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
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">Session Size</p>
            <div className="flex flex-wrap gap-2">
              {LIMIT_OPTIONS.map((limit) => (
                <FilterChip
                  key={limit}
                  active={filters.limit === limit}
                  label={`${limit}`}
                  onClick={() => onChange({ limit })}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onReset}
            className="flex-1 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-4 py-4 text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-full bg-[#0E2547] px-4 py-4 text-[10px] font-black uppercase tracking-widest text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}

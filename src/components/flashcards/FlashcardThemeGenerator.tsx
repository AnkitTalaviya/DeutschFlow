import { useMemo, useState } from 'react';
import { ChevronDown, Loader2, Sparkles, WandSparkles } from 'lucide-react';

import { AIRestrictedNotice } from '../AIRestrictedNotice';
import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { FLASHCARD_CARD_COUNTS, FLASHCARD_THEME_OPTIONS, mapAIFlashcardToDraft } from '../../lib/ai/flashcards';
import { buildDuplicateKey } from '../../lib/srs/defaults';
import type { CEFRLevel, FlashcardDraft, SRSItem } from '../../types';

interface FlashcardThemeGeneratorProps {
  defaultLevel: CEFRLevel;
  existingItems: SRSItem[];
  onSaveCards: (cards: FlashcardDraft[], studyNow: boolean) => Promise<void>;
}

export function FlashcardThemeGenerator({
  defaultLevel,
  existingItems,
  onSaveCards,
}: FlashcardThemeGeneratorProps) {
  const { generateFlashcardsByTheme } = useAIClient();
  const { getFeatureAvailability, openSetup } = useAIProvider();
  const [level, setLevel] = useState<CEFRLevel>(defaultLevel);
  const [theme, setTheme] = useState<(typeof FLASHCARD_THEME_OPTIONS)[number]>('At the Bakery');
  const [count, setCount] = useState<(typeof FLASHCARD_CARD_COUNTS)[number]>(10);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const feature = getFeatureAvailability('themed_flashcards');

  const existingKeys = useMemo(
    () =>
      new Set(
        existingItems.map((item) =>
          buildDuplicateKey({
            word: item.word,
            article: item.article,
            level: item.level,
            theme: item.theme,
          }),
        ),
      ),
    [existingItems],
  );

  const handleGenerate = async () => {
    if (!feature.enabled) {
      openSetup(feature.setupMode);
      return;
    }

    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      const result = await generateFlashcardsByTheme({ level, theme, count });
      const mapped = result.map((entry) =>
        mapAIFlashcardToDraft(entry, {
          level,
          theme,
          source: 'theme',
        }),
      );

      const deduped = mapped.filter((entry) => {
        const key = buildDuplicateKey({
          word: entry.word,
          article: entry.article,
          level: entry.level,
          theme: entry.theme,
        });
        return !existingKeys.has(key);
      });

      if (deduped.length === 0) {
        setMessage('Everything in this generated pack is already in your deck. Try another theme or level.');
        return;
      }

      setSaving(true);
      await onSaveCards(deduped, true);
      setMessage(
        deduped.length < mapped.length
          ? `Started a study session with ${deduped.length} fresh cards. Existing duplicates were skipped.`
          : `Started a study session with ${deduped.length} fresh cards for ${theme}.`,
      );
    } catch (generationError) {
      console.error('Generating themed flashcards failed:', generationError);
      setError('Could not generate themed flashcards right now. Please try again in a moment.');
    } finally {
      setSaving(false);
      setLoading(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-4 px-1">
        <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Theme Decks
        </h3>
        <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
      </div>

      {!feature.enabled ? (
        <AIRestrictedNotice
          title="Connect your AI provider to auto-generate flashcards"
          description="Theme packs use your connected AI model to create level-aware cards with examples."
          reason={feature.reason}
          ctaLabel={feature.ctaLabel}
          onCta={() => openSetup(feature.setupMode)}
        />
      ) : (
        <div className="space-y-4 rounded-[2rem] border border-slate-100 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-none">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-300">
                AI Theme Generator
              </p>
              <h3 className="mt-1 text-xl font-black tracking-tight text-slate-900 dark:text-white">
                Build a fresh deck in seconds
              </h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Pick a theme, match the learner level, and jump straight into study as soon as the deck is generated.
              </p>
            </div>
            <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
              <WandSparkles size={18} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="space-y-2 sm:col-span-3">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                Theme
              </span>
              <div className="relative">
                <select
                  value={theme}
                  onChange={(event) => setTheme(event.target.value as (typeof FLASHCARD_THEME_OPTIONS)[number])}
                  className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {FLASHCARD_THEME_OPTIONS.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </label>

            <label className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Level</span>
              <div className="relative">
                <select
                  value={level}
                  onChange={(event) => setLevel(event.target.value as CEFRLevel)}
                  className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {GERMAN_LEVELS.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </label>

            <label className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Card Count</span>
              <div className="relative">
                <select
                  value={count}
                  onChange={(event) => setCount(Number(event.target.value) as (typeof FLASHCARD_CARD_COUNTS)[number])}
                  className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {FLASHCARD_CARD_COUNTS.map((entry) => (
                    <option key={entry} value={entry}>
                      {entry} cards
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </label>

            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">Current Setup</span>
              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {level} · {theme}
              </div>
            </div>
          </div>

          <button
            onClick={() => void handleGenerate()}
            disabled={loading || saving}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-4 text-[10px] font-black uppercase tracking-widest text-white disabled:bg-slate-300 dark:disabled:bg-slate-700"
          >
            {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
            {loading || saving ? 'Generating...' : `Generate And Start Study`}
          </button>

          {message && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300">
              {message}
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
              {error}
            </div>
          )}

          <p className="text-xs font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Generated cards are added to your SRS deck and the study session starts immediately.
          </p>
        </div>
      )}
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Database, Loader2, Sparkles, WandSparkles, ArrowLeft } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { FLASHCARD_CARD_COUNTS, FLASHCARD_THEME_OPTIONS, mapAIFlashcardToDraft } from '../../lib/ai/flashcards';
import { flashcardRepository } from '../../lib/content/flashcardRepository';
import { convertContentFlashcardToSRSItem } from '../../lib/flashcards/contentDeck';
import { buildDuplicateKey, buildNormalizedWord } from '../../lib/srs/defaults';
import type { CEFRLevel, FlashcardDraft, SRSItem } from '../../types';
import { FlashcardPreviewList } from './FlashcardPreviewList';

interface FlashcardThemeGeneratorProps {
  defaultLevel: CEFRLevel;
  existingItems: SRSItem[];
  onSaveCards: (cards: FlashcardDraft[], studyNow: boolean) => Promise<void>;
}

const selectCls = 'w-full appearance-none rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 py-3 pr-10 text-sm font-semibold text-[#0E2547] focus:border-[#C9A24E] focus:outline-none dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]';

export function FlashcardThemeGenerator({
  defaultLevel,
  existingItems,
  onSaveCards,
}: FlashcardThemeGeneratorProps) {
  const { generateFlashcardsByTheme } = useAIClient();
  const { getFeatureAvailability, openSetup } = useAIProvider();

  const feature = getFeatureAvailability('themed_flashcards');

  const [source, setSource] = useState<'static' | 'ai'>(feature.enabled ? 'ai' : 'static');
  const [level, setLevel] = useState<CEFRLevel>(defaultLevel);
  const [theme, setTheme] = useState<(typeof FLASHCARD_THEME_OPTIONS)[number]>('At the Bakery');
  const [count, setCount] = useState<(typeof FLASHCARD_CARD_COUNTS)[number]>(10);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const [previewCards, setPreviewCards] = useState<FlashcardDraft[] | null>(null);

  useEffect(() => {
    setLevel(defaultLevel);
  }, [defaultLevel]);

  useEffect(() => {
    if (!feature.enabled && source === 'ai') {
      setSource('static');
    }
  }, [feature.enabled, source]);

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

  const existingWords = useMemo(
    () => existingItems.map((item) => item.word),
    [existingItems],
  );

  const handleGenerate = async (selectedSource: 'static' | 'ai') => {
    if (selectedSource === 'ai' && !feature.enabled) {
      openSetup(feature.setupMode);
      return;
    }

    setSource(selectedSource);
    setLoading(true);
    setError(null);
    setMessage(null);

    try {
      if (selectedSource === 'static') {
        const contentCards = await flashcardRepository.getFlashcards({ level, theme });
        const normalizedExclude = existingWords.map((word) => buildNormalizedWord(word, ''));
        const availableCards = contentCards.filter(
          (card) => !normalizedExclude.includes(buildNormalizedWord(card.word, card.article ?? '')),
        );
        const staticCards = [...availableCards]
          .sort(() => Math.random() - 0.5)
          .slice(0, count);

        if (staticCards.length === 0) {
          setMessage(`No new backend cards found for ${theme} at ${level}.`);
          return;
        }

        const mapped = staticCards.map((card) => convertContentFlashcardToSRSItem(card) as FlashcardDraft);
        setPreviewCards(mapped);

        if (staticCards.length < count) {
          setMessage(`Found ${staticCards.length} cards (requested ${count}).`);
        }
      } else {
        const result = await generateFlashcardsByTheme({ level, theme, count });
        const mapped = result.map((entry) =>
          mapAIFlashcardToDraft(entry, { level, theme, source: 'theme' }),
        );

        const deduped = mapped.filter((entry) => {
          const key = buildDuplicateKey({ word: entry.word, article: entry.article, level: entry.level, theme: entry.theme });
          return !existingKeys.has(key);
        });

        if (deduped.length === 0) {
          setMessage('Everything in this generated pack is already in your deck. Try another theme or level.');
          return;
        }

        setPreviewCards(deduped);
      }
    } catch (generationError) {
      console.error('Generating themed flashcards failed:', generationError);
      setError('Could not generate flashcards right now. Please try again in a moment.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (studyNow: boolean) => {
    if (!previewCards) return;
    setSaving(true);
    setError(null);
    try {
      await onSaveCards(previewCards, studyNow);
      setPreviewCards(null);
      setMessage(`Successfully saved ${previewCards.length} cards.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save cards. Please try again.');
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePreview = (index: number, patch: Partial<FlashcardDraft>) => {
    if (!previewCards) return;
    const next = [...previewCards];
    next[index] = { ...next[index], ...patch };
    setPreviewCards(next);
  };

  const handleRemovePreview = (index: number) => {
    if (!previewCards) return;
    const next = previewCards.filter((_, i) => i !== index);
    if (next.length === 0) {
      setPreviewCards(null);
      setMessage('All cards removed from preview.');
    } else {
      setPreviewCards(next);
    }
  };

  if (previewCards) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setPreviewCards(null)}
            className="flex items-center gap-2 text-sm font-semibold text-[rgba(14,37,71,0.55)] transition-colors hover:text-[#0E2547] dark:text-[rgba(250,246,236,0.55)] dark:hover:text-[#FAF6EC]"
          >
            <ArrowLeft size={16} />
            Back to Options
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => void handleSave(false)}
              disabled={saving}
              className="rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-2 text-xs font-bold text-[rgba(14,37,71,0.70)] transition-colors hover:bg-[#FAF6EC] disabled:opacity-50 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)]"
            >
              {saving ? 'Saving...' : 'Save Deck'}
            </button>
            <button
              onClick={() => void handleSave(true)}
              disabled={saving}
              className="flex items-center gap-2 rounded-full bg-[#0E2547] px-4 py-2 text-xs font-bold text-[#FAF6EC] transition-colors hover:opacity-90 disabled:opacity-50 dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              Save & Study Now
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-[rgba(179,35,42,0.25)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A]">
            {error}
          </div>
        )}

        <FlashcardPreviewList
          cards={previewCards}
          onChange={handleUpdatePreview}
          onRemove={handleRemovePreview}
          readOnly={source === 'static'}
        />
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-4 px-1">
        <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
          Theme Decks
        </h3>
        <div className="h-px flex-1 bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]" />
      </div>

      <div className="space-y-4 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-5 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-serif text-xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">Build a fresh deck</h3>
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
            <WandSparkles size={18} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 sm:col-span-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              Theme
            </span>
            <div className="relative">
              <select
                value={theme}
                onChange={(event) => setTheme(event.target.value as (typeof FLASHCARD_THEME_OPTIONS)[number])}
                className={selectCls}
              >
                {FLASHCARD_THEME_OPTIONS.map((entry) => (
                  <option key={entry} value={entry}>{entry}</option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)]" />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Level</span>
            <div className="relative">
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value as CEFRLevel)}
                className={selectCls}
              >
                {GERMAN_LEVELS.map((entry) => (
                  <option key={entry} value={entry}>{entry}</option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)]" />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Card Count</span>
            <div className="relative">
              <select
                value={count}
                onChange={(event) => setCount(Number(event.target.value) as (typeof FLASHCARD_CARD_COUNTS)[number])}
                className={selectCls}
              >
                {FLASHCARD_CARD_COUNTS.map((entry) => (
                  <option key={entry} value={entry}>{entry} cards</option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[rgba(14,37,71,0.38)]" />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => void handleGenerate('static')}
            disabled={loading || saving}
            className="flex items-center justify-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] transition-colors hover:bg-[#FAF6EC] disabled:opacity-50 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)]"
          >
            {loading && source === 'static' ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Database size={14} />
            )}
            Pre-Generated
          </button>

          <button
            onClick={() => void handleGenerate('ai')}
            disabled={loading || saving}
            className="flex items-center justify-center gap-2 rounded-full bg-[#0E2547] px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] transition-colors hover:opacity-90 disabled:opacity-50 dark:bg-[#C9A24E] dark:text-[#0E2547]"
          >
            {loading && source === 'ai' ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Sparkles size={14} />
            )}
            {feature.enabled ? 'Generate with AI' : 'Add Gemini key'}
          </button>
        </div>

        {message && (
          <div className="rounded-xl border border-[rgba(201,162,78,0.25)] bg-[rgba(201,162,78,0.08)] px-4 py-3 text-sm font-medium text-[#C9A24E]">
            {message}
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-[rgba(179,35,42,0.25)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A]">
            {error}
          </div>
        )}
      </div>
    </section>
  );
}

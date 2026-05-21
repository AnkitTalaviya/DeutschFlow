import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Database, Loader2, Sparkles, WandSparkles, ArrowLeft } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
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

export function FlashcardThemeGenerator({
  defaultLevel,
  existingItems,
  onSaveCards,
}: FlashcardThemeGeneratorProps) {
  const { t } = useTranslation();
  const { generateFlashcardsByTheme } = useAIClient();
  const { getFeatureAvailability, openSetup } = useAIProvider();

  const feature = getFeatureAvailability('themed_flashcards');
  const flashcardToggled = useFeatureToggle('flashcardEnrichment');

  const [source, setSource] = useState<'static' | 'ai'>(feature.enabled ? 'ai' : 'static');
  const [level, setLevel] = useState<CEFRLevel>(defaultLevel);
  const [theme, setTheme] = useState<(typeof FLASHCARD_THEME_OPTIONS)[number]>('At the Bakery');
  const [count, setCount] = useState<(typeof FLASHCARD_CARD_COUNTS)[number]>(10);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [flashcardBlocked, setFlashcardBlocked] = useState(false);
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
    if (selectedSource === 'ai' && !flashcardToggled) {
      setFlashcardBlocked(true);
      return;
    }
    setFlashcardBlocked(false);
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
          setMessage(t('srs.noThemeCards', { theme, level }));
          return;
        }

        const mapped = staticCards.map((card) => convertContentFlashcardToSRSItem(card) as FlashcardDraft);
        setPreviewCards(mapped);

        if (staticCards.length < count) {
          setMessage(t('srs.foundCards', { found: staticCards.length, requested: count }));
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
          setMessage(t('srs.allDupes'));
          return;
        }

        setPreviewCards(deduped);
      }
    } catch (generationError) {
      console.error('Generating themed flashcards failed:', generationError);
      setError(t('srs.genFailed'));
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
      setMessage(t('srs.savedCards', { count: previewCards.length }));
    } catch (e) {
      setError(e instanceof Error ? e.message : t('srs.batchSaveFail'));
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
      setMessage(t('srs.allCardsRemoved'));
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
            className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            {t('srs.backToOptions')}
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => void handleSave(false)}
              disabled={saving}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 disabled:opacity-50"
            >
              {saving ? t('srs.saving') : t('srs.saveDeck')}
            </button>
            <button
              onClick={() => void handleSave(true)}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:bg-indigo-400 dark:disabled:bg-indigo-800"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {t('srs.saveAndStudyNow')}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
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
        <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {t('srs.themeDecks')}
        </h3>
        <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800" />
      </div>

      <div className="space-y-4 rounded-[2rem] border border-slate-100 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 dark:shadow-none">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">{t('srs.buildFreshDeck')}</h3>
          <div className="rounded-2xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-300">
            <WandSparkles size={18} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 sm:col-span-2">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
              {t('srs.filterTheme')}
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
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.filterLevel')}</span>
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
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">{t('srs.cardCount')}</span>
            <div className="relative">
              <select
                value={count}
                onChange={(event) => setCount(Number(event.target.value) as (typeof FLASHCARD_CARD_COUNTS)[number])}
                className="w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 pr-10 text-sm font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {FLASHCARD_CARD_COUNTS.map((entry) => (
                  <option key={entry} value={entry}>
                    {t('srs.cardCountOption', { count: entry })}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => void handleGenerate('static')}
            disabled={loading || saving}
            className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {loading && source === 'static' ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Database size={14} />
            )}
            {t('srs.preGenerated')}
          </button>

          <button
            onClick={() => void handleGenerate('ai')}
            disabled={loading || saving}
            className="flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-indigo-700 disabled:opacity-50 dark:disabled:bg-indigo-800"
          >
            {loading && source === 'ai' ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Sparkles size={14} />
            )}
            {feature.enabled ? t('srs.generateWithAI') : t('srs.addGeminiKey')}
          </button>
        </div>

        {message && (
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-medium text-indigo-700 dark:border-indigo-900/40 dark:bg-indigo-950/30 dark:text-indigo-300">
            {message}
          </div>
        )}

        {flashcardBlocked && (
          <FeatureOffBanner feature="flashcardEnrichment" onEnabled={() => setFlashcardBlocked(false)} />
        )}

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
            {error}
          </div>
        )}
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronDown, Database, Download, Loader2, Sparkles, WandSparkles, ArrowLeft } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { useDeckPdfExport } from '../../hooks/useDeckPdfExport';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
import { FLASHCARD_CARD_COUNTS, FLASHCARD_THEME_OPTIONS, mapAIFlashcardToDraft } from '../../lib/ai/flashcards';
import { flashcardRepository } from '../../lib/content/flashcardRepository';
import { convertContentFlashcardToSRSItem } from '../../lib/flashcards/contentDeck';
import { draftToExportCard } from '../../lib/flashcards/pdfExport';
import { buildDuplicateKey, buildNormalizedWord } from '../../lib/srs/defaults';
import type { CEFRLevel, FlashcardDraft, SRSItem } from '../../types';
import { FLASHCARD_THEMES } from '../../data/themes';
import { FLASHCARD_THEME_KEY, takeHandoff } from '../../lib/search/keys';
import { FlashcardPreviewList } from './FlashcardPreviewList';
import { FlashcardThemePicker } from './FlashcardThemePicker';

interface FlashcardThemeGeneratorProps {
  defaultLevel: CEFRLevel;
  existingItems: SRSItem[];
  onSaveCards: (cards: FlashcardDraft[], studyNow: boolean) => Promise<void>;
}

const ANY_LEVEL = 'ANY' as const;
const ALL_CARDS = 'ALL' as const;
type LevelChoice = CEFRLevel | typeof ANY_LEVEL;
type CountChoice = (typeof FLASHCARD_CARD_COUNTS)[number] | typeof ALL_CARDS;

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
  // 'ANY' = random/any CEFR level (pulls the whole theme across levels).
  const [level, setLevel] = useState<LevelChoice>(defaultLevel);
  // A search result can name the deck to study. Read once and cleared, so
  // returning here by any other route does not reopen the searched deck.
  const [theme, setTheme] = useState<string>(() => {
    const wanted = takeHandoff(FLASHCARD_THEME_KEY);
    if (wanted && FLASHCARD_THEME_OPTIONS.includes(wanted)) return wanted;
    return FLASHCARD_THEME_OPTIONS[0] ?? 'Bakery';
  });
  // 'ALL' = the complete theme (every card), instead of a fixed 5/10/15/20.
  const [count, setCount] = useState<CountChoice>(10);
  // Curated decks are authored in a deliberate order — the Vorsilben deck, for
  // instance, puts every verb built on one stem next to its siblings so
  // eintragen, vortragen and beitragen are learned together. Shuffling by
  // default threw that away, so deck order is now the default and randomising
  // is an explicit choice.
  const [order, setOrder] = useState<'deck' | 'random'>('deck');

  const [pickerOpen, setPickerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [flashcardBlocked, setFlashcardBlocked] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const [previewCards, setPreviewCards] = useState<FlashcardDraft[] | null>(null);

  const { exporting: pdfExporting, error: pdfError, exportPdf } = useDeckPdfExport();

  const handleExportPdf = () => {
    if (!previewCards) return;
    const levelLabel = level === ANY_LEVEL ? t('srs.anyLevel') : level;
    void exportPdf({
      title: theme,
      subtitle: levelLabel,
      facts: [levelLabel, source === 'static' ? t('srs.themePicker.deck') : t('srs.pdf.aiDeck')],
      cards: previewCards.map(draftToExportCard),
    });
  };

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
        // 'Any level' pulls the entire theme across all CEFR levels (static
        // decks only); a specific level keeps the existing repo path (incl. the
        // backend fallback for levels with no bundled data).
        const contentCards = level === ANY_LEVEL
          ? await flashcardRepository.getFlashcardsForTheme(theme)
          : await flashcardRepository.getFlashcards({ level, theme });
        // Only a genuinely empty theme/level is a dead end.
        if (contentCards.length === 0) {
          setMessage(t('srs.noThemeCards', { theme, level: level === ANY_LEVEL ? t('srs.anyLevel') : level }));
          return;
        }

        const normalizedExclude = existingWords.map((word) => buildNormalizedWord(word, ''));
        const unseenCards = contentCards.filter(
          (card) => !normalizedExclude.includes(buildNormalizedWord(card.word, card.article ?? '')),
        );

        // Prefer cards the user doesn't have yet — but once a deck has been
        // saved, every card is "seen", and filtering them all out used to leave
        // nothing and bail with an error. Reopening a saved deck must still open
        // it, so fall back to the full theme and just say nothing is new.
        // Re-saving is safe: bulkAddCards dedupes against the existing deck.
        const alreadySavedWholeDeck = unseenCards.length === 0;
        const pool = alreadySavedWholeDeck ? contentCards : unseenCards;

        // sort(() => Math.random() - 0.5) is not a uniform shuffle — it biases
        // toward the original order. Fisher-Yates is, and costs nothing here.
        const ordered = [...pool];
        if (order === 'random') {
          for (let i = ordered.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [ordered[i], ordered[j]] = [ordered[j], ordered[i]];
          }
        }
        // 'All cards' keeps the complete theme; otherwise cap at the chosen count.
        const staticCards = count === ALL_CARDS ? ordered : ordered.slice(0, count);

        const mapped = staticCards.map((card) => convertContentFlashcardToSRSItem(card) as FlashcardDraft);
        setPreviewCards(mapped);

        if (alreadySavedWholeDeck) {
          setMessage(t('srs.themeAlreadySaved'));
        } else if (count !== ALL_CARDS && staticCards.length < count) {
          setMessage(t('srs.foundCards', { found: staticCards.length, requested: count }));
        }
      } else {
        // AI can't produce "any level / all cards" literally — resolve to a
        // concrete level and a sensible upper bound.
        const aiLevel: CEFRLevel = level === ANY_LEVEL ? defaultLevel : level;
        const aiCount = count === ALL_CARDS ? 20 : count;
        const result = await generateFlashcardsByTheme({ level: aiLevel, theme, count: aiCount });
        const mapped = result.map((entry) =>
          mapAIFlashcardToDraft(entry, { level: aiLevel, theme, source: 'theme' }),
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
            className="flex items-center gap-2 text-sm font-semibold text-df-tx3 hover:text-df-tx dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            {t('srs.backToOptions')}
          </button>
          <div className="flex gap-2">
            <button
              onClick={handleExportPdf}
              disabled={pdfExporting}
              aria-label={t('srs.pdf.downloadDeck')}
              title={t('srs.pdf.downloadDeck')}
              className="flex items-center gap-2 rounded-xl border border-df-line px-3 py-2 text-xs font-bold text-df-tx2 hover:bg-df-s3 disabled:opacity-50"
            >
              {pdfExporting ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
              <span className="hidden sm:inline">{t('srs.pdf.download')}</span>
            </button>
            <button
              onClick={() => void handleSave(false)}
              disabled={saving}
              className="rounded-xl border border-df-line px-4 py-2 text-xs font-bold text-df-tx2 hover:bg-df-s3 disabled:opacity-50"
            >
              {saving ? t('srs.saving') : t('srs.saveDeck')}
            </button>
            <button
              onClick={() => void handleSave(true)}
              disabled={saving}
              className="flex items-center gap-2 rounded-xl bg-df-coral px-4 py-2 text-xs font-bold text-white hover:bg-df-coral-dim disabled:bg-df-coral/10 dark:disabled:bg-df-coral/10"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Sparkles size={14} />}
              {t('srs.saveAndStudyNow')}
            </button>
          </div>
        </div>

        {(error || pdfError) && (
          <div className="rounded-2xl border border-df-rose/25 bg-df-rose/10 px-4 py-3 text-sm font-medium text-df-rose">
            {error ?? pdfError}
          </div>
        )}

        {message && (
          <div className="rounded-2xl border border-df-coral/25 bg-df-coral/10 px-4 py-3 text-sm font-medium text-df-coral">
            {message}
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
        <h3 className="shrink-0 text-[10px] font-bold uppercase tracking-widest text-df-tx4">
          {t('srs.themeDecks')}
        </h3>
        <div className="h-px flex-1 bg-df-s2" />
      </div>

      {/* bg-white/90 used to sit alongside bg-df-s1/95 here. Which one won was
          down to Tailwind's output order, and bg-white won — so in dark mode
          this card rendered near-white text (--color-df-tx #F4F4F7) on a white
          background and was unreadable. The token handles every theme. */}
      <div className="space-y-4 rounded-[2rem] border border-df-line bg-df-s1/95 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)] backdrop-blur dark:shadow-none">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-black tracking-tight text-df-tx">{t('srs.buildFreshDeck')}</h3>
          <div className="rounded-2xl bg-df-coral/10 p-3 text-df-coral">
            <WandSparkles size={18} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">
              {t('srs.filterTheme')}
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="flex w-full items-center justify-between gap-2 rounded-2xl border border-df-line bg-df-s2 px-4 py-3 text-left text-sm font-semibold text-df-tx transition-colors hover:border-df-coral focus:border-df-coral focus:outline-none dark:hover:border-df-coral/50"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="truncate">{theme}</span>
                {FLASHCARD_THEMES.find((th) => th.label === theme)?.curated && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-df-mint/10 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-wide text-df-mint">
                    <Database size={9} /> {t('srs.themePicker.deck')}
                  </span>
                )}
              </span>
              <ChevronDown size={16} className="shrink-0 text-df-tx4" />
            </button>
          </div>
          <FlashcardThemePicker
            open={pickerOpen}
            value={theme}
            onSelect={setTheme}
            onClose={() => setPickerOpen(false)}
          />

          <label className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('srs.filterLevel')}</span>
            <div className="relative">
              <select
                value={level}
                onChange={(event) => setLevel(event.target.value as LevelChoice)}
                className="w-full appearance-none rounded-2xl border border-df-line bg-df-s2 px-4 py-3 pr-10 text-sm font-semibold text-df-tx focus:border-df-coral focus:outline-none"
              >
                <option value={ANY_LEVEL}>{t('srs.anyLevel')}</option>
                {GERMAN_LEVELS.map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-df-tx4" />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('srs.cardCount')}</span>
            <div className="relative">
              <select
                value={count}
                onChange={(event) => {
                  const value = event.target.value;
                  setCount(value === ALL_CARDS ? ALL_CARDS : (Number(value) as (typeof FLASHCARD_CARD_COUNTS)[number]));
                }}
                className="w-full appearance-none rounded-2xl border border-df-line bg-df-s2 px-4 py-3 pr-10 text-sm font-semibold text-df-tx focus:border-df-coral focus:outline-none"
              >
                {FLASHCARD_CARD_COUNTS.map((entry) => (
                  <option key={entry} value={entry}>
                    {t('srs.cardCountOption', { count: entry })}
                  </option>
                ))}
                <option value={ALL_CARDS}>{t('srs.allCards')}</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-df-tx4" />
            </div>
          </label>

          <label className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-df-tx4">{t('srs.cardOrder')}</span>
            <div className="relative">
              <select
                value={order}
                onChange={(event) => setOrder(event.target.value as 'deck' | 'random')}
                className="w-full appearance-none rounded-2xl border border-df-line bg-df-s2 px-4 py-3 pr-10 text-sm font-semibold text-df-tx focus:border-df-coral focus:outline-none"
              >
                <option value="deck">{t('srs.cardOrderDeck')}</option>
                <option value="random">{t('srs.cardOrderRandom')}</option>
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-df-tx4" />
            </div>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => void handleGenerate('static')}
            disabled={loading || saving}
            className="flex items-center justify-center gap-2 rounded-2xl border border-df-line px-4 py-3 text-[10px] font-black uppercase tracking-widest text-df-tx2 transition-colors hover:bg-df-s2 disabled:opacity-50 bg-df-s1"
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
            className="flex items-center justify-center gap-2 rounded-2xl bg-df-coral px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white transition-colors hover:bg-df-coral-dim disabled:opacity-50 dark:disabled:bg-df-coral/10"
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
          <div className="rounded-2xl border border-df-coral/25 bg-df-coral/10 px-4 py-3 text-sm font-medium text-df-coral">
            {message}
          </div>
        )}

        {flashcardBlocked && (
          <FeatureOffBanner feature="flashcardEnrichment" onEnabled={() => setFlashcardBlocked(false)} />
        )}

        {error && (
          <div className="rounded-2xl border border-df-rose/25 bg-df-rose/10 px-4 py-3 text-sm font-medium text-df-rose">
            {error}
          </div>
        )}
      </div>
    </section>
  );
}

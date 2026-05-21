import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Bot, Loader2, Search, Sparkles, Star, Wand2, X } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
import { useFeatureToggle } from '../../hooks/useAIFeatureToggles';
import { FeatureOffBanner } from '../billing/FeatureOffBanner';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { cn } from '../../lib/utils';
import { mapAIFlashcardToDraft, mapLookupResultToDraft } from '../../lib/ai/flashcards';
import { languageService } from '../../services/language';
import type { FlashcardDraft, FlashcardPartOfSpeech } from '../../types';

const PARTS_OF_SPEECH: FlashcardPartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'other'];

interface FlashcardCreateModalProps {
  open: boolean;
  title: string;
  submitLabel: string;
  initialDraft: FlashcardDraft;
  onClose: () => void;
  onSave: (draft: FlashcardDraft) => Promise<void>;
}

const EMPTY_DRAFT: FlashcardDraft = {
  word: '',
  translation: '',
  article: '',
  gender: '',
  partOfSpeech: 'other',
  pronunciation: '',
  examples: [{ de: '', en: '' }, { de: '', en: '' }],
  theme: '',
  tags: [],
  notes: '',
  isStarred: false,
  source: 'custom',
};

export function FlashcardCreateModal({
  open,
  title,
  submitLabel,
  initialDraft,
  onClose,
  onSave,
}: FlashcardCreateModalProps) {
  const { getFeatureAvailability, openSetup } = useAIProvider();
  const { enrichFlashcard } = useAIClient();
  const [form, setForm] = useState<FlashcardDraft>(initialDraft);
  const [saving, setSaving] = useState(false);
  const [autofilling, setAutofilling] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [flashcardBlocked, setFlashcardBlocked] = useState(false);

  const { t } = useTranslation();
  const autofillFeature = getFeatureAvailability('flashcard_enrichment');
  const flashcardToggled = useFeatureToggle('flashcardEnrichment');
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) {
      return;
    }

    setForm({
      ...EMPTY_DRAFT,
      ...initialDraft,
      examples:
        initialDraft.examples && initialDraft.examples.length > 0
          ? [...initialDraft.examples, { de: '', en: '' }].slice(0, 2)
          : EMPTY_DRAFT.examples,
    });
    setFeedback(null);
    setError(null);
  }, [initialDraft, open]);

  const mergeDraft = (nextDraft: FlashcardDraft) => {
    setForm((current) => ({
      ...current,
      ...nextDraft,
      level: nextDraft.level ?? current.level,
      theme: current.theme || nextDraft.theme,
      tags: current.tags && current.tags.length > 0 ? current.tags : nextDraft.tags,
      notes: current.notes,
      isStarred: current.isStarred ?? nextDraft.isStarred,
      examples:
        nextDraft.examples && nextDraft.examples.length > 0
          ? [...nextDraft.examples, { de: '', en: '' }].slice(0, 2)
          : current.examples,
    }));
  };

  const handleDictionaryFill = async () => {
    const word = form.word.trim();
    if (!word) {
      return;
    }

    setAutofilling(true);
    setFeedback(null);
    setError(null);

    try {
      const lookup = await languageService.lookupWord({
        word,
        sourceLang: 'de',
        targetLang: 'en',
      });
      mergeDraft(
        mapLookupResultToDraft(lookup, {
          level: form.level,
          theme: form.theme,
          isStarred: form.isStarred,
          source: form.source ?? 'custom',
        }),
      );
      setFeedback(t('srs.dictFillOk'));
    } catch (autofillError) {
      console.error('Dictionary flashcard fill failed:', autofillError);
      setError(t('srs.dictFillFail'));
    } finally {
      setAutofilling(false);
    }
  };

  const handleAIGenerate = async () => {
    const word = form.word.trim();
    if (!word) {
      return;
    }

    if (!flashcardToggled) {
      setFlashcardBlocked(true);
      return;
    }
    setFlashcardBlocked(false);

    setAutofilling(true);
    setFeedback(null);
    setError(null);

    if (!autofillFeature.enabled) {
      setAutofilling(false);
      setError(t('srs.needGeminiKey'));
      return;
    }

    try {
      const result = await enrichFlashcard({
        word,
        level: form.level ?? initialDraft.level ?? 'A1',
      });
      mergeDraft(
        mapAIFlashcardToDraft(result, {
          level: form.level,
          theme: form.theme,
          isStarred: form.isStarred,
          source: form.source ?? 'custom',
        }),
      );
      setFeedback(t('srs.aiFillOk'));
    } catch (autofillError) {
      console.error('AI flashcard generation failed:', autofillError);

      try {
        const lookup = await languageService.lookupWord({
          word,
          sourceLang: 'de',
          targetLang: 'en',
        });
        mergeDraft(
          mapLookupResultToDraft(lookup, {
            level: form.level,
            theme: form.theme,
            isStarred: form.isStarred,
            source: form.source ?? 'custom',
          }),
        );
        setFeedback(t('srs.aiFallback'));
      } catch {
        setError(t('srs.aiFillFail'));
      }
    } finally {
      setAutofilling(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);

    try {
      await onSave({
        ...form,
        tags: form.tags ?? [],
      });
      onClose();
    } catch (saveError) {
      console.error('Saving flashcard failed:', saveError);
      setError(t('srs.saveFail'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-all',
        open ? 'pointer-events-auto bg-slate-950/45' : 'pointer-events-none bg-transparent',
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 max-h-[92vh] overflow-y-auto rounded-t-[2rem] border border-slate-200 bg-white p-5 shadow-2xl transition-transform dark:border-slate-800 dark:bg-slate-950',
          open ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-indigo-500 dark:text-indigo-300">{t('srs.flashcardStudio')}</p>
            <h2 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-white">{title}</h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500 dark:text-slate-400">
              {t('srs.flashcardStudioDesc')}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-2xl bg-slate-100 p-3 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
            aria-label="Close flashcard modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white p-3 text-indigo-600 shadow-sm dark:bg-slate-800 dark:text-indigo-300">
                  {autofillFeature.enabled ? <Sparkles size={18} /> : <Bot size={18} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {autofillFeature.enabled ? t('srs.aiReady') : t('srs.manualMode')}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {autofillFeature.enabled ? t('srs.aiReadyDesc') : t('srs.manualModeDesc')}
                  </p>
                </div>
              </div>
              {!autofillFeature.enabled && (
                <button
                  onClick={() => openSetup(autofillFeature.setupMode)}
                  className="rounded-2xl bg-slate-900 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white dark:bg-white dark:text-slate-900"
                >
                  {t('srs.connectAI')}
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.germanWord')}</span>
              <div className="flex gap-2">
                <input
                  value={form.word}
                  onChange={(event) => setForm((current) => ({ ...current, word: event.target.value }))}
                  placeholder="e.g. der Termin verschieben"
                  className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
            </label>
            <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row">
              <button
                onClick={() => void handleAIGenerate()}
                disabled={autofilling || !form.word.trim()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-white shadow-lg shadow-indigo-200 transition-transform hover:-translate-y-0.5 disabled:bg-slate-300 disabled:shadow-none dark:shadow-none dark:disabled:bg-slate-700"
              >
                {autofilling ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                {t('srs.generateWithAI')}
              </button>
              <button
                onClick={() => void handleDictionaryFill()}
                disabled={autofilling || !form.word.trim()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-[10px] font-black uppercase tracking-widest text-slate-700 transition-colors hover:bg-slate-50 disabled:border-slate-200 disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:disabled:text-slate-500"
              >
                <Search size={16} />
                {t('srs.useFreeSources')}
              </button>
            </div>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.translation')}</span>
              <input
                value={form.translation}
                onChange={(event) => setForm((current) => ({ ...current, translation: event.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.pronunciation')}</span>
              <input
                value={form.pronunciation ?? ''}
                onChange={(event) => setForm((current) => ({ ...current, pronunciation: event.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.articleGender')}</span>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.article ?? ''}
                  onChange={(event) => setForm((current) => ({ ...current, article: event.target.value as FlashcardDraft['article'] }))}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <option value="">{t('srs.none')}</option>
                  <option value="der">der</option>
                  <option value="die">die</option>
                  <option value="das">das</option>
                </select>
                <select
                  value={form.gender ?? ''}
                  onChange={(event) => setForm((current) => ({ ...current, gender: event.target.value as FlashcardDraft['gender'] }))}
                  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <option value="">{t('srs.none')}</option>
                  <option value="masculine">masculine</option>
                  <option value="feminine">feminine</option>
                  <option value="neuter">neuter</option>
                </select>
              </div>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.partOfSpeech')}</span>
              <select
                value={form.partOfSpeech ?? 'other'}
                onChange={(event) => setForm((current) => ({ ...current, partOfSpeech: event.target.value as FlashcardPartOfSpeech }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {PARTS_OF_SPEECH.map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.theme')}</span>
              <input
                value={form.theme ?? ''}
                onChange={(event) => setForm((current) => ({ ...current, theme: event.target.value }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.level')}</span>
              <select
                value={form.level ?? initialDraft.level ?? 'A1'}
                onChange={(event) => setForm((current) => ({ ...current, level: event.target.value as FlashcardDraft['level'] }))}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {GERMAN_LEVELS.map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.tags')}</span>
              <input
                value={Array.isArray(form.tags) ? form.tags.join(', ') : ''}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    tags: event.target.value.split(',').map((value) => value.trim()).filter(Boolean),
                  }))
                }
                placeholder="travel, exam, work"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>

            {[0, 1].map((exampleIndex) => (
              <div key={exampleIndex} className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.exampleDE', { n: exampleIndex + 1 })}</span>
                  <textarea
                    rows={2}
                    value={form.examples?.[exampleIndex]?.de ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(form.examples ?? [{ de: '', en: '' }, { de: '', en: '' }])];
                      nextExamples[exampleIndex] = {
                        de: event.target.value,
                        en: nextExamples[exampleIndex]?.en ?? '',
                      };
                      setForm((current) => ({ ...current, examples: nextExamples }));
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.exampleEN', { n: exampleIndex + 1 })}</span>
                  <textarea
                    rows={2}
                    value={form.examples?.[exampleIndex]?.en ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(form.examples ?? [{ de: '', en: '' }, { de: '', en: '' }])];
                      nextExamples[exampleIndex] = {
                        de: nextExamples[exampleIndex]?.de ?? '',
                        en: event.target.value,
                      };
                      setForm((current) => ({ ...current, examples: nextExamples }));
                    }}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  />
                </label>
              </div>
            ))}

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{t('srs.noteLabel')}</span>
              <textarea
                rows={2}
                value={form.notes ?? ''}
                onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                placeholder={t('srs.notePlaceholder')}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
            </label>
          </div>

          <button
            onClick={() => setForm((current) => ({ ...current, isStarred: !current.isStarred }))}
            className={cn(
              'inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-[10px] font-black uppercase tracking-widest transition-colors',
              form.isStarred
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400',
            )}
          >
            <Star size={16} fill={form.isStarred ? 'currentColor' : 'none'} />
            {form.isStarred ? t('srs.starred') : t('srs.starThisCard')}
          </button>

          {feedback && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/30 dark:text-emerald-300">
              {feedback}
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

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-[10px] font-black uppercase tracking-widest text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {t('srs.cancel')}
            </button>
            <button
              onClick={() => void handleSave()}
              disabled={saving || !form.word.trim() || !form.translation.trim()}
              className="flex-1 rounded-2xl bg-indigo-600 px-4 py-4 text-[10px] font-black uppercase tracking-widest text-white disabled:bg-slate-300 dark:disabled:bg-slate-700"
            >
              {saving ? 'Saving...' : submitLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

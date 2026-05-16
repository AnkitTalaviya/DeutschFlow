import { useEffect, useState } from 'react';
import { Bot, Loader2, Search, Sparkles, Star, Wand2, X } from 'lucide-react';

import { GERMAN_LEVELS } from '../../constants';
import { useAIClient } from '../../hooks/useAIClient';
import { useAIProvider } from '../../hooks/useAIProvider';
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

  const autofillFeature = getFeatureAvailability('flashcard_enrichment');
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
      setFeedback('Filled what I could from public dictionary sources. You can finish the rest manually.');
    } catch (autofillError) {
      console.error('Dictionary flashcard fill failed:', autofillError);
      setError('I could not fill this card from public sources right now. You can still create it manually.');
    } finally {
      setAutofilling(false);
    }
  };

  const handleAIGenerate = async () => {
    const word = form.word.trim();
    if (!word) {
      return;
    }

    setAutofilling(true);
    setFeedback(null);
    setError(null);

    if (!autofillFeature.enabled) {
      setAutofilling(false);
      setError('Add a Gemini API key to generate flashcard details.');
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
      setFeedback('Generated translation, pronunciation, grammar info, examples, and level details with Gemini.');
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
        setFeedback('AI was unavailable, so I filled what I could from public dictionary sources.');
      } catch {
        setError('I could not generate flashcard details right now. You can still create the card manually.');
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
      setError('Could not save this flashcard right now.');
    } finally {
      setSaving(false);
    }
  };

  const inputCls = 'w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 py-3 font-semibold text-[#0E2547] focus:border-[#C9A24E] focus:outline-none dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]';

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition-all',
        open ? 'pointer-events-auto bg-[#0E2547]/50 backdrop-blur-sm' : 'pointer-events-none bg-transparent',
      )}
      aria-hidden={!open}
    >
      <div className="absolute inset-0" onClick={onClose} />
      <div
        className={cn(
          'absolute bottom-0 left-0 right-0 max-h-[92vh] overflow-y-auto rounded-t-3xl border border-[rgba(14,37,71,0.10)] bg-white p-5 shadow-2xl transition-transform dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]',
          open ? 'translate-y-0' : 'translate-y-full',
        )}
      >
        {/* Drag handle */}
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]" />

        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C9A24E]">Flashcard Studio</p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">{title}</h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[rgba(14,37,71,0.70)] dark:text-[rgba(250,246,236,0.70)]">
              Start with a German word or phrase, then generate details or edit everything by hand.
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]"
            aria-label="Close flashcard modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[rgba(250,246,236,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(201,162,78,0.30)] text-[#C9A24E]">
                  {autofillFeature.enabled ? <Sparkles size={18} /> : <Bot size={18} />}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#0E2547] dark:text-[#FAF6EC]">
                    {autofillFeature.enabled ? 'Generate with AI is ready' : 'Manual mode still works'}
                  </p>
                  <p className="text-xs text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    {autofillFeature.enabled
                      ? 'Use Gemini to fill translation, pronunciation, CEFR level, and example sentences.'
                      : 'Add a Gemini API key to generate flashcard details, or use free dictionary data and finish manually.'}
                  </p>
                </div>
              </div>
              {!autofillFeature.enabled && (
                <button
                  onClick={() => openSetup(autofillFeature.setupMode)}
                  className="rounded-full bg-[#0E2547] px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]"
                >
                  Connect AI
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">German Word Or Phrase</span>
              <div className="flex gap-2">
                <input
                  value={form.word}
                  onChange={(event) => setForm((current) => ({ ...current, word: event.target.value }))}
                  placeholder="e.g. der Termin verschieben"
                  className={inputCls}
                />
              </div>
            </label>
            <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row">
              <button
                onClick={() => void handleAIGenerate()}
                disabled={autofilling || !form.word.trim()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0E2547] px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] transition-transform hover:-translate-y-0.5 disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547]"
              >
                {autofilling ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                Generate with AI
              </button>
              <button
                onClick={() => void handleDictionaryFill()}
                disabled={autofilling || !form.word.trim()}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[rgba(14,37,71,0.15)] bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-widest text-[#0E2547] transition-colors hover:bg-[#FAF6EC] disabled:opacity-40 dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]"
              >
                <Search size={16} />
                Use Free Sources
              </button>
            </div>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Translation</span>
              <input value={form.translation} onChange={(event) => setForm((current) => ({ ...current, translation: event.target.value }))} className={inputCls} />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Pronunciation</span>
              <input value={form.pronunciation ?? ''} onChange={(event) => setForm((current) => ({ ...current, pronunciation: event.target.value }))} className={inputCls} />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Article / Gender</span>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={form.article ?? ''}
                  onChange={(event) => setForm((current) => ({ ...current, article: event.target.value as FlashcardDraft['article'] }))}
                  className={inputCls}
                >
                  <option value="">None</option>
                  <option value="der">der</option>
                  <option value="die">die</option>
                  <option value="das">das</option>
                </select>
                <select
                  value={form.gender ?? ''}
                  onChange={(event) => setForm((current) => ({ ...current, gender: event.target.value as FlashcardDraft['gender'] }))}
                  className={inputCls}
                >
                  <option value="">None</option>
                  <option value="masculine">masculine</option>
                  <option value="feminine">feminine</option>
                  <option value="neuter">neuter</option>
                </select>
              </div>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Part Of Speech</span>
              <select
                value={form.partOfSpeech ?? 'other'}
                onChange={(event) => setForm((current) => ({ ...current, partOfSpeech: event.target.value as FlashcardPartOfSpeech }))}
                className={inputCls}
              >
                {PARTS_OF_SPEECH.map((entry) => (
                  <option key={entry} value={entry}>{entry}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Theme</span>
              <input value={form.theme ?? ''} onChange={(event) => setForm((current) => ({ ...current, theme: event.target.value }))} className={inputCls} />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Level</span>
              <select
                value={form.level ?? initialDraft.level ?? 'A1'}
                onChange={(event) => setForm((current) => ({ ...current, level: event.target.value as FlashcardDraft['level'] }))}
                className={inputCls}
              >
                {GERMAN_LEVELS.map((entry) => (
                  <option key={entry} value={entry}>{entry}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Tags</span>
              <input
                value={Array.isArray(form.tags) ? form.tags.join(', ') : ''}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    tags: event.target.value.split(',').map((value) => value.trim()).filter(Boolean),
                  }))
                }
                placeholder="travel, exam, work"
                className={inputCls}
              />
            </label>

            {[0, 1].map((exampleIndex) => (
              <div key={exampleIndex} className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Example {exampleIndex + 1} (DE)</span>
                  <textarea
                    rows={2}
                    value={form.examples?.[exampleIndex]?.de ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(form.examples ?? [{ de: '', en: '' }, { de: '', en: '' }])];
                      nextExamples[exampleIndex] = { de: event.target.value, en: nextExamples[exampleIndex]?.en ?? '' };
                      setForm((current) => ({ ...current, examples: nextExamples }));
                    }}
                    className={inputCls}
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Example {exampleIndex + 1} (EN)</span>
                  <textarea
                    rows={2}
                    value={form.examples?.[exampleIndex]?.en ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(form.examples ?? [{ de: '', en: '' }, { de: '', en: '' }])];
                      nextExamples[exampleIndex] = { de: nextExamples[exampleIndex]?.de ?? '', en: event.target.value };
                      setForm((current) => ({ ...current, examples: nextExamples }));
                    }}
                    className={inputCls}
                  />
                </label>
              </div>
            ))}

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Note</span>
              <textarea
                rows={2}
                value={form.notes ?? ''}
                onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
                placeholder="Optional note for future reviews"
                className={inputCls}
              />
            </label>
          </div>

          <button
            onClick={() => setForm((current) => ({ ...current, isStarred: !current.isStarred }))}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[10px] font-bold uppercase tracking-widest transition-colors',
              form.isStarred
                ? 'bg-[rgba(201,162,78,0.15)] text-[#C9A24E]'
                : 'border border-[rgba(14,37,71,0.10)] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:text-[rgba(250,246,236,0.55)]',
            )}
          >
            <Star size={16} fill={form.isStarred ? 'currentColor' : 'none'} />
            {form.isStarred ? 'Starred' : 'Star this card'}
          </button>

          {feedback && (
            <div className="rounded-xl border border-[rgba(59,122,77,0.25)] bg-[rgba(59,122,77,0.08)] px-4 py-3 text-sm font-medium text-[#3B7A4D] dark:border-[rgba(59,122,77,0.20)] dark:text-[rgba(59,122,77,0.90)]">
              {feedback}
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-[rgba(179,35,42,0.25)] bg-[rgba(179,35,42,0.08)] px-4 py-3 text-sm font-medium text-[#B3232A] dark:border-[rgba(179,35,42,0.20)]">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-full border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 py-3.5 text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.70)] dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[rgba(250,246,236,0.70)]"
            >
              Cancel
            </button>
            <button
              onClick={() => void handleSave()}
              disabled={saving || !form.word.trim() || !form.translation.trim()}
              className="flex-1 rounded-full bg-[#0E2547] px-4 py-3.5 text-[10px] font-bold uppercase tracking-widest text-[#FAF6EC] disabled:opacity-40 dark:bg-[#C9A24E] dark:text-[#0E2547]"
            >
              {saving ? 'Saving...' : submitLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

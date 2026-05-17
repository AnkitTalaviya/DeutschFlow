import { useTranslation } from 'react-i18next';
import { GripVertical, Trash2 } from 'lucide-react';

import type { FlashcardDraft, FlashcardPartOfSpeech } from '../../types';

const PARTS_OF_SPEECH: FlashcardPartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'other'];

interface FlashcardPreviewListProps {
  cards: FlashcardDraft[];
  onChange: (index: number, patch: Partial<FlashcardDraft>) => void;
  onRemove: (index: number) => void;
  readOnly?: boolean;
}

export function FlashcardPreviewList({ cards, onChange, onRemove, readOnly = false }: FlashcardPreviewListProps) {
  const { t } = useTranslation();
  if (cards.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {cards.map((card, index) => (
        <div
          key={`${card.word}-${index}`}
          className="rounded-3xl border border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-slate-100 p-2 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                <GripVertical size={14} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                  {t('srs.preview', { n: index + 1 })}
                </p>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {t('srs.previewHint')}
                </p>
              </div>
            </div>
            <button
              onClick={() => onRemove(index)}
              className="rounded-xl bg-rose-50 p-2 text-rose-500 transition-colors hover:bg-rose-100 dark:bg-rose-950/30 dark:text-rose-300"
              aria-label={`Remove generated card ${card.word}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t('common.german')}
              </span>
              <input
                disabled={readOnly}
                value={card.word}
                onChange={(event) => onChange(index, { word: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t('common.english')}
              </span>
              <input
                disabled={readOnly}
                value={card.translation}
                onChange={(event) => onChange(index, { translation: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t('srs.article')}
              </span>
              <select
                disabled={readOnly}
                value={card.article ?? ''}
                onChange={(event) => onChange(index, { article: event.target.value as FlashcardDraft['article'] })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                <option value="">{t('srs.none')}</option>
                <option value="der">der</option>
                <option value="die">die</option>
                <option value="das">das</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t('srs.filterPartOfSpeech')}
              </span>
              <select
                disabled={readOnly}
                value={card.partOfSpeech ?? 'other'}
                onChange={(event) =>
                  onChange(index, { partOfSpeech: event.target.value as FlashcardPartOfSpeech })
                }
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              >
                {PARTS_OF_SPEECH.map((entry) => (
                  <option key={entry} value={entry}>
                    {t(`srs.pos_${entry}`, { defaultValue: entry })}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {t('srs.pronunciation')}
              </span>
              <input
                disabled={readOnly}
                value={card.pronunciation ?? ''}
                onChange={(event) => onChange(index, { pronunciation: event.target.value })}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              />
            </label>

            {[0, 1].map((exampleIndex) => (
              <div key={exampleIndex} className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {t('srs.exampleDE', { n: exampleIndex + 1 })}
                  </span>
                  <textarea
                    disabled={readOnly}
                    value={card.examples?.[exampleIndex]?.de ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(card.examples ?? [])];
                      nextExamples[exampleIndex] = {
                        de: event.target.value,
                        en: nextExamples[exampleIndex]?.en ?? '',
                      };
                      onChange(index, { examples: nextExamples });
                    }}
                    rows={2}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                    {t('srs.exampleEN', { n: exampleIndex + 1 })}
                  </span>
                  <textarea
                    disabled={readOnly}
                    value={card.examples?.[exampleIndex]?.en ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(card.examples ?? [])];
                      nextExamples[exampleIndex] = {
                        de: nextExamples[exampleIndex]?.de ?? '',
                        en: event.target.value,
                      };
                      onChange(index, { examples: nextExamples });
                    }}
                    rows={2}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />
                </label>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

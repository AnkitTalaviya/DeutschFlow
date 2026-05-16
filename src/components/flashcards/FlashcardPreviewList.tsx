import { GripVertical, Trash2 } from 'lucide-react';

import type { FlashcardDraft, FlashcardPartOfSpeech } from '../../types';

const PARTS_OF_SPEECH: FlashcardPartOfSpeech[] = ['noun', 'verb', 'adjective', 'adverb', 'phrase', 'other'];

interface FlashcardPreviewListProps {
  cards: FlashcardDraft[];
  onChange: (index: number, patch: Partial<FlashcardDraft>) => void;
  onRemove: (index: number) => void;
  readOnly?: boolean;
}

const inputCls = 'w-full rounded-xl border border-[rgba(14,37,71,0.15)] bg-[#FAF6EC] px-4 py-3 font-semibold text-[#0E2547] focus:border-[#C9A24E] focus:outline-none dark:border-[rgba(250,246,236,0.15)] dark:bg-[rgba(250,246,236,0.05)] dark:text-[#FAF6EC]';

export function FlashcardPreviewList({ cards, onChange, onRemove, readOnly = false }: FlashcardPreviewListProps) {
  if (cards.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      {cards.map((card, index) => (
        <div
          key={`${card.word}-${index}`}
          className="rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-4 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-[rgba(14,37,71,0.06)] p-2 text-[rgba(14,37,71,0.38)] dark:bg-[rgba(250,246,236,0.06)] dark:text-[rgba(250,246,236,0.38)]">
                <GripVertical size={14} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  Preview {index + 1}
                </p>
                <p className="text-sm font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  Edit anything before it goes into your SRS deck.
                </p>
              </div>
            </div>
            <button
              onClick={() => onRemove(index)}
              className="rounded-full border border-[rgba(179,35,42,0.20)] bg-[rgba(179,35,42,0.08)] p-2 text-[#B3232A] transition-colors hover:bg-[rgba(179,35,42,0.15)]"
              aria-label={`Remove generated card ${card.word}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">German</span>
              <input
                disabled={readOnly}
                value={card.word}
                onChange={(event) => onChange(index, { word: event.target.value })}
                className={inputCls}
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">English</span>
              <input
                disabled={readOnly}
                value={card.translation}
                onChange={(event) => onChange(index, { translation: event.target.value })}
                className={inputCls}
              />
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Article</span>
              <select
                disabled={readOnly}
                value={card.article ?? ''}
                onChange={(event) => onChange(index, { article: event.target.value as FlashcardDraft['article'] })}
                className={inputCls}
              >
                <option value="">None</option>
                <option value="der">der</option>
                <option value="die">die</option>
                <option value="das">das</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Part Of Speech</span>
              <select
                disabled={readOnly}
                value={card.partOfSpeech ?? 'other'}
                onChange={(event) => onChange(index, { partOfSpeech: event.target.value as FlashcardPartOfSpeech })}
                className={inputCls}
              >
                {PARTS_OF_SPEECH.map((entry) => (
                  <option key={entry} value={entry}>{entry}</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 sm:col-span-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">Pronunciation</span>
              <input
                disabled={readOnly}
                value={card.pronunciation ?? ''}
                onChange={(event) => onChange(index, { pronunciation: event.target.value })}
                className={inputCls}
              />
            </label>

            {[0, 1].map((exampleIndex) => (
              <div key={exampleIndex} className="grid gap-3 sm:col-span-2 sm:grid-cols-2">
                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    Example {exampleIndex + 1} (DE)
                  </span>
                  <textarea
                    disabled={readOnly}
                    value={card.examples?.[exampleIndex]?.de ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(card.examples ?? [])];
                      nextExamples[exampleIndex] = { de: event.target.value, en: nextExamples[exampleIndex]?.en ?? '' };
                      onChange(index, { examples: nextExamples });
                    }}
                    rows={2}
                    className={inputCls}
                  />
                </label>

                <label className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                    Example {exampleIndex + 1} (EN)
                  </span>
                  <textarea
                    disabled={readOnly}
                    value={card.examples?.[exampleIndex]?.en ?? ''}
                    onChange={(event) => {
                      const nextExamples = [...(card.examples ?? [])];
                      nextExamples[exampleIndex] = { de: nextExamples[exampleIndex]?.de ?? '', en: event.target.value };
                      onChange(index, { examples: nextExamples });
                    }}
                    rows={2}
                    className={inputCls}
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

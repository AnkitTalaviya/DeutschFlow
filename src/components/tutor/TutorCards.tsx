import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BookOpen, Check, Plus, Volume2, X } from 'lucide-react';

import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { srsApi, type SRSCard } from '../../lib/api/index.js';
import type { TutorCard, TutorExercise, TutorFlashcards, TutorLessonLink } from '../../lib/api/tutor';
import { createSRSItemPayload } from '../../lib/srs/defaults';
import { cn } from '../../lib/utils';
import type { CEFRLevel } from '../../types';
import { CEFRBadge, GenderChip, Mono } from '../ui';
import { InlineMarkdown } from './TutorMarkdown';

const CARD = 'rounded-[18px] border border-df-line bg-df-s1 p-4';

// ── Exercise ──────────────────────────────────────────────────────────────────

interface ExerciseCardProps {
  exercise: TutorExercise;
  onAnswer: (choice: number) => Promise<void>;
}

/** Graded on the server: until an answer is recorded, this component does not know it. */
export function ExerciseCard({ exercise, onAnswer }: ExerciseCardProps) {
  const { t } = useTranslation();
  const [sending, setSending] = useState<number | null>(null);
  const [failed, setFailed]   = useState(false);

  const answered = exercise.chosenIndex !== null;
  const correct  = answered && exercise.chosenIndex === exercise.correctIndex;

  const choose = async (index: number) => {
    if (answered || sending !== null) return;
    setSending(index);
    setFailed(false);
    try {
      await onAnswer(index);
    } catch {
      setFailed(true);
    } finally {
      setSending(null);
    }
  };

  return (
    <section className={CARD} aria-label={t('tutor.exercise.label')}>
      <Mono as="p">{t('tutor.exercise.label')}</Mono>
      <p className="mt-1.5 whitespace-pre-line font-body text-[16px] font-medium leading-snug text-df-tx">
        <InlineMarkdown text={exercise.question} />
      </p>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {exercise.options.map((option, i) => {
          const isRight  = answered && i === exercise.correctIndex;
          const isWrong  = answered && !correct && i === exercise.chosenIndex;
          return (
            <button
              key={i}
              onClick={() => void choose(i)}
              disabled={answered || sending !== null}
              className={cn(
                'flex min-h-11 items-center justify-between gap-2 rounded-[14px] border px-3.5 py-2.5 text-left font-body text-[15px] text-df-tx transition-colors duration-200',
                !answered && 'border-df-line bg-df-s2 enabled:hover:border-df-indigo',
                sending === i && 'border-df-indigo',
                isRight && 'border-df-mint bg-df-mint/10',
                isWrong && 'border-df-rose bg-df-rose/10',
                answered && !isRight && !isWrong && 'border-df-line-soft text-df-tx3',
              )}
            >
              <span className="min-w-0 [overflow-wrap:anywhere]">{option}</span>
              {isRight && <Check size={16} className="shrink-0 text-df-mint" aria-label={t('tutor.exercise.rightAnswer')} />}
              {isWrong && <X size={16} className="shrink-0 text-df-rose" aria-label={t('tutor.exercise.yourAnswer')} />}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {answered && (
          <p className="mt-3 font-body text-[14px] leading-relaxed text-df-tx2">
            <strong className={cn('font-semibold', correct ? 'text-df-mint' : 'text-df-rose')}>
              {correct ? t('tutor.exercise.correct') : t('tutor.exercise.wrong')}
            </strong>{' '}
            <InlineMarkdown text={exercise.explanation ?? ''} />
          </p>
        )}
        {failed && <p className="mt-3 font-body text-[13px] text-df-rose">{t('tutor.exercise.failed')}</p>}
      </div>
    </section>
  );
}

// ── Flashcards ────────────────────────────────────────────────────────────────

function saveCard(card: TutorCard, level: CEFRLevel) {
  return srsApi.create(createSRSItemPayload({
    word:         card.word,
    article:      card.article ?? undefined,
    plural:       card.plural ?? undefined,
    partOfSpeech: card.partOfSpeech,
    translation:  card.translation,
    examples:     [{ de: card.example, en: card.exampleTranslation }],
    level,
    source:       'ai',
  }) as Partial<SRSCard>);
}

type SaveState = 'saving' | 'saved' | 'failed';

/** The tutor only suggests words. They reach the deck when the learner says so. */
export function FlashcardSuggestions({ part }: { part: TutorFlashcards }) {
  const { t } = useTranslation();
  const { speak, supported } = useSpeechSynthesis();
  const [states, setStates] = useState<Record<number, SaveState>>(() =>
    Object.fromEntries(part.cards.flatMap((c, i) => (c.alreadySaved ? [[i, 'saved' as const]] : []))));

  const save = async (index: number) => {
    setStates((s) => ({ ...s, [index]: 'saving' }));
    try {
      await saveCard(part.cards[index]!, part.level);
      setStates((s) => ({ ...s, [index]: 'saved' }));
    } catch {
      setStates((s) => ({ ...s, [index]: 'failed' }));
    }
  };

  const open = part.cards.map((_, i) => i).filter((i) => states[i] === undefined || states[i] === 'failed');

  return (
    <section className={CARD} aria-label={t('tutor.cards.label')}>
      <div className="flex items-center justify-between gap-3">
        <Mono as="p">{t('tutor.cards.label')}</Mono>
        {open.length > 1 && (
          <button
            onClick={() => open.forEach((i) => void save(i))}
            className="-my-2 -mr-2 rounded-lg px-2 py-2 font-body text-[13px] font-semibold text-df-indigo hover:underline"
          >
            {t('tutor.cards.saveAll')}
          </button>
        )}
      </div>

      <ul className="mt-1 divide-y divide-df-line-soft">
        {part.cards.map((card, i) => {
          const state = states[i];
          return (
            <li key={i} className="flex items-start gap-3 py-3 last:pb-0">
              <div className="min-w-0 flex-1 font-body">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {card.article && <GenderChip article={card.article} size="sm" />}
                  <span lang="de" className="text-[16px] font-semibold text-df-tx">{card.word}</span>
                  {card.plural && <span lang="de" className="text-[13px] text-df-tx3">die {card.plural}</span>}
                  <span className="text-[14px] text-df-tx3">{card.translation}</span>
                </div>
                <p lang="de" className="mt-1 text-[14px] leading-snug text-df-tx2"><InlineMarkdown text={card.example} /></p>
                <p className="text-[13px] leading-snug text-df-tx3"><InlineMarkdown text={card.exampleTranslation} /></p>
                {state === 'failed' && <p role="alert" className="mt-1 text-[13px] text-df-rose">{t('tutor.cards.failed')}</p>}
              </div>
              <div className="flex shrink-0 items-center">
                {supported && (
                  <button
                    onClick={() => void speak(card.article ? `${card.article} ${card.word}` : card.word)}
                    aria-label={t('tutor.cards.listen', { word: card.word })}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-df-tx3 transition-colors hover:text-df-tx"
                  >
                    <Volume2 size={17} />
                  </button>
                )}
                <button
                  onClick={() => void save(i)}
                  disabled={state === 'saving' || state === 'saved'}
                  aria-label={state === 'saved'
                    ? t('tutor.cards.savedWord', { word: card.word })
                    : t('tutor.cards.save', { word: card.word })}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
                    state === 'saved'
                      ? 'border-transparent text-df-mint'
                      : 'border-df-line text-df-tx enabled:hover:border-df-indigo disabled:opacity-50',
                  )}
                >
                  {state === 'saved' ? <Check size={17} /> : <Plus size={17} />}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ── Lessons ───────────────────────────────────────────────────────────────────

export function LessonLinks({ lessons, onOpen }: { lessons: TutorLessonLink[]; onOpen: (id: string) => void }) {
  const { t } = useTranslation();
  return (
    <nav aria-label={t('tutor.lessons')} className="flex flex-wrap gap-2">
      {lessons.map((lesson) => (
        <button
          key={lesson.id}
          onClick={() => onOpen(lesson.id)}
          className="flex min-h-10 max-w-full items-center gap-2 rounded-full border border-df-line px-3 py-1.5 text-left font-body text-[13px] text-df-tx2 transition-colors hover:border-df-indigo hover:text-df-tx"
        >
          <BookOpen size={14} className="shrink-0 text-df-tx4" aria-hidden />
          <span className="truncate">{lesson.title}</span>
          <CEFRBadge level={lesson.level} />
        </button>
      ))}
    </nav>
  );
}

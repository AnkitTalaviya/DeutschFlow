import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { History, SquarePen } from 'lucide-react';

import { useAIProvider } from '../../hooks/useAIProvider';
import { usePracticePriorities } from '../../hooks/usePracticePriorities';
import { useTutor, type PendingTurn } from '../../hooks/useTutor';
import type { TutorExercise, TutorFlashcards, TutorLessonLink, TutorMessage } from '../../lib/api/tutor';
import { conceptLabel } from '../../lib/learn/conceptLabels';
import { cn } from '../../lib/utils';
import type { AppView } from '../../types';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { Body, Display } from '../ui';
import { ThreadList } from './ThreadList';
import { ExerciseCard, FlashcardSuggestions, LessonLinks } from './TutorCards';
import { TutorComposer } from './TutorComposer';
import { TutorMarkdown } from './TutorMarkdown';
import { TutorOrb } from './TutorOrb';

/**
 * Tutor: a conversation with an agent that can look things up — the app's lessons, the
 * learner's own mistakes and saved words — before it answers, and that can hand over
 * exercises and flashcards as real cards rather than text.
 */
export function TutorPage({ setView }: { setView: (view: AppView) => void }) {
  const { t } = useTranslation();
  const tutor = useTutor();
  const [draft, setDraft]           = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const inputRef   = useRef<HTMLTextAreaElement>(null);
  const lastTurnRef = useRef<HTMLDivElement>(null);

  const { messages, pending, loading, error, cost } = tutor;
  const empty = messages.length === 0 && !pending && !loading;

  // Bring the newest question to the top and leave the page alone after that. The answer
  // then grows downwards into empty space, instead of the text being pulled away from
  // under someone who has started reading it.
  const turnCount = messages.filter((m) => m.role === 'user').length + (pending ? 1 : 0);
  useEffect(() => {
    if (turnCount > 1) lastTurnRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
    else window.scrollTo({ top: 0 });
  }, [turnCount, tutor.threadId]);

  const send = async (question: string) => {
    const text = question.trim();
    if (!text || pending) return;
    setDraft('');
    setShowHistory(false);
    const answered = await tutor.ask(text);
    // Nobody should have to type a question twice because the tutor failed.
    if (!answered) setDraft((current) => current || text);
  };

  const startNew = () => {
    tutor.startNew();
    setShowHistory(false);
    setDraft('');
    inputRef.current?.focus();
  };

  const openLesson = (id: string) => {
    try { sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, id); } catch { /* private mode */ }
    setView('grammar-topic');
  };

  const note = cost === null ? '' : cost === 0 ? t('tutor.free') : t('tutor.cost', { count: cost });
  const turns = toTurns(messages);

  return (
    <div className="mx-auto max-w-3xl pb-24">
      <header className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <Display as="h1" size="l">{t('nav.view.tutor')}</Display>
          <Body className="mt-1 text-df-tx3">{t('nav.sub.tutor')}</Body>
        </div>
        <HeaderButton
          label={t('tutor.history')}
          pressed={showHistory}
          onClick={() => { setShowHistory((open) => !open); if (!showHistory) void tutor.refreshThreads(); }}
        >
          <History size={18} />
        </HeaderButton>
        <HeaderButton label={t('tutor.new')} onClick={startNew} disabled={empty}>
          <SquarePen size={18} />
        </HeaderButton>
      </header>

      {showHistory && (
        <section aria-label={t('tutor.history')} className="mt-4 overflow-hidden rounded-[18px] border border-df-line bg-df-s1">
          <ThreadList
            threads={tutor.threads}
            currentId={tutor.threadId}
            onOpen={(id) => { setShowHistory(false); void tutor.openThread(id); }}
            onDelete={tutor.deleteThread}
          />
        </section>
      )}

      {empty && !showHistory && (
        <Welcome
          onAsk={(question) => void send(question)}
          onPrefill={(text) => { setDraft(text); inputRef.current?.focus(); }}
        />
      )}
      {loading && <div className="flex justify-center py-24"><TutorOrb size={44} working /></div>}

      <div className="mt-6">
        {turns.map((turn, i) => {
          const last = i === turns.length - 1 && !pending;
          return (
            <Turn key={i} innerRef={last ? lastTurnRef : undefined} roomBelow={last && i > 0} question={turn.question}>
              {turn.answer && (
                <Answer
                  message={turn.answer}
                  onAnswer={(exerciseId, choice) => tutor.answerExercise(turn.answer!.id, exerciseId, choice)}
                  onOpenLesson={openLesson}
                />
              )}
            </Turn>
          );
        })}
        {pending && (
          // Same key the finished turn will get, so it settles in place without a jump.
          <Turn key={turns.length} innerRef={lastTurnRef} roomBelow={turns.length > 0} question={pending.question}>
            <PendingAnswer turn={pending} />
          </Turn>
        )}
      </div>

      {/* Fixed, in a portal: the app root hides horizontal overflow, which makes it the
          scroll container `sticky` measures against, and the page transition's transform
          would do the same to `fixed`. The offsets are the tab bar and the sidebar. */}
      {createPortal(
        <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 bg-df-s2 lg:bottom-0 lg:left-60 xl:left-64">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 xl:max-w-5xl">
            <div className="mx-auto max-w-3xl">
              {error && (
                <p role="alert" className="mt-2 rounded-[14px] border border-df-rose/40 bg-df-s1 px-4 py-3 font-body text-[14px] text-df-tx">
                  {t(`tutor.error.${error}`)}
                </p>
              )}
              <TutorComposer
                inputRef={inputRef}
                value={draft}
                onChange={setDraft}
                onSend={() => void send(draft)}
                busy={pending !== null || loading}
                note={note}
              />
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}

// ── Pieces ────────────────────────────────────────────────────────────────────

function HeaderButton({ label, pressed, onClick, disabled, children }: {
  label: string; pressed?: boolean; onClick: () => void; disabled?: boolean; children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-expanded={pressed}
      title={label}
      className={cn(
        'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors disabled:opacity-40',
        pressed ? 'border-df-indigo text-df-indigo' : 'border-df-line text-df-tx2 enabled:hover:text-df-tx',
      )}
    >
      {children}
    </button>
  );
}

function Welcome({ onAsk, onPrefill }: { onAsk: (question: string) => void; onPrefill: (text: string) => void }) {
  const { t } = useTranslation();
  const { concepts } = usePracticePriorities(4);
  const { profileMetadata } = useAIProvider();
  const weakest = concepts.find((c) => c.concept !== 'other');

  const questions = [
    ...(weakest ? [t('tutor.starter.weak', { concept: conceptLabel(weakest.concept) })] : []),
    t('tutor.starter.today'),
    t('tutor.starter.words'),
    ...(weakest ? [] : [t('tutor.starter.example')]),
  ];
  const starter = 'min-h-12 w-full rounded-[14px] border border-df-line bg-df-s1 px-4 py-3 text-left font-body text-[15px] text-df-tx transition-colors hover:border-df-indigo';

  return (
    <div className="mt-8">
      <div className="flex items-center gap-4">
        <TutorOrb size={44} />
        <Body className="max-w-md">{t('tutor.intro')}</Body>
      </div>
      <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
        {questions.map((question) => (
          <button key={question} onClick={() => onAsk(question)} className={starter}>{question}</button>
        ))}
        <button onClick={() => onPrefill(t('tutor.starter.correctText'))} className={starter}>
          {t('tutor.starter.correct')}
        </button>
      </div>
      <p className="mt-5 max-w-prose font-body text-[13px] leading-relaxed text-df-tx3">
        {t('tutor.privacy')}{profileMetadata.hasGeminiConfigured && ` ${t('tutor.deviceKey')}`}
      </p>
    </div>
  );
}

/** `roomBelow` leaves enough space under a turn for its question to reach the top. */
function Turn({ question, roomBelow, innerRef, children }: {
  question: string; roomBelow: boolean; innerRef?: React.Ref<HTMLDivElement>; children: React.ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <div
      ref={innerRef}
      className={cn('scroll-mt-20 pb-8', roomBelow && 'min-h-[calc(100dvh-16rem)] lg:min-h-[calc(100dvh-13rem)]')}
    >
      <div className="flex justify-end">
        <p className="max-w-[85%] whitespace-pre-line rounded-[18px] rounded-br-md bg-df-s3 px-4 py-2.5 font-body text-[15px] leading-relaxed text-df-tx [overflow-wrap:anywhere]">
          <span className="sr-only">{t('tutor.you')}: </span>{question}
        </p>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function PendingAnswer({ turn }: { turn: PendingTurn }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-3">
      {turn.text && <TutorMarkdown text={turn.text} streaming />}
      <div className="flex items-center gap-3">
        <TutorOrb size={18} working />
        <p role="status" className="font-body text-[14px] text-df-tx3">
          {turn.reconnecting ? t('tutor.reconnecting') : t(`tutor.step.${turn.activity}`)}
        </p>
      </div>
    </div>
  );
}

function Answer({ message, onAnswer, onOpenLesson }: {
  message:      TutorMessage;
  onAnswer:     (exerciseId: string, choice: number) => Promise<void>;
  onOpenLesson: (id: string) => void;
}) {
  const exercises  = message.parts.filter((p): p is TutorExercise => p.kind === 'exercise');
  const flashcards = message.parts.filter((p): p is TutorFlashcards => p.kind === 'flashcards');
  const lessons    = message.parts.filter((p): p is TutorLessonLink => p.kind === 'lesson');
  return (
    <div className="space-y-4">
      {message.text && <TutorMarkdown text={message.text} />}
      {exercises.map((exercise) => (
        <ExerciseCard key={exercise.id} exercise={exercise} onAnswer={(choice) => onAnswer(exercise.id, choice)} />
      ))}
      {flashcards.map((part) => <FlashcardSuggestions key={part.id} part={part} />)}
      {lessons.length > 0 && <LessonLinks lessons={lessons} onOpen={onOpenLesson} />}
    </div>
  );
}

/** Messages are stored flat; the screen shows them as question and answer. */
function toTurns(messages: TutorMessage[]): Array<{ question: string; answer: TutorMessage | null }> {
  const turns: Array<{ question: string; answer: TutorMessage | null }> = [];
  for (const message of messages) {
    if (message.role === 'user') turns.push({ question: message.text, answer: null });
    else if (turns.length > 0) turns[turns.length - 1]!.answer = message;
  }
  return turns;
}

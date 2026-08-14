import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, BookOpen, Check, RotateCcw, Search, X,
} from 'lucide-react';

import type { ErrorTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';
import { useTaskResume } from '../../hooks/useTaskResume';
import { ResumeBanner } from './ResumeBanner';

/**
 * Fehler finden — tap the one wrong word in each sentence.
 *
 * There is no shortlist here, and that is the whole design. Multiple choice
 * tells you where to look; proofreading does not, and the reason a learner can
 * pass a grammar quiz and still send a mistake-ridden email is that nobody ever
 * asked them to find the mistake themselves.
 *
 * Marking is per sentence and immediate, because a wrong guess here is a
 * misreading worth correcting on the spot rather than nine sentences later.
 * Getting it wrong shows the right word, the rule it breaks and a way into the
 * lesson — the same contract the other sections keep.
 */

interface ErrorTaskPageProps {
  task: ErrorTask;
  onBack: () => void;
  onOpenTopic?: (topicId: string) => void;
  onComplete?: (result: { correct: number; total: number; weakPoints: string[] }) => void;
}

/**
 * Splits a sentence into words, remembering which one carries the **marker**.
 *
 * Tested with `includes` rather than `startsWith`/`endsWith`: a marked word at
 * the end of a sentence is followed by its full stop — `**trinke**.` — and
 * anchoring on the end of the token silently marked nothing, which made those
 * items impossible to answer correctly.
 */
function tokenise(sentence: string): { word: string; wrong: boolean }[] {
  return sentence.split(/\s+/).filter(Boolean).map((raw) => ({
    word: raw.replace(/\*\*/g, ''),
    wrong: raw.includes('**'),
  }));
}

/** Trailing punctuation must not be part of what the learner is judging. */
const strip = (w: string) => w.replace(/^[„“”"«»(]+|[.,;:!?…„“”"«»)]+$/g, '');

export function ErrorTaskPage({ task, onBack, onOpenTopic, onComplete }: ErrorTaskPageProps) {
  const { t } = useTranslation();
  /** item number → index of the word the learner tapped */
  const [picks, setPicks] = useState<Record<number, number | undefined>>({});
  const [done, setDone] = useState(false);

  const rows = useMemo(
    () => task.items.map((item) => ({ item, tokens: tokenise(item.sentence) })),
    [task.items],
  );

  const isRight = (n: number) => {
    const row = rows.find((r) => r.item.number === n);
    const at = picks[n];
    return row !== undefined && at !== undefined && row.tokens[at]?.wrong === true;
  };

  const answered = Object.values(picks).filter((v) => v !== undefined).length;
  const score = task.items.filter((i) => isRight(i.number)).length;
  const allDone = answered === task.items.length;

  const weakPoints = useMemo(() => {
    const seen = new Map<string, string | undefined>();
    for (const item of task.items) {
      if (!isRight(item.number) && !seen.has(item.tests)) seen.set(item.tests, item.topicId);
    }
    return [...seen.entries()].map(([tests, topicId]) => ({ tests, topicId }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picks, task.items]);

  const finish = () => {
    setDone(true);
    onComplete?.({
      correct: score,
      total: task.items.length,
      weakPoints: weakPoints.map((w) => w.tests),
    });
  };

  const reset = () => { setPicks({}); setDone(false); };


  const resume = useTaskResume({
    taskId: task.id,
    label: task.title,
    answers: picks,
    answeredCount: answered,
    total: task.items.length,
    finished: allDone,
    onRestore: (saved) => setPicks(saved),
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
      {/* ── Header ───────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <button
          onClick={onBack}
          aria-label={t('common.back')}
          style={{
            padding: 10, borderRadius: 12, cursor: 'pointer', display: 'flex', flexShrink: 0,
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.secondary,
          }}
        >
          <ArrowLeft size={16} />
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: colors.semantic.error,
            background: `${colors.semantic.error}1A`, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {t('training.formatError')}
          </span>
          <h1 className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 21, fontWeight: 400, letterSpacing: '-0.02em',
            color: colors.text.primary, margin: '8px 0 0', lineHeight: 1.2,
          }}>
            {task.title}
          </h1>
        </div>
      </div>

      {resume.hasSaved && (
        <ResumeBanner
          count={resume.savedCount}
          total={task.items.length}
          onRestore={resume.restore}
          onDiscard={resume.discard}
        />
      )}

      {/* ── Instruction ──────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.tertiary, fontSize: 12.5, lineHeight: 1.5 }}>
          {task.focus}
        </span>
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary }}>
          {answered}/{task.items.length}
        </span>
      </div>

      {/* ── The sentences ────────────────────────────────────────────────── */}
      {rows.map(({ item, tokens }) => {
        const at = picks[item.number];
        const settled = at !== undefined;
        const right = isRight(item.number);
        return (
          <div key={item.number} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${settled
              ? (right ? `${colors.semantic.success}55` : `${colors.semantic.error}55`)
              : colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              color: colors.text.quaternary,
            }}>
              {String(item.number).padStart(2, '0')}
            </span>

            {/* Every word is tappable; nothing marks the wrong one until it is
                answered, or the exercise would answer itself. */}
            <p className="wrap-anywhere" style={{
              margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 2,
              fontFamily: fonts.display, fontSize: 16.5, lineHeight: 1.9, color: colors.text.primary,
            }}>
              {tokens.map((token, i) => {
                const picked = at === i;
                const reveal = settled && token.wrong;
                return (
                  <button
                    key={i}
                    onClick={() => { if (!settled) setPicks((p) => ({ ...p, [item.number]: i })); }}
                    disabled={settled}
                    style={{
                      padding: '2px 4px', borderRadius: 6, cursor: settled ? 'default' : 'pointer',
                      fontFamily: fonts.display, fontSize: 16.5,
                      background: reveal
                        ? (right ? 'rgba(107,226,181,0.18)' : 'rgba(255,122,138,0.18)')
                        : picked ? 'rgba(255,122,138,0.18)' : 'transparent',
                      border: `1px solid ${reveal
                        ? (right ? colors.semantic.success : colors.semantic.error)
                        : picked ? colors.semantic.error : 'transparent'}`,
                      color: reveal
                        ? (right ? colors.semantic.success : colors.semantic.error)
                        : picked ? colors.semantic.error : colors.text.primary,
                      textDecoration: settled && token.wrong ? 'line-through' : 'none',
                    }}
                  >
                    {token.word}
                  </button>
                );
              })}
            </p>

            {settled ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {right
                    ? <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0 }} />
                    : <X size={15} style={{ color: colors.semantic.error, flexShrink: 0 }} />}
                  <span className="wrap-anywhere" style={{
                    fontFamily: fonts.display, fontSize: 15.5, color: colors.text.primary,
                  }}>
                    <span style={{ color: colors.semantic.success, fontWeight: 600 }}>
                      {item.correction}
                    </span>
                    <span style={{ color: colors.text.quaternary }}>
                      {' '}{t('training.insteadOf')}{' '}
                    </span>
                    <span style={{ color: colors.semantic.error, textDecoration: 'line-through' }}>
                      {strip(tokens.find((tk) => tk.wrong)?.word ?? '')}
                    </span>
                  </span>
                </div>
                <span className="wrap-anywhere" style={{
                  color: colors.text.secondary, fontSize: 13, lineHeight: 1.55,
                }}>
                  {item.explanation}
                </span>
                {item.topicId && onOpenTopic && (
                  <button
                    onClick={() => onOpenTopic(item.topicId as string)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 7, alignSelf: 'flex-start',
                      padding: '8px 11px', borderRadius: 10, cursor: 'pointer',
                      background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                      color: colors.text.mid, fontSize: 12.5, fontWeight: 600,
                    }}
                  >
                    <BookOpen size={13} style={{ color: colors.brand.coral }} />
                    {item.tests}
                  </button>
                )}
              </div>
            ) : (
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                color: colors.text.quaternary, fontSize: 12,
              }}>
                <Search size={12} />{t('training.tapTheWrongWord')}
              </span>
            )}
          </div>
        );
      })}

      {/* ── Score ────────────────────────────────────────────────────────── */}
      {done ? (
        <>
          <div style={{
            borderRadius: 16, padding: 16, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 11,
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{
                fontFamily: fonts.display, fontSize: 34, fontWeight: 400, lineHeight: 1,
                color: score === task.items.length ? colors.semantic.success : colors.text.primary,
              }}>
                {score}
              </span>
              <span style={{ color: colors.text.tertiary, fontSize: 15 }}>/ {task.items.length}</span>
            </div>
            {weakPoints.length > 0 ? (
              <>
                <span style={{
                  fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
                  textTransform: 'uppercase', color: colors.text.quaternary,
                }}>
                  {t('training.reviewThese')}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {weakPoints.map((w) => {
                    const linkable = Boolean(w.topicId && onOpenTopic);
                    return (
                      <button
                        key={w.tests}
                        onClick={() => { if (w.topicId) onOpenTopic?.(w.topicId); }}
                        disabled={!linkable}
                        style={{
                          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                          gap: 10, textAlign: 'left', padding: '11px 13px', borderRadius: 12,
                          background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                          color: colors.text.mid, fontSize: 13.5, fontWeight: 600,
                          cursor: linkable ? 'pointer' : 'default',
                        }}
                      >
                        <span className="wrap-anywhere">{w.tests}</span>
                        {linkable && <BookOpen size={14} style={{ color: colors.brand.coral, flexShrink: 0 }} />}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <span style={{ color: colors.semantic.success, fontSize: 14, fontWeight: 600 }}>
                {t('training.allCorrect')}
              </span>
            )}
          </div>
          <button onClick={reset} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: 13, borderRadius: 14, cursor: 'pointer',
            background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
            color: colors.text.mid, fontWeight: 700, fontSize: 14,
          }}>
            <RotateCcw size={14} />{t('training.tryAgain')}
          </button>
        </>
      ) : (
        <button
          onClick={finish}
          disabled={!allDone}
          style={{
            padding: 14, borderRadius: 14, border: 'none',
            cursor: allDone ? 'pointer' : 'default',
            background: allDone ? colors.brand.coral : colors.surface.s3,
            color: allDone ? '#fff' : colors.text.quaternary,
            fontWeight: 700, fontSize: 14,
          }}
        >
          {allDone
            ? t('training.showScore')
            : t('training.sentencesLeft', { count: task.items.length - answered })}
        </button>
      )}
    </div>
  );
}

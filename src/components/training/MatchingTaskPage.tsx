import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, Check, RotateCcw, X } from 'lucide-react';

import type { MatchingTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';
import { useTaskResume } from '../../hooks/useTaskResume';
import { ResumeBanner } from './ResumeBanner';

/**
 * Zuordnung — match each person to the text that suits them.
 *
 * Scanning, not reading. The texts stay on screen the whole time and the letter
 * buttons sit directly under each person, so the eye can go straight from a
 * requirement to the notice that meets it. Nothing here is timed by paragraph:
 * the skill is finding the one deciding detail among seven that nearly fit.
 *
 * „X — kein Text passt" is always offered. Leaving a person unmatched is a real
 * answer, and a learner who has only ever met exercises where something must fit
 * will invent a match rather than choose it.
 */

interface MatchingTaskPageProps {
  task: MatchingTask;
  onBack: () => void;
  onComplete?: (result: { correct: number; total: number }) => void;
}

/** The value stored for „no text fits" — distinct from „not yet answered". */
const NONE = 'X';

export function MatchingTaskPage({ task, onBack, onComplete }: MatchingTaskPageProps) {
  const { t } = useTranslation();
  const [picks, setPicks] = useState<Record<number, string | undefined>>({});
  const [submitted, setSubmitted] = useState(false);

  const answered = Object.values(picks).filter((v) => v !== undefined).length;
  const allDone = answered === task.items.length;

  const correctFor = (n: number) => {
    const item = task.items.find((i) => i.number === n);
    return item ? (item.correctLetter ?? NONE) : undefined;
  };
  const score = useMemo(
    () => task.items.filter((i) => picks[i.number] === (i.correctLetter ?? NONE)).length,
    [picks, task.items],
  );

  const submit = () => {
    setSubmitted(true);
    onComplete?.({ correct: score, total: task.items.length });
  };

  const reset = () => { setPicks({}); setSubmitted(false); };

  /** Which letters are already spoken for — X may repeat, letters may not. */
  const usedLetters = useMemo(() => {
    const used = new Map<string, number>();
    for (const [n, letter] of Object.entries(picks)) {
      if (letter && letter !== NONE) used.set(letter, Number(n));
    }
    return used;
  }, [picks]);


  const resume = useTaskResume({
    taskId: task.id,
    label: task.title,
    answers: picks,
    answeredCount: Object.values(picks).filter((v) => v !== undefined && v !== null && (Array.isArray(v) ? v.length > 0 : String(v).length > 0)).length,
    total: task.items.length,
    finished: submitted,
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
            textTransform: 'uppercase', color: colors.semantic.ai,
            background: `${colors.semantic.ai}1A`, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {t('training.formatMatching')}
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
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 7,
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

      {/* ── The texts ────────────────────────────────────────────────────── */}
      <span style={{
        fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: colors.text.quaternary, marginTop: 2,
      }}>
        {t('training.theTexts')}
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {task.options.map((option) => {
          const takenBy = usedLetters.get(option.letter);
          return (
            <div key={option.letter} style={{
              borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
              border: `1px solid ${takenBy !== undefined ? `${colors.brand.coral}55` : colors.line.soft}`,
              display: 'flex', gap: 11,
            }}>
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                width: 26, height: 26, borderRadius: 8,
                fontFamily: fonts.mono, fontSize: 12, fontWeight: 700,
                background: takenBy !== undefined ? colors.brand.coral : colors.surface.s3,
                color: takenBy !== undefined ? '#fff' : colors.text.secondary,
              }}>
                {option.letter}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
                <span className="wrap-anywhere" style={{
                  color: colors.text.primary, fontSize: 14.5, fontWeight: 700,
                }}>
                  {option.title}
                </span>
                <span className="wrap-anywhere" style={{
                  color: colors.text.secondary, fontSize: 13, lineHeight: 1.55,
                }}>
                  {option.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── The people ───────────────────────────────────────────────────── */}
      <span style={{
        fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: colors.text.quaternary, marginTop: 4,
      }}>
        {t('training.whoNeedsWhat')}
      </span>
      {task.items.map((item) => {
        const picked = picks[item.number];
        const want = correctFor(item.number);
        const ok = submitted && picked === want;
        return (
          <div key={item.number} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${submitted
              ? (ok ? `${colors.semantic.success}55` : `${colors.semantic.error}55`)
              : colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary }}>
                {String(item.number).padStart(2, '0')}
              </span>
              <span style={{ color: colors.text.primary, fontSize: 14.5, fontWeight: 700 }}>
                {item.person}
              </span>
            </div>
            <span className="wrap-anywhere" style={{
              color: colors.text.mid, fontSize: 14, lineHeight: 1.6,
            }}>
              {item.need}
            </span>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {[...task.options.map((o) => o.letter), NONE].map((letter) => {
                const chosen = picked === letter;
                const isAnswer = submitted && letter === want;
                const isMistake = submitted && chosen && letter !== want;
                const none = letter === NONE;
                return (
                  <button
                    key={letter}
                    onClick={() => { if (!submitted) setPicks((p) => ({ ...p, [item.number]: letter })); }}
                    disabled={submitted}
                    aria-label={none ? t('training.noneFits') : letter}
                    style={{
                      minWidth: none ? 'auto' : 36, height: 36, padding: none ? '0 12px' : 0,
                      borderRadius: 10, cursor: submitted ? 'default' : 'pointer',
                      fontFamily: none ? fonts.body : fonts.mono,
                      fontSize: none ? 12.5 : 13, fontWeight: 700,
                      background: isAnswer ? 'rgba(107,226,181,0.15)'
                        : isMistake ? 'rgba(255,122,138,0.15)'
                        : chosen ? colors.brand.coral : colors.surface.s2,
                      border: `1px solid ${isAnswer ? colors.semantic.success
                        : isMistake ? colors.semantic.error
                        : chosen ? colors.brand.coral : colors.line.soft}`,
                      color: isAnswer ? colors.semantic.success
                        : isMistake ? colors.semantic.error
                        : chosen ? '#fff' : colors.text.secondary,
                    }}
                  >
                    {none ? t('training.noneFits') : letter}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div style={{ display: 'flex', gap: 9 }}>
                {ok
                  ? <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 2 }} />
                  : <X size={15} style={{ color: colors.semantic.error, flexShrink: 0, marginTop: 2 }} />}
                <span className="wrap-anywhere" style={{
                  color: colors.text.secondary, fontSize: 13, lineHeight: 1.55,
                }}>
                  {item.explanation}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* ── Submit / score ───────────────────────────────────────────────── */}
      {submitted ? (
        <>
          <div style={{
            borderRadius: 16, padding: 16, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', alignItems: 'baseline', gap: 8,
          }}>
            <span style={{
              fontFamily: fonts.display, fontSize: 34, fontWeight: 400, lineHeight: 1,
              color: score === task.items.length ? colors.semantic.success : colors.text.primary,
            }}>
              {score}
            </span>
            <span style={{ color: colors.text.tertiary, fontSize: 15 }}>/ {task.items.length}</span>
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
          onClick={submit}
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
            ? t('training.submit')
            : t('training.peopleLeft', { count: task.items.length - answered })}
        </button>
      )}
    </div>
  );
}

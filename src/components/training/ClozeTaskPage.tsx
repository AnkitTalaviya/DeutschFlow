import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, ArrowRight, BookOpen, Check, GraduationCap,
  Lightbulb, RotateCcw, Timer, X,
} from 'lucide-react';

import type { ClozeTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';

/**
 * A gapped text, in two modes.
 *
 * Exam mode is the format as it is actually sat: fill everything in, then
 * submit, no help in between. That is worth practising, because holding a whole
 * text in your head and using sentence six to settle gap two is a skill of its
 * own that per-gap feedback quietly removes.
 *
 * Practice mode is for the first pass, and is where the learning is. It names
 * the grammar point behind each gap on request — "Possessivartikel im
 * Akkusativ" — which tells you what to think about without telling you what to
 * pick, and it answers immediately, so a wrong idea does not get repeated nine
 * more times before anyone mentions it.
 *
 * Either way the review is the same, and it is the point of the screen: every
 * gap carries the rule it was probing and a route into the grammar lesson that
 * teaches it, so a score turns into a reading list instead of a verdict.
 */

interface ClozeTaskPageProps {
  task: ClozeTask;
  onBack: () => void;
  onOpenTopic?: (topicId: string) => void;
  onComplete?: (result: { correct: number; total: number; weakPoints: string[] }) => void;
}

type Mode = 'practice' | 'exam';
type Answers = Record<number, number | undefined>;

const LETTER = ['a', 'b', 'c'] as const;

export function ClozeTaskPage({ task, onBack, onOpenTopic, onComplete }: ClozeTaskPageProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<number | null>(null);
  const [hinted, setHinted] = useState<Set<number>>(new Set());
  const [left, setLeft] = useState(task.minutes * 60);

  const answered = Object.values(answers).filter((v) => v !== undefined).length;
  const allDone = answered === task.gaps.length;
  const score = useMemo(
    () => task.gaps.filter((g) => answers[g.number] === g.correctIndex).length,
    [answers, task.gaps],
  );

  /** Grammar points actually missed — the useful output of the whole exercise. */
  const weakPoints = useMemo(() => {
    const seen = new Map<string, string | undefined>();
    for (const g of task.gaps) {
      if (answers[g.number] !== g.correctIndex && !seen.has(g.tests)) {
        seen.set(g.tests, g.topicId);
      }
    }
    return [...seen.entries()].map(([tests, topicId]) => ({ tests, topicId }));
  }, [answers, task.gaps]);

  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    if (left <= 0) { setSubmitted(true); return; }
    const id = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [mode, left, submitted]);

  useEffect(() => {
    if (!submitted) return;
    onComplete?.({
      correct: score,
      total: task.gaps.length,
      weakPoints: weakPoints.map((w) => w.tests),
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  const mmss = `${String(Math.floor(Math.max(0, left) / 60)).padStart(2, '0')}:${String(Math.max(0, left) % 60).padStart(2, '0')}`;

  const pick = (n: number, option: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [n]: option }));
  };

  const reset = () => {
    setAnswers({}); setSubmitted(false); setFocused(null);
    setHinted(new Set()); setLeft(task.minutes * 60); setMode(null);
  };

  const parts = useMemo(() => task.text.split(/(\{\{\d+\}\})/g), [task.text]);

  // ── Mode picker ───────────────────────────────────────────────────────────
  if (mode === null) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
        <Header task={task} onBack={onBack} t={t} />
        <div style={{
          borderRadius: 16, padding: 16, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`,
        }}>
          <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 14, lineHeight: 1.55 }}>
            {task.focus}
          </span>
        </div>
        <ModeCard
          icon={<Lightbulb size={17} />}
          accent={colors.brand.coral}
          title={t('training.practiceMode')}
          body={t('training.practiceModeBody')}
          onClick={() => setMode('practice')}
        />
        <ModeCard
          icon={<GraduationCap size={17} />}
          accent={colors.semantic.ai}
          title={t('training.examMode')}
          body={t('training.examModeBody', { min: task.minutes })}
          onClick={() => setMode('exam')}
        />
      </div>
    );
  }

  const practice = mode === 'practice';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
      <Header task={task} onBack={onBack} t={t} />

      {/* ── Instruction bar ──────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
          {!practice && !submitted && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px',
              borderRadius: 9, fontFamily: fonts.mono, fontSize: 12.5, fontWeight: 700,
              background: left <= 60 ? 'rgba(255,122,138,0.14)' : colors.surface.s2,
              border: `1px solid ${left <= 60 ? colors.semantic.error : colors.line.soft}`,
              color: left <= 60 ? colors.semantic.error : colors.text.secondary,
            }}>
              <Timer size={13} />{mmss}
            </span>
          )}
          <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary }}>
            {answered}/{task.gaps.length}
          </span>
          <span style={{
            marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 9.5, fontWeight: 600,
            letterSpacing: '0.09em', textTransform: 'uppercase',
            color: practice ? colors.brand.coral : colors.semantic.ai,
          }}>
            {practice ? t('training.practiceMode') : t('training.examMode')}
          </span>
        </div>
      </div>

      {/* ── The text ─────────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 16, padding: 16, background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`,
      }}>
        <p className="wrap-anywhere" style={{
          fontFamily: fonts.display, fontSize: 16, lineHeight: 2.1,
          color: colors.text.primary, margin: 0, whiteSpace: 'pre-wrap',
        }}>
          {parts.map((part, i) => {
            const m = /^\{\{(\d+)\}\}$/.exec(part);
            if (!m) return <span key={i}>{part}</span>;
            const n = Number(m[1]);
            const gap = task.gaps.find((g) => g.number === n);
            if (!gap) return <span key={i}>{part}</span>;
            const chosen = answers[n];
            const settled = submitted || (practice && chosen !== undefined);
            const right = settled && chosen === gap.correctIndex;
            const wrong = settled && chosen !== undefined && chosen !== gap.correctIndex;
            return (
              <button
                key={i}
                onClick={() => setFocused(n)}
                style={{
                  display: 'inline-flex', alignItems: 'baseline', gap: 5,
                  minWidth: 64, justifyContent: 'center',
                  padding: '3px 9px', margin: '0 2px', borderRadius: 7, cursor: 'pointer',
                  fontFamily: fonts.display, fontSize: 15.5, fontWeight: 600,
                  background: right ? 'rgba(107,226,181,0.15)'
                    : wrong ? 'rgba(255,122,138,0.15)'
                    : focused === n ? colors.brand.coralGlow
                    : colors.surface.s3,
                  border: `1px solid ${right ? colors.semantic.success
                    : wrong ? colors.semantic.error
                    : focused === n ? colors.brand.coral : 'transparent'}`,
                  color: right ? colors.semantic.success
                    : wrong ? colors.semantic.error
                    : chosen !== undefined ? colors.text.primary : colors.text.quaternary,
                }}
              >
                <span style={{ fontFamily: fonts.mono, fontSize: 9, opacity: 0.65 }}>{n}</span>
                {chosen !== undefined
                  ? (wrong ? gap.options[gap.correctIndex] : gap.options[chosen])
                  : '＿＿'}
              </button>
            );
          })}
        </p>
      </div>

      {/* ── Options for the focused gap ──────────────────────────────────── */}
      {!submitted && focused !== null && (() => {
        const gap = task.gaps.find((g) => g.number === focused);
        if (!gap) return null;
        const chosen = answers[gap.number];
        const settled = practice && chosen !== undefined;
        return (
          <div style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${colors.brand.coral}55`,
            display: 'flex', flexDirection: 'column', gap: 9,
          }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: colors.brand.coral,
            }}>
              {t('training.gap')} {gap.number}
            </span>

            {gap.options.map((opt, i) => {
              const isRight = settled && i === gap.correctIndex;
              const isWrong = settled && i === chosen && i !== gap.correctIndex;
              return (
                <button
                  key={i}
                  onClick={() => pick(gap.number, i)}
                  disabled={settled}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                    textAlign: 'left', padding: '11px 13px', borderRadius: 12,
                    cursor: settled ? 'default' : 'pointer',
                    background: isRight ? 'rgba(107,226,181,0.13)'
                      : isWrong ? 'rgba(255,122,138,0.13)'
                      : chosen === i ? colors.brand.coralGlow : colors.surface.s2,
                    border: `1px solid ${isRight ? colors.semantic.success
                      : isWrong ? colors.semantic.error
                      : chosen === i ? colors.brand.coral : colors.line.soft}`,
                    color: colors.text.primary, fontFamily: fonts.display, fontSize: 15.5,
                  }}
                >
                  <span style={{
                    fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                    color: colors.text.quaternary, minWidth: 12,
                  }}>
                    {LETTER[i]}
                  </span>
                  <span className="wrap-anywhere" style={{ flex: 1 }}>{opt}</span>
                  {isRight && <Check size={15} style={{ color: colors.semantic.success }} />}
                  {isWrong && <X size={15} style={{ color: colors.semantic.error }} />}
                </button>
              );
            })}

            {/* Hint: names the grammar point, never the answer. */}
            {practice && !settled && (
              hinted.has(gap.number) ? (
                <div style={{
                  borderRadius: 11, padding: '10px 12px', background: colors.brand.coralGlow,
                  display: 'flex', alignItems: 'flex-start', gap: 8,
                }}>
                  <Lightbulb size={13} style={{ color: colors.brand.coral, flexShrink: 0, marginTop: 2 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                    <span style={{
                      fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
                      textTransform: 'uppercase', color: colors.brand.coral,
                    }}>
                      {t('training.thinkAbout')}
                    </span>
                    <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5 }}>
                      {gap.tests}
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setHinted((s) => new Set(s).add(gap.number))}
                  style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    padding: '9px 12px', borderRadius: 11, cursor: 'pointer',
                    background: 'transparent', border: `1px dashed ${colors.line.default}`,
                    color: colors.text.secondary, fontSize: 12.5, fontWeight: 600,
                  }}
                >
                  <Lightbulb size={13} />{t('training.hint')}
                </button>
              )
            )}

            {/* Immediate explanation once answered — practice mode only. */}
            {settled && (
              <span className="wrap-anywhere" style={{
                color: colors.text.secondary, fontSize: 13, lineHeight: 1.55, padding: '0 2px',
              }}>
                {gap.explanation}
              </span>
            )}

            <div style={{ display: 'flex', gap: 8, marginTop: 2 }}>
              {gap.number > 1 && (
                <button onClick={() => setFocused(gap.number - 1)} style={navBtn}>
                  <ArrowLeft size={13} />
                </button>
              )}
              {gap.number < task.gaps.length && (
                <button onClick={() => setFocused(gap.number + 1)} style={{ ...navBtn, flex: 1 }}>
                  {t('training.nextGap')}<ArrowRight size={13} />
                </button>
              )}
            </div>
          </div>
        );
      })()}

      {!submitted && focused === null && (
        <span style={{ color: colors.text.tertiary, fontSize: 12.5, textAlign: 'center' }}>
          {t('training.tapAGap')}
        </span>
      )}

      {/* ── Submit ───────────────────────────────────────────────────────── */}
      {!submitted && (
        <button
          onClick={() => { setSubmitted(true); setFocused(null); }}
          disabled={!allDone}
          style={{
            padding: 14, borderRadius: 14, border: 'none',
            cursor: allDone ? 'pointer' : 'default',
            background: allDone ? colors.brand.coral : colors.surface.s3,
            color: allDone ? '#fff' : colors.text.quaternary,
            fontWeight: 700, fontSize: 14,
          }}
        >
          {allDone ? t('training.submit') : t('training.fillAll', { count: task.gaps.length - answered })}
        </button>
      )}

      {/* ── Review ───────────────────────────────────────────────────────── */}
      {submitted && (
        <>
          <div style={{
            borderRadius: 16, padding: 16, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 11,
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{
                fontFamily: fonts.display, fontSize: 34, fontWeight: 400, lineHeight: 1,
                color: score === task.gaps.length ? colors.semantic.success : colors.text.primary,
              }}>
                {score}
              </span>
              <span style={{ color: colors.text.tertiary, fontSize: 15 }}>/ {task.gaps.length}</span>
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

          {/* Every gap, right or wrong — the correct ones are worth reading too. */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {task.gaps.map((gap) => {
              const chosen = answers[gap.number];
              const ok = chosen === gap.correctIndex;
              return (
                <div key={gap.number} style={{
                  borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
                  border: `1px solid ${ok ? `${colors.semantic.success}33` : `${colors.semantic.error}33`}`,
                  display: 'flex', gap: 10,
                }}>
                  {ok
                    ? <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 3 }} />
                    : <X size={15} style={{ color: colors.semantic.error, flexShrink: 0, marginTop: 3 }} />}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                    <span style={{ fontFamily: fonts.mono, fontSize: 9.5, color: colors.text.quaternary }}>
                      {gap.number} · {gap.tests}
                    </span>
                    <span className="wrap-anywhere" style={{ fontFamily: fonts.display, fontSize: 15.5, color: colors.text.primary }}>
                      {gap.options[gap.correctIndex]}
                      {!ok && chosen !== undefined && (
                        <span style={{
                          color: colors.semantic.error, textDecoration: 'line-through',
                          marginLeft: 8, fontSize: 14,
                        }}>
                          {gap.options[chosen]}
                        </span>
                      )}
                    </span>
                    <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.55 }}>
                      {gap.explanation}
                    </span>
                  </div>
                </div>
              );
            })}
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
      )}
    </div>
  );
}

// ── Bits ────────────────────────────────────────────────────────────────────

function Header({ task, onBack, t }: {
  task: ClozeTask; onBack: () => void; t: (k: string, o?: Record<string, unknown>) => string;
}) {
  return (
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
          {task.level} · {t('training.sprachbausteine')}
        </span>
        <h1 className="wrap-anywhere" style={{
          fontFamily: fonts.display, fontSize: 21, fontWeight: 400, letterSpacing: '-0.02em',
          color: colors.text.primary, margin: '8px 0 0', lineHeight: 1.2,
        }}>
          {task.title}
        </h1>
      </div>
    </div>
  );
}

function ModeCard({ icon, accent, title, body, onClick }: {
  icon: React.ReactNode; accent: string; title: string; body: string; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'flex-start', gap: 12, padding: 15, borderRadius: 16,
        width: '100%', textAlign: 'left', cursor: 'pointer',
        background: colors.surface.s1, border: `1px solid ${accent}44`,
      }}
    >
      <span style={{
        display: 'flex', padding: 9, borderRadius: 11, flexShrink: 0,
        background: `${accent}1A`, color: accent,
      }}>
        {icon}
      </span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
        <span style={{ color: colors.text.primary, fontSize: 15, fontWeight: 700 }}>{title}</span>
        <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.5 }}>
          {body}
        </span>
      </span>
    </button>
  );
}

const navBtn: React.CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  padding: '10px 13px', borderRadius: 11, cursor: 'pointer',
  background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
  color: colors.text.secondary, fontWeight: 600, fontSize: 13,
};

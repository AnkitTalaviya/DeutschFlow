import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, BookOpen, Check, RotateCcw, X } from 'lucide-react';

import type { BankTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';
import { useTaskResume } from '../../hooks/useTaskResume';
import { ResumeBanner } from './ResumeBanner';

/**
 * Wortbank — one shared pool of words for the whole text.
 *
 * The bank is docked to the bottom of the viewport for the same reason the
 * cloze options are: the text is taller than a phone, and a bank you have to
 * scroll to is a bank you cannot compare against what you are reading. Here it
 * matters even more, because the whole point of the format is holding the
 * remaining words in view while deciding.
 *
 * Words are consumed as they are placed and returned when a gap is cleared, so
 * what is left in the bank is always the true remaining choice. That constraint
 * is the exercise: eight gaps and eleven words means the three you rule out are
 * as much a decision as the eight you make.
 */

interface BankTaskPageProps {
  task: BankTask;
  onBack: () => void;
  onOpenTopic?: (topicId: string) => void;
  onComplete?: (result: { correct: number; total: number; weakPoints: string[] }) => void;
}

/** The tab bar is ~50px plus its own safe-area padding — see TabBar. */
const NAV_H = 'calc(50px + max(env(safe-area-inset-bottom), 12px))';
const DOCK_FALLBACK = 150;

export function BankTaskPage({ task, onBack, onOpenTopic, onComplete }: BankTaskPageProps) {
  const { t } = useTranslation();
  /** gap number → index into task.bank */
  const [placed, setPlaced] = useState<Record<number, number | undefined>>({});
  const [focused, setFocused] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [dockH, setDockH] = useState(0);

  const dockEl = useRef<HTMLDivElement | null>(null);

  const parts = useMemo(() => task.text.split(/(\{\{\d+\}\})/g), [task.text]);
  const usedBankIndexes = useMemo(
    () => new Set(Object.values(placed).filter((v): v is number => v !== undefined)),
    [placed],
  );

  const filled = Object.values(placed).filter((v) => v !== undefined).length;
  const allDone = filled === task.gaps.length;
  const score = task.gaps.filter((g) => {
    const at = placed[g.number];
    return at !== undefined && task.bank[at] === g.answer;
  }).length;

  const weakPoints = useMemo(() => {
    const seen = new Map<string, string | undefined>();
    for (const g of task.gaps) {
      const at = placed[g.number];
      const right = at !== undefined && task.bank[at] === g.answer;
      if (!right && !seen.has(g.tests)) seen.set(g.tests, g.topicId);
    }
    return [...seen.entries()].map(([tests, topicId]) => ({ tests, topicId }));
  }, [placed, task.gaps, task.bank]);

  useEffect(() => {
    const el = dockEl.current;
    if (!el) { setDockH(0); return; }
    const measure = () => setDockH(el.offsetHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [submitted, focused]);

  /** Open the first empty gap, so the screen never starts in a dead state. */
  useEffect(() => {
    if (submitted) return;
    setFocused((cur) => cur ?? task.gaps[0]?.number ?? null);
  }, [submitted, task.gaps]);

  const place = (bankIndex: number) => {
    if (submitted || focused === null) return;
    const next = { ...placed };
    // A word can only sit in one gap; taking it from elsewhere frees that gap,
    // which is why the next focus is derived from `next` and not from `placed`.
    for (const [n, at] of Object.entries(next)) {
      if (at === bankIndex) next[Number(n)] = undefined;
    }
    next[focused] = bankIndex;
    setPlaced(next);
    const nextEmpty = task.gaps.find((g) => next[g.number] === undefined);
    setFocused(nextEmpty ? nextEmpty.number : null);
  };

  const clearGap = (n: number) => {
    if (submitted) return;
    setPlaced((prev) => ({ ...prev, [n]: undefined }));
    setFocused(n);
  };

  const submit = () => {
    setSubmitted(true);
    setFocused(null);
    onComplete?.({
      correct: score,
      total: task.gaps.length,
      weakPoints: weakPoints.map((w) => w.tests),
    });
  };

  const reset = () => { setPlaced({}); setSubmitted(false); setFocused(task.gaps[0]?.number ?? null); };


  const resume = useTaskResume({
    taskId: task.id,
    label: task.title,
    answers: placed,
    answeredCount: Object.values(placed).filter((v) => v !== undefined && v !== null && (Array.isArray(v) ? v.length > 0 : String(v).length > 0)).length,
    total: task.gaps.length,
    finished: submitted,
    onRestore: (saved) => setPlaced(saved),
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
            textTransform: 'uppercase', color: colors.semantic.success,
            background: `${colors.semantic.success}1A`, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {t('training.formatBank')}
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
          total={task.gaps.length}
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
          {t('training.extraWordsNote')}
        </span>
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary }}>
          {filled}/{task.gaps.length}
        </span>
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
            const at = placed[n];
            const word = at !== undefined ? task.bank[at] : undefined;
            const right = submitted && word === gap.answer;
            const wrong = submitted && word !== gap.answer;
            return (
              <button
                key={i}
                onClick={() => {
                  if (submitted) return;
                  if (word !== undefined) clearGap(n); else setFocused(n);
                }}
                aria-label={`${t('training.gap')} ${n}`}
                style={{
                  display: 'inline-flex', alignItems: 'baseline', gap: 5,
                  minWidth: 74, justifyContent: 'center',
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
                    : word !== undefined ? colors.text.primary : colors.text.quaternary,
                }}
              >
                <span style={{ fontFamily: fonts.mono, fontSize: 9, opacity: 0.65 }}>{n}</span>
                {submitted && wrong ? gap.answer : (word ?? '＿＿')}
              </button>
            );
          })}
        </p>
      </div>

      {/* ── The bank, docked ─────────────────────────────────────────────── */}
      {!submitted && (
        <div ref={dockEl} style={{
          position: 'fixed', bottom: NAV_H, zIndex: 60,
          left: '50%', transform: 'translateX(-50%)',
          width: 'calc(100% - 28px)', maxWidth: 560,
          maxHeight: '42dvh', overflowY: 'auto',
          borderRadius: 18, padding: 13, background: colors.surface.s1,
          border: `1px solid ${colors.brand.coral}55`,
          boxShadow: '0 -10px 34px rgba(0,0,0,0.45)',
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: colors.brand.coral, flex: 1,
            }}>
              {focused !== null
                ? `${t('training.gap')} ${focused}`
                : t('training.wordBank')}
            </span>
            <span style={{ fontFamily: fonts.mono, fontSize: 10.5, color: colors.text.quaternary }}>
              {t('training.wordsLeft', { count: task.bank.length - usedBankIndexes.size })}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {task.bank.map((word, i) => {
              const used = usedBankIndexes.has(i);
              return (
                <button
                  key={i}
                  onClick={() => place(i)}
                  disabled={used || focused === null}
                  style={{
                    padding: '8px 11px', borderRadius: 10,
                    cursor: used || focused === null ? 'default' : 'pointer',
                    fontFamily: fonts.display, fontSize: 15,
                    background: used ? 'transparent' : colors.surface.s2,
                    border: `1px solid ${used ? colors.line.soft : colors.line.default}`,
                    color: used ? colors.text.quaternary : colors.text.primary,
                    textDecoration: used ? 'line-through' : 'none',
                    opacity: used ? 0.5 : 1,
                  }}
                >
                  {word}
                </button>
              );
            })}
          </div>

          <span style={{ color: colors.text.quaternary, fontSize: 11.5, lineHeight: 1.45 }}>
            {focused === null ? t('training.tapGapThenWord') : t('training.returnWord')}
          </span>

          {allDone && (
            <button
              onClick={submit}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                padding: 12, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: colors.brand.coral, color: '#fff', fontWeight: 700, fontSize: 14,
              }}
            >
              <Check size={14} />{t('training.submit')}
            </button>
          )}
        </div>
      )}

      {!submitted && <div aria-hidden style={{ height: (dockH || DOCK_FALLBACK) + 16, flexShrink: 0 }} />}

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

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {task.gaps.map((gap) => {
              const at = placed[gap.number];
              const word = at !== undefined ? task.bank[at] : undefined;
              const ok = word === gap.answer;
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
                    <span className="wrap-anywhere" style={{
                      fontFamily: fonts.display, fontSize: 15.5, color: colors.text.primary,
                    }}>
                      {gap.answer}
                      {!ok && word !== undefined && (
                        <span style={{
                          color: colors.semantic.error, textDecoration: 'line-through',
                          marginLeft: 8, fontSize: 14,
                        }}>
                          {word}
                        </span>
                      )}
                    </span>
                    <span className="wrap-anywhere" style={{
                      color: colors.text.secondary, fontSize: 13, lineHeight: 1.55,
                    }}>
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

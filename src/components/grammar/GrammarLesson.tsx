import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, Eye, Layers, Lightbulb, RotateCcw, Scale, Sparkles, Target, X } from 'lucide-react';

import type { GrammarLessonContent } from '../../data/grammarTopics';
import type { GrammarExample } from '../../data/grammarTopics';
import { cn } from '../../lib/utils';
import { colors, fonts, radius } from '../../lib/theme/tokens';

/**
 * The lesson as a sequence of one-screen steps instead of one long scroll.
 *
 * The old page rendered ~39 identical <p> tags in a single card: everything the
 * topic knew, at once, with no hierarchy. This walks the same content one idea
 * at a time and puts a retrieval check between the sections, which is the part
 * that actually moves retention. Nothing here invents content — every step is
 * built from fields that were already authored, including `checks`, which the
 * app had never rendered at all.
 *
 * Deep detail (`detail`, up to 21 lines) is never shown up front. It sits behind
 * a per-step disclosure so a learner who wants the long version can have it and
 * everyone else is not made to scroll past it.
 */

type Step =
  | { kind: 'rule' }
  | { kind: 'check'; index: number }
  | { kind: 'patterns' }
  | { kind: 'mistakes' }
  | { kind: 'compare' }
  | { kind: 'tips' }
  | { kind: 'recap' }
  | { kind: 'summary' };

export interface RelatedTopicLink {
  id: string;
  title: string;
}

interface GrammarLessonProps {
  lesson: GrammarLessonContent;
  examples: GrammarExample[];
  exampleNotes?: Record<string, string>;
  textClass: string;
  /** Fired when the learner reaches the final step. */
  onComplete?: () => void;
  onStartQuiz: () => void;
  quizCount: number;
  /** Resolved neighbours offered after the summary, to keep the run going. */
  related?: RelatedTopicLink[];
  onOpenTopic?: (id: string) => void;
}

const GENDER_RE = /\b(der|die|das|den|dem|des)\b/gi;
const GENDER_OF: Record<string, 'der' | 'die' | 'das'> = {
  der: 'der', den: 'der', dem: 'der', des: 'der',
  die: 'die',
  das: 'das',
};

/** Colour the article inside a German sentence using the gender tokens. */
function ColouredGerman({ text, size = 15 }: { text: string; size?: number }) {
  const parts = useMemo(() => {
    const out: { text: string; gender?: 'der' | 'die' | 'das' }[] = [];
    let last = 0;
    for (const m of text.matchAll(GENDER_RE)) {
      const at = m.index ?? 0;
      if (at > last) out.push({ text: text.slice(last, at) });
      out.push({ text: m[0], gender: GENDER_OF[m[0].toLowerCase()] });
      last = at + m[0].length;
    }
    if (last < text.length) out.push({ text: text.slice(last) });
    return out;
  }, [text]);

  return (
    <span style={{ fontSize: size, lineHeight: 1.5, color: colors.text.primary, fontWeight: 600 }}>
      {parts.map((p, i) =>
        p.gender ? (
          <span key={i} style={{ color: colors.gender[p.gender], fontWeight: 800 }}>{p.text}</span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  );
}

function StepLabel({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: colors.text.quaternary }}>
      {icon}
      <p style={{
        fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.14em',
        textTransform: 'uppercase', margin: 0,
      }}>
        {children}
      </p>
    </div>
  );
}

/** Collapsible long-form detail. Closed by default, on purpose. */
function DeepDive({ lines, label, textClass }: { lines: string[]; label: string; textClass: string }) {
  const [open, setOpen] = useState(false);
  if (lines.length === 0) return null;
  return (
    <div style={{ marginTop: 4 }}>
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
          padding: 0, cursor: 'pointer', color: colors.brand.coral,
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 700,
          letterSpacing: '0.12em', textTransform: 'uppercase',
        }}
        aria-expanded={open}
      >
        {open ? <X size={12} /> : <Eye size={12} />}
        {label} {!open && `(${lines.length})`}
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {lines.map((line, i) => (
            <p key={i} className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.secondary, margin: 0 }}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

/** One retrieval check: think first, then reveal. */
function CheckStep({
  check, textClass, onAnswered,
}: {
  check: { question: string; answer: string; explanation?: string };
  textClass: string;
  onAnswered: () => void;
}) {
  const { t } = useTranslation();
  const [revealed, setRevealed] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <StepLabel icon={<Target size={13} />}>{t('grammarLesson.check')}</StepLabel>
      <p
        className={cn('wrap-anywhere', textClass)}
        style={{ color: colors.text.primary, fontWeight: 700, fontSize: 18, margin: 0, lineHeight: 1.35 }}
      >
        {check.question}
      </p>

      {!revealed ? (
        <button
          onClick={() => { setRevealed(true); onAnswered(); }}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            padding: '14px 18px', borderRadius: radius.xl,
            background: colors.surface.s3, border: `1px solid ${colors.line.default}`,
            color: colors.text.secondary, fontWeight: 700, fontSize: 14, cursor: 'pointer',
          }}
        >
          <Eye size={15} />
          {t('grammarLesson.reveal')}
        </button>
      ) : (
        <div style={{
          borderRadius: radius.xl, padding: 16,
          background: 'rgba(107,226,181,0.08)', border: `1px solid ${colors.semantic.success}44`,
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
            <Check size={16} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 2 }} />
            <ColouredGerman text={check.answer} size={16} />
          </div>
          {check.explanation && (
            <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.tertiary, margin: 0 }}>
              {check.explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Recap round: tap a card to flip it. Fast reinforcement without re-reading. */
function RecapStep({ cards, textClass }: { cards: { front: string; back: string }[]; textClass: string }) {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <>
      <StepLabel icon={<Layers size={13} />}>
        {t('grammarLesson.recap')} · {flipped.size}/{cards.length}
      </StepLabel>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {cards.map((c, i) => {
          const open = flipped.has(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              aria-expanded={open}
              style={{
                textAlign: 'left', width: '100%', cursor: 'pointer',
                borderRadius: radius.xl, padding: '13px 15px',
                background: open ? 'rgba(123,140,255,0.08)' : colors.surface.s2,
                border: `1px solid ${open ? `${colors.semantic.ai}44` : 'transparent'}`,
                display: 'flex', flexDirection: 'column', gap: open ? 7 : 0,
                transition: 'background 200ms cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <span style={{ color: colors.text.primary, fontWeight: 700, fontSize: 15, lineHeight: 1.4 }}>
                {c.front}
              </span>
              {open ? (
                <ColouredGerman text={c.back} size={15} />
              ) : (
                <span style={{
                  fontFamily: fonts.mono, fontSize: 9, fontWeight: 700, letterSpacing: '0.12em',
                  textTransform: 'uppercase', color: colors.text.quaternary, marginTop: 5,
                }}>
                  {t('grammarLesson.tapToFlip')}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function GrammarLesson({
  lesson, examples, exampleNotes, textClass, onComplete, onStartQuiz, quizCount,
  related = [], onOpenTopic,
}: GrammarLessonProps) {
  const { t } = useTranslation();

  // Build the step list from whatever this topic actually has. A check is
  // slotted after each content section so retrieval is spaced through the
  // lesson rather than saved for the quiz.
  const steps = useMemo<Step[]>(() => {
    const out: Step[] = [{ kind: 'rule' }];
    let check = 0;
    const pushCheck = () => {
      if (check < lesson.checks.length) out.push({ kind: 'check', index: check++ });
    };
    pushCheck();
    if (lesson.patterns.length) { out.push({ kind: 'patterns' }); pushCheck(); }
    if (lesson.mistakes.length) { out.push({ kind: 'mistakes' }); pushCheck(); }
    if (lesson.comparisons.length) { out.push({ kind: 'compare' }); pushCheck(); }
    if (lesson.tips.length) { out.push({ kind: 'tips' }); pushCheck(); }
    if (lesson.recap.length) out.push({ kind: 'recap' });
    out.push({ kind: 'summary' });
    return out;
  }, [lesson]);

  const [at, setAt] = useState(0);
  const [checksDone, setChecksDone] = useState(0);
  const step = steps[at];
  const isLast = at === steps.length - 1;

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, next));
    setAt(clamped);
    if (clamped === steps.length - 1) onComplete?.();
  };

  const heroExamples = examples.slice(0, 2);

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* progress dots */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
        {steps.map((s, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Step ${i + 1}`}
            style={{
              height: 4, flex: 1, borderRadius: 2, border: 'none', padding: 0, cursor: 'pointer',
              background: i <= at
                ? (s.kind === 'check' ? colors.semantic.success : colors.brand.coral)
                : colors.surface.s3,
              transition: 'background 250ms cubic-bezier(0.16,1,0.3,1)',
            }}
          />
        ))}
      </div>

      <div style={{
        borderRadius: radius['3xl'], background: colors.surface.s1,
        border: `1px solid ${colors.line.default}`, padding: 20,
        display: 'flex', flexDirection: 'column', gap: 16, minHeight: 260,
      }}>
        {/* ── Die Regel ──────────────────────────────────────────────────── */}
        {step.kind === 'rule' && (
          <>
            <StepLabel icon={<Sparkles size={13} />}>{t('grammarLesson.rule')}</StepLabel>
            <p
              className="wrap-anywhere"
              style={{
                fontFamily: fonts.display, fontSize: 21, fontWeight: 700, lineHeight: 1.3,
                color: colors.text.primary, margin: 0,
              }}
            >
              {lesson.coreRule}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {heroExamples.map((ex) => (
                <div
                  key={ex.german}
                  style={{
                    borderRadius: radius.xl, padding: 14, background: colors.surface.s2,
                    display: 'flex', flexDirection: 'column', gap: 5,
                  }}
                >
                  <ColouredGerman text={ex.german} size={16} />
                  <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.tertiary, margin: 0 }}>
                    {exampleNotes?.[ex.german] ?? ex.english}
                  </p>
                </div>
              ))}
            </div>
            <DeepDive lines={lesson.detail} label={t('grammarLesson.moreDetail')} textClass={textClass} />
          </>
        )}

        {/* ── Retrieval check ────────────────────────────────────────────── */}
        {step.kind === 'check' && (
          <CheckStep
            key={step.index}
            check={lesson.checks[step.index]}
            textClass={textClass}
            onAnswered={() => setChecksDone((n) => n + 1)}
          />
        )}

        {/* ── Muster ─────────────────────────────────────────────────────── */}
        {step.kind === 'patterns' && (
          <>
            <StepLabel icon={<Target size={13} />}>{t('grammarLesson.patterns')}</StepLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lesson.patterns.map((p, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: radius.lg, padding: '11px 14px',
                    background: colors.surface.s2, borderLeft: `3px solid ${colors.brand.coral}`,
                  }}
                >
                  <span style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.text.primary, fontWeight: 600 }}>
                    {p}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Typische Fehler ────────────────────────────────────────────── */}
        {step.kind === 'mistakes' && (
          <>
            <StepLabel icon={<X size={13} />}>{t('grammarLesson.mistakes')}</StepLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lesson.mistakes.map((m, i) => (
                <div key={i} style={{
                  borderRadius: radius.xl, padding: 14, background: colors.surface.s2,
                  display: 'flex', flexDirection: 'column', gap: 8,
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <X size={15} style={{ color: colors.semantic.error, flexShrink: 0, marginTop: 3 }} />
                    <span style={{ color: colors.text.secondary, fontSize: 15, lineHeight: 1.45 }}>{m.wrong}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                    <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 3 }} />
                    <ColouredGerman text={m.right} size={15} />
                  </div>
                  <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.tertiary, margin: '2px 0 0 23px' }}>
                    {m.why}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Vergleich ──────────────────────────────────────────────────── */}
        {step.kind === 'compare' && (
          <>
            <StepLabel icon={<Scale size={13} />}>{t('grammarLesson.compare')}</StepLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {lesson.comparisons.map((c, i) => (
                <div key={i} style={{
                  borderRadius: radius.xl, padding: 14, background: colors.surface.s2,
                  borderLeft: `3px solid ${colors.semantic.ai}`,
                }}>
                  <p style={{
                    color: colors.text.primary, fontWeight: 700, fontSize: 15, margin: '0 0 5px',
                  }}>
                    {c.concept}
                  </p>
                  <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.secondary, margin: 0 }}>
                    {c.explanation}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Merksätze ──────────────────────────────────────────────────── */}
        {step.kind === 'tips' && (
          <>
            <StepLabel icon={<Lightbulb size={13} />}>{t('grammarLesson.tips')}</StepLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {lesson.tips.map((tip, i) => (
                <div key={i} style={{
                  borderRadius: radius.xl, padding: 14,
                  background: 'rgba(255,178,62,0.08)', border: `1px solid ${colors.semantic.attention}33`,
                  display: 'flex', alignItems: 'flex-start', gap: 9,
                }}>
                  <Lightbulb size={15} style={{ color: colors.semantic.attention, flexShrink: 0, marginTop: 2 }} />
                  <span style={{ color: colors.text.secondary, fontSize: 15, lineHeight: 1.45 }}>{tip}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Wiederholung (flip cards) ──────────────────────────────────── */}
        {step.kind === 'recap' && <RecapStep cards={lesson.recap} textClass={textClass} />}

        {/* ── Zusammenfassung ────────────────────────────────────────────── */}
        {step.kind === 'summary' && (
          <>
            <StepLabel icon={<Check size={13} />}>{t('grammarLesson.summary')}</StepLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {lesson.summary.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                  <div style={{
                    width: 17, height: 17, borderRadius: 5, flexShrink: 0, marginTop: 2,
                    background: 'rgba(107,226,181,0.14)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Check size={11} style={{ color: colors.semantic.success }} />
                  </div>
                  <span style={{ color: colors.text.secondary, fontSize: 15, lineHeight: 1.45 }}>{s}</span>
                </div>
              ))}
            </div>
            {checksDone > 0 && (
              <p style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 700, letterSpacing: '0.12em',
                textTransform: 'uppercase', color: colors.text.quaternary, margin: '4px 0 0',
              }}>
                {t('grammarLesson.checksDone', { count: checksDone })}
              </p>
            )}

            {/* Finishing a topic should hand straight to the next one rather
                than dead-ending on a summary. */}
            {related.length > 0 && onOpenTopic && (
              <div style={{
                borderTop: `1px solid ${colors.line.default}`, paddingTop: 14, marginTop: 4,
                display: 'flex', flexDirection: 'column', gap: 9,
              }}>
                <StepLabel icon={<ArrowRight size={13} />}>{t('grammarLesson.nextUp')}</StepLabel>
                {related.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => onOpenTopic(r.id)}
                    style={{
                      textAlign: 'left', cursor: 'pointer', width: '100%',
                      borderRadius: radius.lg, padding: '12px 14px',
                      background: colors.surface.s2, border: `1px solid ${colors.line.default}`,
                      color: colors.text.secondary, fontSize: 14, fontWeight: 600,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                    }}
                  >
                    <span className="wrap-anywhere">{r.title}</span>
                    <ArrowRight size={14} style={{ color: colors.brand.coral, flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {at > 0 && (
          <button
            onClick={() => go(at - 1)}
            style={{
              padding: '13px 16px', borderRadius: radius.xl, background: colors.surface.s2,
              border: `1px solid ${colors.line.default}`, color: colors.text.tertiary,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
            }}
            aria-label={t('grammarLesson.back')}
          >
            <RotateCcw size={15} />
          </button>
        )}
        <button
          onClick={() => (isLast ? onStartQuiz() : go(at + 1))}
          style={{
            flex: 1, padding: '14px 20px', borderRadius: radius.xl, border: 'none',
            background: colors.brand.coral, color: '#fff', fontWeight: 800, fontSize: 15,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          {isLast ? t('grammarLesson.toQuiz', { count: quizCount }) : t('grammarLesson.next')}
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}

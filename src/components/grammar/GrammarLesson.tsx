import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Blocks, Check, Eye, Layers, Library, Lightbulb, PenLine, RotateCcw, Scale, Sparkles, Target, X } from 'lucide-react';

import type { GrammarExample, GrammarLessonContent } from '../../data/grammarTopics';
import { cn } from '../../lib/utils';
import { colors, fonts, radius } from '../../lib/theme/tokens';
import type { ActivityResult } from './LessonActivities';
import {
  BlankActivity, BuildActivity, ChoiceActivity, MatchActivity, RecallActivity, TrueFalseActivity,
} from './LessonActivities';
import { PatternCards } from './PatternCards';

/**
 * The lesson as a sequence of one-screen steps instead of one long scroll.
 *
 * The old page rendered ~39 identical <p> tags in a single card: everything the
 * topic knew, at once, with no hierarchy. This walks the same content one idea
 * at a time and puts a retrieval check between the sections, which is the part
 * that actually moves retention. Nothing here invents content — every step is
 * built from fields that were already authored, including `checks` and `recap`,
 * which the app had never rendered at all.
 *
 * Visual language follows df_design/deutschflow-design-v3.jsx (ScreenGrammarRef
 * and ScreenPlacementQuiz): pill eyebrows in the section's own colour, German
 * set in Fraunces rather than the UI sans, a hairline progress bar with a mono
 * counter, and the one thing worth remembering in a coral-glow callout.
 */

type Step =
  | { kind: 'rule' }
  | { kind: 'patterns' }
  | { kind: 'compare' }
  | { kind: 'tips' }
  | { kind: 'summary' }
  // activities — each one requires an answer before it gives feedback
  | { kind: 'choice'; index: number }
  | { kind: 'blank'; index: number }
  | { kind: 'build'; index: number }
  | { kind: 'truefalse'; index: number }
  | { kind: 'recall'; index: number }
  | { kind: 'match' };

/**
 * `commonMistakes` is a wrong form plus the correct one. That is already a
 * true/false item — half the time show the wrong sentence (answer: falsch),
 * half the time the corrected one (answer: richtig). Alternating by index
 * keeps it deterministic, so a learner returning to a topic sees the same
 * questions rather than a reshuffle.
 */
function toTrueFalse(m: { wrong: string; why: string; right: string }, i: number) {
  const showCorrect = i % 2 === 1;
  return {
    sentence: showCorrect ? m.right : m.wrong.replace(/^„|["“”]|“ sagen\.$|\ssagen\.$/g, '').trim(),
    isCorrect: showCorrect,
    explanation: showCorrect ? m.why : `${m.why} Richtig: ${m.right}`,
  };
}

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
  /**
   * Decks that drill this topic, by theme label. A rule the learner has just
   * read is worth very little until it meets words, so the summary offers the
   * deck as well as the next topic.
   */
  decks?: string[];
  onOpenDeck?: (theme: string) => void;
}

// ── Design primitives, lifted from the v3 reference ──────────────────────────

/** Eyebrow as a tinted pill rather than loose grey text (ScreenGrammarRef). */
function Eyebrow({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span
      style={{
        fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
        textTransform: 'uppercase', color: tone, background: `${tone}1A`,
        padding: '4px 9px', borderRadius: 6, display: 'inline-flex',
        alignItems: 'center', gap: 6, alignSelf: 'flex-start',
      }}
    >
      {children}
    </span>
  );
}

/** German is the content, so it gets the display face — never the UI sans. */
function German({ text, size = 16, block }: { text: string; size?: number; block?: boolean }) {
  const parts = useMemo(() => splitArticles(text), [text]);
  return (
    <span
      className="wrap-anywhere"
      style={{
        fontFamily: fonts.display, fontSize: size, lineHeight: 1.4,
        color: colors.text.primary, fontWeight: 400,
        display: block ? 'block' : 'inline',
      }}
    >
      {parts.map((p, i) =>
        p.gender ? (
          <span key={i} style={{ color: colors.gender[p.gender], fontWeight: 600 }}>{p.text}</span>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  );
}

const GENDER_RE = /\b(der|die|das|den|dem|des)\b/gi;
const GENDER_OF: Record<string, 'der' | 'die' | 'das'> = {
  der: 'der', den: 'der', dem: 'der', des: 'der', die: 'die', das: 'das',
};

function splitArticles(text: string) {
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
}

/** The single takeaway, in the coral-glow treatment from the reference. */
function GlowNote({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      background: colors.brand.coralGlow, borderRadius: 10, padding: '11px 13px',
      fontSize: 12.5, color: colors.text.mid, lineHeight: 1.5,
    }}>
      {children}
    </div>
  );
}

const CARD: React.CSSProperties = {
  background: colors.surface.s1,
  borderRadius: 16,
  border: `1px solid ${colors.line.soft}`,
  padding: 16,
};

/** Collapsible long-form detail. Closed by default, on purpose. */
function DeepDive({ lines, label, textClass }: { lines: string[]; label: string; textClass: string }) {
  const [open, setOpen] = useState(false);
  if (lines.length === 0) return null;
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{
          display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
          padding: 0, cursor: 'pointer', color: colors.brand.coral,
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600,
          letterSpacing: '0.1em', textTransform: 'uppercase',
        }}
      >
        {open ? <X size={12} /> : <Eye size={12} />}
        {label}{!open && ` · ${lines.length}`}
      </button>
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 12 }}>
          {lines.map((line, i) => (
            <p key={i} className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid, margin: 0 }}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export function GrammarLesson({
  lesson, examples, exampleNotes, textClass, onComplete, onStartQuiz, quizCount,
  related = [], onOpenTopic, decks = [], onOpenDeck,
}: GrammarLessonProps) {
  const { t } = useTranslation();

  // Every content screen is followed by something the learner has to answer,
  // and the mistakes list becomes a true/false round instead of a read. The
  // result is more activity screens than reading screens.
  const steps = useMemo<Step[]>(() => {
    const out: Step[] = [{ kind: 'rule' }];
    let c = 0, b = 0, s = 0, tf = 0, rc = 0;
    const choice = () => { if (c < lesson.choices.length) out.push({ kind: 'choice', index: c++ }); };
    const blank = () => { if (b < lesson.blanks.length) out.push({ kind: 'blank', index: b++ }); };
    const build = () => { if (s < lesson.builds.length) out.push({ kind: 'build', index: s++ }); };
    const trueFalse = () => { if (tf < lesson.mistakes.length) out.push({ kind: 'truefalse', index: tf++ }); };
    const recall = () => { if (rc < lesson.checks.length) out.push({ kind: 'recall', index: rc++ }); };

    choice();
    if (lesson.patterns.length) out.push({ kind: 'patterns' });
    blank();
    recall();
    trueFalse();
    choice();
    if (lesson.comparisons.length) out.push({ kind: 'compare' });
    blank();
    trueFalse();
    build();
    recall();
    if (lesson.tips.length) out.push({ kind: 'tips' });
    choice();
    if (lesson.recap.length >= 2) out.push({ kind: 'match' });
    build();
    out.push({ kind: 'summary' });
    return out;
  }, [lesson]);

  const [at, setAt] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const step = steps[at];
  const isLast = at === steps.length - 1;
  const activityCount = steps.filter((x) =>
    x.kind === 'choice' || x.kind === 'blank' || x.kind === 'build'
    || x.kind === 'truefalse' || x.kind === 'recall' || x.kind === 'match').length;

  const record = (r: ActivityResult) =>
    setScore((prev) => ({ right: prev.right + (r.correct ? 1 : 0), total: prev.total + 1 }));

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, next));
    setAt(clamped);
    if (clamped === steps.length - 1) onComplete?.();
  };

  // Distractors for a blank come from the other blanks in the same topic, so
  // they are always plausible answers of the right kind.
  const blankPool = useMemo(() => lesson.blanks.map((x) => x.answer), [lesson.blanks]);
  const recallPool = useMemo(() => lesson.checks.map((x) => x.answer), [lesson.checks]);

  // Scaffolding passed to every activity: the rule stays on screen, and a
  // different memory hook is offered behind the Tipp button each time so the
  // learner is not shown the same one five times.
  const support = (n: number) => ({
    rule: lesson.coreRule,
    tip: lesson.tips.length ? lesson.tips[n % lesson.tips.length] : undefined,
  });

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* hairline progress + mono counter (ScreenPlacementQuiz) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1, height: 3, background: colors.surface.s3, borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            width: `${((at + 1) / steps.length) * 100}%`, height: '100%',
            background: colors.brand.coral, borderRadius: 2,
            transition: 'width 350ms cubic-bezier(0.16,1,0.3,1)',
          }} />
        </div>
        <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.secondary }}>
          {at + 1}/{steps.length}
        </span>
      </div>

      <div style={{ ...CARD, display: 'flex', flexDirection: 'column', gap: 14, minHeight: 250 }}>
        {/* ── Die Regel ──────────────────────────────────────────────────── */}
        {step.kind === 'rule' && (
          <>
            <Eyebrow tone={colors.brand.coral}>
              <Sparkles size={11} />{t('grammarLesson.rule')}
            </Eyebrow>
            <p style={{
              fontFamily: fonts.display, fontSize: 24, fontWeight: 400, letterSpacing: '-0.02em',
              lineHeight: 1.25, color: colors.text.primary, margin: 0,
            }}>
              {lesson.coreRule}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {examples.slice(0, 2).map((ex) => (
                <div key={ex.german} style={{
                  borderRadius: 14, padding: '12px 14px', background: colors.surface.s2,
                  display: 'flex', flexDirection: 'column', gap: 4,
                }}>
                  <German text={ex.german} size={16} block />
                  <span style={{ color: colors.text.secondary, fontSize: 12.5, lineHeight: 1.45 }}>
                    {exampleNotes?.[ex.german] ?? ex.english}
                  </span>
                </div>
              ))}
            </div>
            <DeepDive lines={lesson.detail} label={t('grammarLesson.moreDetail')} textClass={textClass} />
          </>
        )}

        {/* ── Activities ─────────────────────────────────────────────────── */}
        {step.kind === 'choice' && (
          <>
            <Eyebrow tone={colors.semantic.success}>
              <Target size={11} />{t('grammarLesson.chooseOne')}
            </Eyebrow>
            <ChoiceActivity key={`c${step.index}`} item={lesson.choices[step.index]} support={support(step.index)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {step.kind === 'blank' && (
          <>
            <Eyebrow tone={colors.semantic.ai}>
              <PenLine size={11} />{t('grammarLesson.fillGap')}
            </Eyebrow>
            <BlankActivity key={`b${step.index}`} item={lesson.blanks[step.index]} distractors={blankPool} support={support(step.index + 1)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {step.kind === 'truefalse' && (
          <>
            <Eyebrow tone={colors.semantic.error}>
              <Scale size={11} />{t('grammarLesson.rightOrWrong')}
            </Eyebrow>
            <TrueFalseActivity key={`t${step.index}`} item={toTrueFalse(lesson.mistakes[step.index], step.index)} support={support(step.index + 2)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {step.kind === 'build' && (
          <>
            <Eyebrow tone={colors.brand.coral}>
              <Blocks size={11} />{t('grammarLesson.buildSentence')}
            </Eyebrow>
            <BuildActivity key={`s${step.index}`} item={lesson.builds[step.index]} support={support(step.index + 3)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {step.kind === 'recall' && (
          <>
            <Eyebrow tone={colors.semantic.success}>
              <Target size={11} />{t('grammarLesson.recall')}
            </Eyebrow>
            <RecallActivity key={`r${step.index}`} item={lesson.checks[step.index]} pool={recallPool} support={support(step.index + 4)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {step.kind === 'match' && (
          <>
            <Eyebrow tone={colors.semantic.attention}>
              <Layers size={11} />{t('grammarLesson.matchGame')}
            </Eyebrow>
            <MatchActivity pairs={lesson.recap} support={support(4)} textClass={textClass} onAnswer={record} />
          </>
        )}

        {/* ── Muster ─────────────────────────────────────────────────────── */}
        {step.kind === 'patterns' && (
          <>
            <Eyebrow tone={colors.brand.coral}>
              <Target size={11} />{t('grammarLesson.patterns')}
            </Eyebrow>
            <PatternCards
              patterns={lesson.patterns}
              examples={examples}
              exampleNotes={exampleNotes}
              textClass={textClass}
            />
          </>
        )}


        {/* ── Vergleich ──────────────────────────────────────────────────── */}
        {step.kind === 'compare' && (
          <>
            <Eyebrow tone={colors.semantic.ai}>
              <Scale size={11} />{t('grammarLesson.compare')}
            </Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {lesson.comparisons.map((c, i) => (
                <div key={i} style={{
                  borderRadius: 14, padding: 14, background: colors.surface.s2,
                  borderLeft: `2px solid ${colors.semantic.ai}`,
                }}>
                  <p style={{
                    fontFamily: fonts.display, fontSize: 16, fontWeight: 400,
                    color: colors.text.primary, margin: '0 0 5px', lineHeight: 1.3,
                  }}>
                    {c.concept}
                  </p>
                  <span style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.5 }}>
                    {c.explanation}
                  </span>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Merksätze ──────────────────────────────────────────────────── */}
        {step.kind === 'tips' && (
          <>
            <Eyebrow tone={colors.semantic.attention}>
              <Lightbulb size={11} />{t('grammarLesson.tips')}
            </Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lesson.tips.map((tip, i) => (
                <div key={i} style={{
                  borderRadius: 14, padding: '12px 14px',
                  background: 'rgba(255,178,62,0.07)', border: `1px solid ${colors.semantic.attention}2E`,
                  display: 'flex', alignItems: 'flex-start', gap: 9,
                }}>
                  <Lightbulb size={14} style={{ color: colors.semantic.attention, flexShrink: 0, marginTop: 3 }} />
                  <span style={{ color: colors.text.mid, fontSize: 14, lineHeight: 1.45 }}>{tip}</span>
                </div>
              ))}
            </div>
          </>
        )}


        {/* ── Zusammenfassung ────────────────────────────────────────────── */}
        {step.kind === 'summary' && (
          <>
            <Eyebrow tone={colors.semantic.success}>
              <Check size={11} />{t('grammarLesson.summary')}
            </Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {lesson.summary.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9 }}>
                  <Check size={14} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 3 }} />
                  <span style={{ color: colors.text.mid, fontSize: 14, lineHeight: 1.45 }}>{s}</span>
                </div>
              ))}
            </div>

            {score.total > 0 && (
              <GlowNote>
                <span style={{ color: colors.brand.coral, fontWeight: 600 }}>
                  {t('grammarLesson.score', { right: score.right, total: score.total })}
                </span>
              </GlowNote>
            )}

            {/* A rule with nowhere to go is a rule that fades by tomorrow.
                Offered above the next topic on purpose: practising what was
                just read beats moving straight on to the next rule. */}
            {decks.length > 0 && onOpenDeck && (
              <div style={{
                borderTop: `1px solid ${colors.line.soft}`, paddingTop: 14, marginTop: 2,
                display: 'flex', flexDirection: 'column', gap: 7,
              }}>
                <Eyebrow tone={colors.brand.coral}>
                  <Library size={11} />{t('grammarLesson.practiceDeck')}
                </Eyebrow>
                {decks.map((theme) => (
                  <button
                    key={theme}
                    onClick={() => onOpenDeck(theme)}
                    style={{
                      textAlign: 'left', cursor: 'pointer', width: '100%',
                      borderRadius: 12, padding: '11px 13px',
                      background: colors.surface.s2,
                      border: `1px solid ${colors.brand.coral}44`,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                    }}
                  >
                    <span
                      className="wrap-anywhere"
                      style={{ fontFamily: fonts.display, fontSize: 14.5, color: colors.text.mid }}
                    >
                      {theme}
                    </span>
                    <ArrowRight size={14} style={{ color: colors.brand.coral, flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            )}

            {/* Finishing a topic should hand straight to the next one rather
                than dead-ending on a summary. */}
            {related.length > 0 && onOpenTopic && (
              <div style={{
                borderTop: `1px solid ${colors.line.soft}`, paddingTop: 14, marginTop: 2,
                display: 'flex', flexDirection: 'column', gap: 7,
              }}>
                <Eyebrow tone={colors.text.tertiary}>
                  <ArrowRight size={11} />{t('grammarLesson.nextUp')}
                </Eyebrow>
                {related.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => onOpenTopic(r.id)}
                    style={{
                      textAlign: 'left', cursor: 'pointer', width: '100%',
                      borderRadius: 12, padding: '11px 13px',
                      background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
                    }}
                  >
                    <span
                      className="wrap-anywhere"
                      style={{ fontFamily: fonts.display, fontSize: 14.5, color: colors.text.mid }}
                    >
                      {r.title}
                    </span>
                    <ArrowRight size={14} style={{ color: colors.brand.coral, flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        {at > 0 && (
          <button
            onClick={() => go(at - 1)}
            aria-label={t('grammarLesson.back')}
            style={{
              padding: 14, borderRadius: 14, background: colors.surface.s2,
              border: `1px solid ${colors.line.soft}`, color: colors.text.secondary,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
            }}
          >
            <RotateCcw size={15} />
          </button>
        )}
        <button
          onClick={() => (isLast ? onStartQuiz() : go(at + 1))}
          style={{
            flex: 1, padding: 14, borderRadius: 14, border: 'none',
            background: colors.brand.coral, color: '#fff', fontWeight: 600, fontSize: 14,
            cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}
        >
          {isLast ? t('grammarLesson.toQuiz', { count: quizCount }) : t('grammarLesson.next')}
          <ArrowRight size={15} />
        </button>
      </div>
    </section>
  );
}

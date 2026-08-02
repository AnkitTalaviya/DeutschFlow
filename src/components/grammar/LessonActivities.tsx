import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, Lightbulb, RotateCcw, Sparkles, X } from 'lucide-react';

import { cn } from '../../lib/utils';
import { colors, fonts, radius } from '../../lib/theme/tokens';

/**
 * Answerable activities for the lesson.
 *
 * The first version of the lesson put a "quick check" between sections, but it
 * was a reveal button: tap, see the answer, never commit. That is still
 * reading. Retrieval only does anything if you commit to an answer first and
 * then find out whether you were right — so every activity here refuses to
 * show feedback until the learner has actually chosen something, and then says
 * plainly whether it was right or wrong.
 *
 * None of this invents content. The items come from practice data that already
 * existed on every topic and was previously reachable only from the end quiz.
 */

export interface ActivityResult {
  correct: boolean;
}

/**
 * Scaffolding, because this is a lesson and not an exam.
 *
 * The learner is meeting the pattern, not being measured on it, so help is
 * offered before the answer rather than only after it. Two levels:
 *
 *   1. the rule stays on screen the whole time, so the answer is always
 *      derivable without remembering anything;
 *   2. a Tipp button gives a concrete, mechanical leg-up — half the wrong
 *      options removed, the first letter shown, the first word placed, one
 *      pair solved.
 *
 * Taking a Tipp is recorded but does not make the answer wrong. Nothing here
 * hides the rule to make the activity harder.
 */
export interface ActivitySupport {
  /** The core rule. Always visible above the activity. */
  rule: string;
  /** A memory hook, revealed by the Tipp button. */
  tip?: string;
}

/** The rule, kept on screen so the learner can always work the answer out. */
export function RuleHint({ rule, textClass }: { rule: string; textClass: string }) {
  const { t } = useTranslation();
  return (
    <div style={{
      borderRadius: 12, padding: '10px 12px', background: colors.brand.coralGlow,
      display: 'flex', alignItems: 'flex-start', gap: 8,
    }}>
      <Sparkles size={13} style={{ color: colors.brand.coral, flexShrink: 0, marginTop: 3 }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{
          fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.brand.coral,
        }}>
          {t('grammarLesson.rule')}
        </span>
        <span className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid }}>
          {rule}
        </span>
      </div>
    </div>
  );
}

/** Tipp button plus the memory hook it reveals. */
export function TipRow({ tip, used, onUse, extraLabel, textClass }: {
  tip?: string; used: boolean; onUse: () => void; extraLabel?: string; textClass: string;
}) {
  const { t } = useTranslation();
  if (!tip && !extraLabel) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {!used ? (
        <button
          onClick={onUse}
          style={{
            alignSelf: 'flex-start', display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 12px', borderRadius: 10, cursor: 'pointer',
            background: 'rgba(255,178,62,0.10)', border: `1px solid ${colors.semantic.attention}33`,
            color: colors.semantic.attention, fontWeight: 700, fontSize: 12.5,
          }}
        >
          <Lightbulb size={13} />
          {extraLabel ?? t('grammarLesson.showTip')}
        </button>
      ) : tip ? (
        <div style={{
          borderRadius: 12, padding: '10px 12px',
          background: 'rgba(255,178,62,0.08)', border: `1px solid ${colors.semantic.attention}2E`,
          display: 'flex', alignItems: 'flex-start', gap: 8,
        }}>
          <Lightbulb size={13} style={{ color: colors.semantic.attention, flexShrink: 0, marginTop: 3 }} />
          <span className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid }}>{tip}</span>
        </div>
      ) : null}
    </div>
  );
}

// ── shared bits ──────────────────────────────────────────────────────────────

const OPTION_BASE: React.CSSProperties = {
  width: '100%', textAlign: 'left', cursor: 'pointer',
  padding: '13px 15px', borderRadius: 14,
  fontFamily: fonts.display, fontSize: 15.5, lineHeight: 1.35,
  background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
  color: colors.text.primary, display: 'flex', alignItems: 'center',
  justifyContent: 'space-between', gap: 10,
};

function optionStyle(state: 'idle' | 'right' | 'wrong' | 'muted'): React.CSSProperties {
  if (state === 'right') {
    return { ...OPTION_BASE, background: 'rgba(107,226,181,0.10)', border: `1px solid ${colors.semantic.success}55` };
  }
  if (state === 'wrong') {
    return { ...OPTION_BASE, background: 'rgba(255,122,138,0.10)', border: `1px solid ${colors.semantic.error}55` };
  }
  if (state === 'muted') return { ...OPTION_BASE, opacity: 0.45 };
  return OPTION_BASE;
}

/** Verdict line shown once the learner has committed. */
export function Feedback({ correct, explanation, textClass }: {
  correct: boolean; explanation?: string; textClass: string;
}) {
  const { t } = useTranslation();
  const tone = correct ? colors.semantic.success : colors.semantic.error;
  return (
    <div style={{
      borderRadius: 14, padding: '12px 14px',
      background: correct ? 'rgba(107,226,181,0.09)' : 'rgba(255,122,138,0.09)',
      border: `1px solid ${tone}40`, display: 'flex', flexDirection: 'column', gap: 6,
    }}>
      <span style={{
        display: 'inline-flex', alignItems: 'center', gap: 7,
        color: tone, fontWeight: 700, fontSize: 13.5,
      }}>
        {correct ? <Check size={15} /> : <X size={15} />}
        {correct ? t('grammarLesson.right') : t('grammarLesson.wrong')}
      </span>
      {explanation && (
        <span className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid }}>
          {explanation}
        </span>
      )}
    </div>
  );
}

// ── multiple choice ──────────────────────────────────────────────────────────

export function ChoiceActivity({ item, support, textClass, onAnswer }: {
  item: { question: string; options: string[]; correctIndex: number; explanation?: string };
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<number | null>(null);
  const [tipUsed, setTipUsed] = useState(false);
  const done = picked !== null;

  // Tipp removes half the wrong options, deterministically.
  const removed = useMemo(() => {
    if (!tipUsed) return new Set<number>();
    const wrong = item.options.map((_, i) => i).filter((i) => i !== item.correctIndex);
    return new Set(wrong.slice(0, Math.max(1, Math.floor(wrong.length / 2))));
  }, [tipUsed, item]);

  const choose = (i: number) => {
    if (done) return;
    setPicked(i);
    onAnswer({ correct: i === item.correctIndex });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <p className="wrap-anywhere" style={{
        fontFamily: fonts.display, fontSize: 19, fontWeight: 400, lineHeight: 1.3,
        color: colors.text.primary, margin: 0, letterSpacing: '-0.015em',
      }}>
        {item.question}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {item.options.map((opt, i) => {
          const gone = removed.has(i);
          const state = gone ? 'muted'
            : !done ? 'idle'
            : i === item.correctIndex ? 'right'
            : i === picked ? 'wrong'
            : 'muted';
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={done || gone}
              style={{ ...optionStyle(state), textDecoration: gone ? 'line-through' : undefined }}
            >
              <span className="wrap-anywhere">{opt}</span>
              {state === 'right' && <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0 }} />}
              {state === 'wrong' && <X size={15} style={{ color: colors.semantic.error, flexShrink: 0 }} />}
            </button>
          );
        })}
      </div>
      {!done && (
        <TipRow
          tip={support.tip}
          used={tipUsed}
          onUse={() => setTipUsed(true)}
          extraLabel={t('grammarLesson.removeWrong')}
          textClass={textClass}
        />
      )}
      {done && (
        <Feedback correct={picked === item.correctIndex} explanation={item.explanation} textClass={textClass} />
      )}
    </div>
  );
}

// ── true / false ─────────────────────────────────────────────────────────────

export function TrueFalseActivity({ item, support, textClass, onAnswer }: {
  item: { sentence: string; isCorrect: boolean; explanation: string };
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<boolean | null>(null);
  const [tipUsed, setTipUsed] = useState(false);
  const done = picked !== null;

  const choose = (v: boolean) => {
    if (done) return;
    setPicked(v);
    onAnswer({ correct: v === item.isCorrect });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <div style={{
        borderRadius: 14, padding: '15px 16px', background: colors.surface.s2,
        border: `1px solid ${colors.line.soft}`,
      }}>
        <span className="wrap-anywhere" style={{
          fontFamily: fonts.display, fontSize: 17, lineHeight: 1.4, color: colors.text.primary,
        }}>
          {item.sentence}
        </span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[true, false].map((v) => {
          const state = !done ? 'idle'
            : v === item.isCorrect ? 'right'
            : v === picked ? 'wrong'
            : 'muted';
          return (
            <button
              key={String(v)}
              onClick={() => choose(v)}
              disabled={done}
              style={{ ...optionStyle(state), flex: 1, justifyContent: 'center', fontFamily: fonts.body, fontWeight: 700, fontSize: 14 }}
            >
              {v ? t('grammarLesson.isRight') : t('grammarLesson.isWrong')}
            </button>
          );
        })}
      </div>
      {!done && <TipRow tip={support.tip} used={tipUsed} onUse={() => setTipUsed(true)} textClass={textClass} />}
      {done && (
        <Feedback correct={picked === item.isCorrect} explanation={item.explanation} textClass={textClass} />
      )}
    </div>
  );
}

// ── fill in the blank, answered by tapping ───────────────────────────────────

/** Distractors come from the other blanks in the same topic, so they are real. */
export function BlankActivity({ item, distractors, support, textClass, onAnswer }: {
  item: { sentence: string; answer: string; explanation?: string };
  distractors: string[];
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<string | null>(null);
  const [tipUsed, setTipUsed] = useState(false);
  const done = picked !== null;

  const options = useMemo(() => {
    const pool = distractors.filter((d) => d.toLowerCase() !== item.answer.toLowerCase());
    const seen = new Set<string>();
    const uniq = pool.filter((d) => {
      const k = d.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    // deterministic pick so the same item always offers the same options
    const step = Math.max(1, Math.floor(uniq.length / 3));
    const chosen = [uniq[0], uniq[step], uniq[step * 2]].filter(Boolean).slice(0, 3);
    const all = [item.answer, ...chosen];
    return all.sort((a, b) => a.localeCompare(b, 'de'));
  }, [item.answer, distractors]);

  const [before, after] = item.sentence.split(/_{2,}/);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <p className="wrap-anywhere" style={{
        fontFamily: fonts.display, fontSize: 17, lineHeight: 1.5, color: colors.text.primary, margin: 0,
      }}>
        {before}
        <span style={{
          display: 'inline-block', minWidth: 74, textAlign: 'center', margin: '0 3px',
          padding: '1px 9px', borderRadius: 7,
          background: done
            ? (picked === item.answer ? 'rgba(107,226,181,0.16)' : 'rgba(255,122,138,0.16)')
            : colors.surface.s3,
          color: done
            ? (picked === item.answer ? colors.semantic.success : colors.semantic.error)
            : colors.text.quaternary,
          fontWeight: 600,
        }}>
          {picked ?? (tipUsed ? `${item.answer[0]}…` : '?')}
        </span>
        {after}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
        {options.map((opt) => {
          const state = !done ? 'idle'
            : opt === item.answer ? 'right'
            : opt === picked ? 'wrong'
            : 'muted';
          return (
            <button
              key={opt}
              onClick={() => { if (!done) { setPicked(opt); onAnswer({ correct: opt === item.answer }); } }}
              disabled={done}
              style={{ ...optionStyle(state), width: 'auto', flex: '0 1 auto', padding: '10px 15px', fontSize: 15 }}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {!done && (
        <TipRow
          tip={support.tip}
          used={tipUsed}
          onUse={() => setTipUsed(true)}
          extraLabel={t('grammarLesson.showFirstLetter')}
          textClass={textClass}
        />
      )}
      {done && (
        <Feedback correct={picked === item.answer} explanation={item.explanation} textClass={textClass} />
      )}
    </div>
  );
}

// ── build the sentence by tapping words in order ─────────────────────────────

export function BuildActivity({ item, support, textClass, onAnswer }: {
  item: { prompt: string; correctAnswer: string; explanation?: string };
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const target = useMemo(() => item.correctAnswer.split(/\s+/), [item.correctAnswer]);
  const pool = useMemo(
    () => target.map((w, i) => ({ w, id: i })).sort((a, b) => a.w.localeCompare(b.w, 'de')),
    [target],
  );

  const [placed, setPlaced] = useState<{ w: string; id: number }[]>([]);
  const [checked, setChecked] = useState(false);
  const [tipUsed, setTipUsed] = useState(false);

  // Tipp puts the opening word in place — the hardest part of German word
  // order is knowing what comes first.
  const startMe = () => {
    setTipUsed(true);
    setPlaced((prev) => (prev.length === 0 ? [{ w: target[0], id: 0 }] : prev));
  };
  const remaining = pool.filter((p) => !placed.some((q) => q.id === p.id));
  const correct = placed.map((p) => p.w).join(' ') === target.join(' ');

  const check = () => {
    setChecked(true);
    onAnswer({ correct });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid, margin: 0 }}>
        {item.prompt}
      </p>

      {/* answer tray */}
      <div style={{
        minHeight: 54, borderRadius: 14, padding: '11px 13px',
        background: colors.surface.s2,
        border: `1px dashed ${checked ? (correct ? colors.semantic.success : colors.semantic.error) : colors.line.soft}`,
        display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'flex-start',
      }}>
        {placed.length === 0 && (
          <span style={{ color: colors.text.quaternary, fontSize: 13 }}>{t('grammarLesson.tapWords')}</span>
        )}
        {placed.map((p, i) => (
          <button
            key={p.id}
            onClick={() => { if (!checked) setPlaced((prev) => prev.filter((_, j) => j !== i)); }}
            disabled={checked}
            style={{
              padding: '7px 11px', borderRadius: 9, border: 'none', cursor: checked ? 'default' : 'pointer',
              background: colors.surface.s4, color: colors.text.primary,
              fontFamily: fonts.display, fontSize: 15,
            }}
          >
            {p.w}
          </button>
        ))}
      </div>

      {/* word bank */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {remaining.map((p) => (
          <button
            key={p.id}
            onClick={() => { if (!checked) setPlaced((prev) => [...prev, p]); }}
            disabled={checked}
            style={{
              padding: '9px 13px', borderRadius: 10, cursor: 'pointer',
              background: colors.surface.s1, border: `1px solid ${colors.line.soft}`,
              color: colors.text.primary, fontFamily: fonts.display, fontSize: 15,
            }}
          >
            {p.w}
          </button>
        ))}
      </div>

      {!checked && (
        <TipRow
          tip={support.tip}
          used={tipUsed}
          onUse={startMe}
          extraLabel={t('grammarLesson.startMe')}
          textClass={textClass}
        />
      )}

      {!checked ? (
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            onClick={() => setPlaced([])}
            style={{
              padding: '11px 14px', borderRadius: 12, cursor: 'pointer',
              background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              color: colors.text.secondary, display: 'flex', alignItems: 'center',
            }}
            aria-label={t('grammarLesson.reset')}
          >
            <RotateCcw size={14} />
          </button>
          <button
            onClick={check}
            disabled={remaining.length > 0}
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 12, border: 'none',
              cursor: remaining.length > 0 ? 'default' : 'pointer',
              background: remaining.length > 0 ? colors.surface.s3 : colors.brand.coral,
              color: remaining.length > 0 ? colors.text.quaternary : '#fff',
              fontWeight: 700, fontSize: 14,
            }}
          >
            {t('grammarLesson.checkAnswer')}
          </button>
        </div>
      ) : (
        <Feedback
          correct={correct}
          explanation={correct ? item.explanation : `${item.correctAnswer}${item.explanation ? ` — ${item.explanation}` : ''}`}
          textClass={textClass}
        />
      )}
    </div>
  );
}

// ── recall: answer a question from the topic's own quick checks ─────────────

/**
 * `quickChecks` are short question/answer pairs — average answer length 23
 * characters — which makes the other answers in the same topic usable as
 * options. That keeps the distractors on-topic and plausible instead of
 * inventing wrong answers, and it gives these 853 items somewhere to live:
 * they were surfaced as reveal buttons, then orphaned when the reveals were
 * replaced by real activities.
 */
export function RecallActivity({ item, pool, support, textClass, onAnswer }: {
  item: { question: string; answer: string; explanation?: string };
  pool: string[];
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const [picked, setPicked] = useState<string | null>(null);
  const [tipUsed, setTipUsed] = useState(false);
  const done = picked !== null;

  const options = useMemo(() => {
    const others = pool.filter((a) => a !== item.answer && a.length <= 60);
    const seen = new Set<string>();
    const uniq = others.filter((a) => {
      const k = a.toLowerCase();
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    });
    const step = Math.max(1, Math.floor(uniq.length / 3));
    const picks = [uniq[0], uniq[step], uniq[step * 2]].filter(Boolean).slice(0, 3);
    return [item.answer, ...picks].sort((a, b) => a.localeCompare(b, 'de'));
  }, [item.answer, pool]);

  const removed = useMemo(() => {
    if (!tipUsed) return new Set<string>();
    const wrong = options.filter((o) => o !== item.answer);
    return new Set(wrong.slice(0, Math.max(1, Math.floor(wrong.length / 2))));
  }, [tipUsed, options, item.answer]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <p className="wrap-anywhere" style={{
        fontFamily: fonts.display, fontSize: 19, fontWeight: 400, lineHeight: 1.3,
        color: colors.text.primary, margin: 0, letterSpacing: '-0.015em',
      }}>
        {item.question}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {options.map((opt) => {
          const gone = removed.has(opt);
          const state = gone ? 'muted'
            : !done ? 'idle'
            : opt === item.answer ? 'right'
            : opt === picked ? 'wrong'
            : 'muted';
          return (
            <button
              key={opt}
              onClick={() => { if (!done && !gone) { setPicked(opt); onAnswer({ correct: opt === item.answer }); } }}
              disabled={done || gone}
              style={{ ...optionStyle(state), textDecoration: gone ? 'line-through' : undefined }}
            >
              <span className="wrap-anywhere">{opt}</span>
              {state === 'right' && <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0 }} />}
              {state === 'wrong' && <X size={15} style={{ color: colors.semantic.error, flexShrink: 0 }} />}
            </button>
          );
        })}
      </div>
      {!done && (
        <TipRow
          tip={support.tip}
          used={tipUsed}
          onUse={() => setTipUsed(true)}
          extraLabel={t('grammarLesson.removeWrong')}
          textClass={textClass}
        />
      )}
      {done && (
        <Feedback correct={picked === item.answer} explanation={item.explanation} textClass={textClass} />
      )}
    </div>
  );
}

// ── matching game ────────────────────────────────────────────────────────────

/** Tap a term, then its match. Wrong pairs bounce back. */
export function MatchActivity({ pairs, support, textClass, onAnswer }: {
  pairs: { front: string; back: string }[];
  support: ActivitySupport;
  textClass: string;
  onAnswer: (r: ActivityResult) => void;
}) {
  const { t } = useTranslation();
  const round = useMemo(() => pairs.slice(0, 5), [pairs]);
  const rights = useMemo(
    () => round.map((p, i) => ({ ...p, i })).sort((a, b) => a.back.localeCompare(b.back, 'de')),
    [round],
  );

  const [selected, setSelected] = useState<number | null>(null);
  const [solved, setSolved] = useState<Set<number>>(new Set());
  const [miss, setMiss] = useState<number | null>(null);
  const [errors, setErrors] = useState(0);
  const [tipUsed, setTipUsed] = useState(false);

  /** Tipp solves the first outstanding pair, to get the round moving. */
  const solveOne = () => {
    setTipUsed(true);
    const next = round.findIndex((_, i) => !solved.has(i));
    if (next >= 0) setSolved((prev) => new Set(prev).add(next));
  };

  const pick = (i: number) => {
    if (solved.has(i)) return;
    setSelected(i);
    setMiss(null);
  };

  const match = (i: number) => {
    if (selected === null || solved.has(i)) return;
    if (selected === i) {
      const next = new Set(solved).add(i);
      setSolved(next);
      setSelected(null);
      if (next.size === round.length) onAnswer({ correct: errors === 0 });
    } else {
      setMiss(i);
      setErrors((n) => n + 1);
      setTimeout(() => setMiss(null), 600);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <RuleHint rule={support.rule} textClass={textClass} />
      <p className={cn('wrap-anywhere', textClass)} style={{ color: colors.text.mid, margin: 0 }}>
        {t('grammarLesson.matchHint')} · {solved.size}/{round.length}
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {round.map((p, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              disabled={solved.has(i)}
              style={{
                padding: '11px 12px', borderRadius: 11, cursor: solved.has(i) ? 'default' : 'pointer',
                textAlign: 'left', fontSize: 13, lineHeight: 1.35, fontWeight: 600,
                background: solved.has(i) ? 'rgba(107,226,181,0.10)'
                  : selected === i ? colors.brand.coralGlow : colors.surface.s2,
                border: `1px solid ${solved.has(i) ? `${colors.semantic.success}44`
                  : selected === i ? colors.brand.coral : colors.line.soft}`,
                color: solved.has(i) ? colors.text.secondary : colors.text.primary,
                opacity: solved.has(i) ? 0.6 : 1,
              }}
            >
              {p.front}
            </button>
          ))}
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {rights.map((p) => (
            <button
              key={p.i}
              onClick={() => match(p.i)}
              disabled={solved.has(p.i)}
              style={{
                padding: '11px 12px', borderRadius: 11, cursor: solved.has(p.i) ? 'default' : 'pointer',
                textAlign: 'left', fontFamily: fonts.display, fontSize: 13.5, lineHeight: 1.35,
                background: solved.has(p.i) ? 'rgba(107,226,181,0.10)'
                  : miss === p.i ? 'rgba(255,122,138,0.12)' : colors.surface.s2,
                border: `1px solid ${solved.has(p.i) ? `${colors.semantic.success}44`
                  : miss === p.i ? colors.semantic.error : colors.line.soft}`,
                color: colors.text.primary,
                opacity: solved.has(p.i) ? 0.6 : 1,
                transition: 'background 200ms, border-color 200ms',
              }}
            >
              {p.back}
            </button>
          ))}
        </div>
      </div>
      {solved.size < round.length && (
        <TipRow used={tipUsed} onUse={solveOne} extraLabel={t('grammarLesson.solveOne')} textClass={textClass} />
      )}
      {solved.size === round.length && (
        <Feedback
          correct={errors === 0}
          explanation={errors === 0 ? undefined : t('grammarLesson.matchErrors', { count: errors })}
          textClass={textClass}
        />
      )}
    </div>
  );
}

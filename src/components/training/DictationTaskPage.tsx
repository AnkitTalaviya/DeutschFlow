import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, BookOpen, Check, RotateCcw, Volume2, X } from 'lucide-react';

import type { DictationTask } from '../../types/training';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { colors, fonts } from '../../lib/theme/tokens';
import { useTaskResume } from '../../hooks/useTaskResume';
import { ResumeBanner } from './ResumeBanner';

/**
 * Diktat — type what you hear.
 *
 * Marking has to be forgiving about what a phone keyboard makes hard and strict
 * about everything else, or the exercise stops measuring listening and starts
 * measuring typing. Ignored: case, punctuation, doubled spaces, ae/oe/ue for
 * umlauts and ss for ß. Everything else counts — an article, an ending or a
 * stranded prefix is exactly what the sentence was hiding.
 *
 * The comparison is shown word by word after answering, because "wrong" teaches
 * nothing and "you wrote dem, it was den" teaches the whole point.
 */

interface DictationTaskPageProps {
  task: DictationTask;
  onBack: () => void;
  onOpenTopic?: (topicId: string) => void;
  onComplete?: (result: { correct: number; total: number; weakPoints: string[] }) => void;
}

const SPEEDS = [0.7, 0.85, 1] as const;

/**
 * Normalise for comparison. The umlaut and ß rules run before punctuation is
 * stripped so that a learner typing "Strasse" matches "Straße".
 */
function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue')
    .replace(/[.,;:!?„“”"'’—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const words = (text: string) => normalise(text).split(' ').filter(Boolean);

export function DictationTaskPage({ task, onBack, onOpenTopic, onComplete }: DictationTaskPageProps) {
  const { t } = useTranslation();
  const { speak, stop, supported, mobileTip } = useSpeechSynthesis();

  const [typed, setTyped] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [done, setDone] = useState(false);
  const [speed, setSpeed] = useState<number>(0.85);

  useEffect(() => () => { void stop(); }, [stop]);

  const isRight = (n: number) => {
    const item = task.items.find((i) => i.number === n);
    return item !== undefined && normalise(typed[n] ?? '') === normalise(item.sentence);
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const allChecked = checkedCount === task.items.length;
  const score = task.items.filter((i) => checked[i.number] && isRight(i.number)).length;

  const weakPoints = useMemo(() => {
    const seen = new Map<string, string | undefined>();
    for (const item of task.items) {
      if (!isRight(item.number) && !seen.has(item.tests)) seen.set(item.tests, item.topicId);
    }
    return [...seen.entries()].map(([tests, topicId]) => ({ tests, topicId }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typed, task.items]);

  const finish = () => {
    setDone(true);
    void stop();
    onComplete?.({
      correct: score,
      total: task.items.length,
      weakPoints: weakPoints.map((w) => w.tests),
    });
  };

  const reset = () => { setTyped({}); setChecked({}); setDone(false); void stop(); };


  const resume = useTaskResume({
    taskId: task.id,
    label: task.title,
    answers: typed,
    answeredCount: Object.values(typed).filter((v) => v !== undefined && v !== null && (Array.isArray(v) ? v.length > 0 : String(v).length > 0)).length,
    total: task.items.length,
    finished: Object.keys(checked).length === task.items.length,
    onRestore: (saved) => setTyped(saved),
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
            textTransform: 'uppercase', color: colors.semantic.attention,
            background: `${colors.semantic.attention}1A`, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {t('training.formatDictation')}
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

      {/* ── Instruction and speed ────────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 9,
      }}>
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.tertiary, fontSize: 12.5, lineHeight: 1.5 }}>
          {task.focus}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.quaternary, fontSize: 12, lineHeight: 1.5 }}>
          {t('training.dictationMarking')}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {SPEEDS.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              style={{
                padding: '6px 10px', borderRadius: 9, cursor: 'pointer',
                fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700,
                background: speed === s ? colors.brand.coral : colors.surface.s2,
                border: `1px solid ${speed === s ? colors.brand.coral : colors.line.soft}`,
                color: speed === s ? '#fff' : colors.text.secondary,
              }}
            >
              {s}×
            </button>
          ))}
          <span style={{
            marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary,
          }}>
            {checkedCount}/{task.items.length}
          </span>
        </div>
        {!supported && (
          <span style={{ color: colors.semantic.attention, fontSize: 12.5 }}>
            {mobileTip ?? t('training.speechUnavailable')}
          </span>
        )}
      </div>

      {/* ── The items ────────────────────────────────────────────────────── */}
      {task.items.map((item) => {
        const settled = Boolean(checked[item.number]);
        const right = isRight(item.number);
        const value = typed[item.number] ?? '';
        return (
          <div key={item.number} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${settled
              ? (right ? `${colors.semantic.success}55` : `${colors.semantic.error}55`)
              : colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, color: colors.text.quaternary,
              }}>
                {String(item.number).padStart(2, '0')}
              </span>
              <button
                onClick={() => { void speak(item.sentence, { rate: speed }); }}
                style={{
                  marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 7,
                  padding: '9px 14px', borderRadius: 11, cursor: 'pointer',
                  background: colors.surface.s2, border: `1px solid ${colors.semantic.attention}55`,
                  color: colors.text.primary, fontSize: 13, fontWeight: 600,
                }}
              >
                <Volume2 size={14} style={{ color: colors.semantic.attention }} />
                {t('training.listen')}
              </button>
            </div>

            <textarea
              value={value}
              onChange={(e) => setTyped((p) => ({ ...p, [item.number]: e.target.value }))}
              disabled={settled}
              rows={2}
              spellCheck={false}
              autoCapitalize="sentences"
              placeholder={t('training.typeWhatYouHear')}
              style={{
                width: '100%', resize: 'vertical', padding: '11px 12px', borderRadius: 12,
                background: colors.surface.s2,
                border: `1px solid ${settled ? 'transparent' : colors.line.default}`,
                color: colors.text.primary, fontFamily: fonts.display, fontSize: 15.5,
                lineHeight: 1.6, outline: 'none',
              }}
            />

            {!settled && value.trim().length > 0 && (
              <button
                onClick={() => setChecked((c) => ({ ...c, [item.number]: true }))}
                style={{
                  padding: 11, borderRadius: 11, border: 'none', cursor: 'pointer',
                  background: colors.brand.coral, color: '#fff', fontWeight: 700, fontSize: 13.5,
                }}
              >
                {t('training.check')}
              </button>
            )}

            {settled && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', gap: 9 }}>
                  {right
                    ? <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0, marginTop: 3 }} />
                    : <X size={15} style={{ color: colors.semantic.error, flexShrink: 0, marginTop: 3 }} />}
                  {/* Word by word: "wrong" teaches nothing, "you wrote dem, it
                      was den" teaches the point of the sentence. */}
                  <p className="wrap-anywhere" style={{
                    margin: 0, display: 'flex', flexWrap: 'wrap', gap: 5, alignItems: 'baseline',
                    fontFamily: fonts.display, fontSize: 15.5, lineHeight: 1.7,
                  }}>
                    {item.sentence.split(/\s+/).map((word, i) => {
                      const heard = words(value)[i];
                      const ok = heard === words(item.sentence)[i];
                      return (
                        <span
                          key={i}
                          style={{
                            padding: '1px 5px', borderRadius: 6,
                            background: ok ? 'transparent' : 'rgba(255,122,138,0.15)',
                            color: ok ? colors.text.primary : colors.semantic.error,
                            fontWeight: ok ? 400 : 600,
                          }}
                        >
                          {word}
                        </span>
                      );
                    })}
                  </p>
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
            )}
          </div>
        );
      })}

      {/* ── Score ────────────────────────────────────────────────────────── */}
      {done ? (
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
          onClick={finish}
          disabled={!allChecked}
          style={{
            padding: 14, borderRadius: 14, border: 'none',
            cursor: allChecked ? 'pointer' : 'default',
            background: allChecked ? colors.brand.coral : colors.surface.s3,
            color: allChecked ? '#fff' : colors.text.quaternary,
            fontWeight: 700, fontSize: 14,
          }}
        >
          {allChecked
            ? t('training.showScore')
            : t('training.itemsLeft', { count: task.items.length - checkedCount })}
        </button>
      )}
    </div>
  );
}

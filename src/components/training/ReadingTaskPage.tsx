import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, Check, ExternalLink, Eye, Headphones, Pause, Play, RotateCcw,
  Timer, Volume2, X,
} from 'lucide-react';

import type { ReadingTask } from '../../types/training';
import { listeningResourcesFor } from '../../data/plan/listeningResources';
import { useSpeechSynthesis } from '../../hooks/useSpeechSynthesis';
import { colors, fonts } from '../../lib/theme/tokens';

/**
 * Leseverstehen and Hörverstehen share this screen, because they are the same
 * task with one difference: whether the text is on the page or in the air.
 *
 * For listening the text stays hidden and the device's German voice reads it.
 * Two plays, as in the real thing — but the speed is the learner's, which a
 * recording never allows, and it is the single adjustment that turns an
 * impossible listening into a useful one.
 *
 * After submitting, the text appears with the deciding phrases marked. That is
 * the part worth building: "you got it wrong" teaches nothing, "here are the
 * seven words that settled it" teaches where to look next time.
 */

interface ReadingTaskPageProps {
  task: ReadingTask;
  onBack: () => void;
  onComplete?: (result: { correct: number; total: number }) => void;
}

type Answers = Record<number, number | undefined>;

const LETTER = ['a', 'b', 'c'] as const;
const MAX_PLAYS = 2;
const SPEEDS = [0.7, 0.85, 1] as const;

/**
 * Strip the quotation marks the evidence strings are written with, so the
 * phrase can be matched against the plain text. Escapes rather than literals:
 * the marks in the data are a mix of „ and a plain ASCII ", and a literal
 * character class is too easy to get subtly wrong.
 */
const bare = (s: string) => s.replace(/[„“”«»"]/g, '').trim();

export function ReadingTaskPage({ task, onBack, onComplete }: ReadingTaskPageProps) {
  const { t } = useTranslation();
  const { speak, stop, supported, mobileTip } = useSpeechSynthesis();

  const listening = task.skill === 'hoeren';
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [revealed, setRevealed] = useState(!listening);

  const answered = Object.values(answers).filter((v) => v !== undefined).length;
  const allDone = answered === task.questions.length;
  const score = useMemo(
    () => task.questions.filter((q) => answers[q.number] === q.correctIndex).length,
    [answers, task.questions],
  );

  useEffect(() => () => { void stop(); }, [stop]);

  useEffect(() => {
    if (submitted) { setRevealed(true); onComplete?.({ correct: score, total: task.questions.length }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted]);

  const play = async () => {
    if (playing) { await stop(); setPlaying(false); return; }
    if (plays >= MAX_PLAYS && !submitted) return;
    setPlaying(true);
    if (!submitted) setPlays((n) => n + 1);
    await speak(task.text, { rate: speed });
    // The hook resolves when playback starts on native, so this is a nudge
    // rather than an exact end-of-speech signal; the button stays usable.
    setPlaying(false);
  };

  /** Mark the deciding phrases once the answers are in. */
  const marked = useMemo(() => {
    if (!submitted) return [{ text: task.text, hit: false }];
    const phrases = task.questions.map((q) => bare(q.evidence)).filter((p) => p.length > 3);
    let chunks: { text: string; hit: boolean }[] = [{ text: task.text, hit: false }];
    for (const phrase of phrases) {
      const next: typeof chunks = [];
      for (const chunk of chunks) {
        if (chunk.hit) { next.push(chunk); continue; }
        const at = chunk.text.indexOf(phrase);
        if (at === -1) { next.push(chunk); continue; }
        if (at > 0) next.push({ text: chunk.text.slice(0, at), hit: false });
        next.push({ text: phrase, hit: true });
        const rest = chunk.text.slice(at + phrase.length);
        if (rest) next.push({ text: rest, hit: false });
      }
      chunks = next;
    }
    return chunks;
  }, [submitted, task.text, task.questions]);

  const reset = () => {
    setAnswers({}); setSubmitted(false); setPlays(0);
    setRevealed(!listening); void stop();
  };

  const accent = listening ? colors.semantic.attention : colors.semantic.ai;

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
            textTransform: 'uppercase', color: accent,
            background: `${accent}1A`, padding: '3px 8px', borderRadius: 6,
          }}>
            {task.level} · {listening ? t('training.hoeren') : t('training.lesen')}
          </span>
          <h1 className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 21, fontWeight: 400, letterSpacing: '-0.02em',
            color: colors.text.primary, margin: '8px 0 0', lineHeight: 1.2,
          }}>
            {task.title}
          </h1>
        </div>
      </div>

      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 6,
      }}>
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.tertiary, fontSize: 12.5, lineHeight: 1.5 }}>
          {task.focus}
        </span>
      </div>

      {/* ── Player (listening only) ──────────────────────────────────────── */}
      {listening && (
        <div style={{
          borderRadius: 16, padding: 15, background: colors.surface.s1,
          border: `1px solid ${accent}44`, display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => { void play(); }}
              disabled={!supported || (plays >= MAX_PLAYS && !submitted && !playing)}
              aria-label={playing ? t('training.stopAudio') : t('training.playAudio')}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 48, height: 48, borderRadius: 24, flexShrink: 0, border: 'none',
                background: (plays >= MAX_PLAYS && !submitted && !playing) ? colors.surface.s3 : accent,
                color: (plays >= MAX_PLAYS && !submitted && !playing) ? colors.text.quaternary : '#0B0B0F',
                cursor: supported ? 'pointer' : 'default',
              }}
            >
              {playing ? <Pause size={19} /> : <Play size={19} style={{ marginLeft: 2 }} />}
            </button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: colors.text.primary, fontSize: 14, fontWeight: 700 }}>
                <Headphones size={14} style={{ color: accent }} />
                {t('training.playsLeft', { count: Math.max(0, MAX_PLAYS - plays) })}
              </span>
              <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary }}>
                {t('training.twoPlays')}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary, textTransform: 'uppercase', letterSpacing: '0.09em' }}>
              {t('training.speed')}
            </span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                onClick={() => setSpeed(s)}
                style={{
                  padding: '5px 10px', borderRadius: 8, cursor: 'pointer',
                  fontFamily: fonts.mono, fontSize: 11.5, fontWeight: 700,
                  background: speed === s ? `${accent}22` : colors.surface.s2,
                  border: `1px solid ${speed === s ? accent : colors.line.soft}`,
                  color: speed === s ? accent : colors.text.secondary,
                }}
              >
                {s === 1 ? '1×' : `${s}×`}
              </button>
            ))}
          </div>

          {!supported && (
            <span style={{ color: colors.semantic.attention, fontSize: 12.5, lineHeight: 1.5 }}>
              {t('training.noVoice')}
            </span>
          )}
          {supported && mobileTip && (
            <span style={{ color: colors.text.tertiary, fontSize: 11.5, lineHeight: 1.5 }}>
              {mobileTip}
            </span>
          )}

          {/* Real German voices.
              The player above is the device's voice reading this task's text —
              that is what lets the questions match word for word, but it is not
              a German speaker. These links are, and they are where the ear
              actually gets trained. Deliberately not attached to the questions:
              their content changes, and questions written against material that
              cannot be checked would simply be wrong. */}
          <div style={{
            borderRadius: 12, padding: '11px 12px', background: colors.surface.s2,
            border: `1px solid ${colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <span className="wrap-anywhere" style={{
              color: colors.text.tertiary, fontSize: 11.5, lineHeight: 1.5,
            }}>
              {t('training.realVoices')}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {listeningResourcesFor(task.level).slice(0, 4).map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '7px 11px', borderRadius: 10, textDecoration: 'none',
                    background: colors.surface.s1, border: `1px solid ${accent}44`,
                    color: colors.text.primary, fontSize: 12.5, fontWeight: 600,
                  }}
                >
                  <Volume2 size={12} style={{ color: accent, flexShrink: 0 }} />
                  {resource.title}
                  <ExternalLink size={11} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
                </a>
              ))}
            </div>
          </div>

          {!submitted && (
            <button
              onClick={() => setRevealed((v) => !v)}
              style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '9px 12px', borderRadius: 11, cursor: 'pointer',
                background: 'transparent', border: `1px dashed ${colors.line.default}`,
                color: colors.text.secondary, fontSize: 12.5, fontWeight: 600,
              }}
            >
              <Eye size={13} />{revealed ? t('training.hideText') : t('training.showText')}
            </button>
          )}
        </div>
      )}

      {/* ── The text ─────────────────────────────────────────────────────── */}
      {revealed && (
        <div style={{
          borderRadius: 16, padding: 16, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`,
        }}>
          {submitted && (
            <span style={{
              display: 'block', marginBottom: 10, fontFamily: fonts.mono, fontSize: 9.5,
              fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase',
              color: colors.text.quaternary,
            }}>
              {t('training.evidenceMarked')}
            </span>
          )}
          <p className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 16, lineHeight: 1.85,
            color: colors.text.primary, margin: 0, whiteSpace: 'pre-wrap',
          }}>
            {marked.map((chunk, i) => chunk.hit ? (
              <mark key={i} style={{
                background: colors.brand.coralGlow, color: colors.text.primary,
                borderBottom: `2px solid ${colors.brand.coral}`, padding: '1px 2px', borderRadius: 3,
              }}>
                {chunk.text}
              </mark>
            ) : <span key={i}>{chunk.text}</span>)}
          </p>
        </div>
      )}

      {/* ── Questions ────────────────────────────────────────────────────── */}
      {task.questions.map((q) => {
        const chosen = answers[q.number];
        const ok = chosen === q.correctIndex;
        return (
          <div key={q.number} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${submitted
              ? (ok ? `${colors.semantic.success}44` : `${colors.semantic.error}44`)
              : colors.line.soft}`,
            display: 'flex', flexDirection: 'column', gap: 9,
          }}>
            <span className="wrap-anywhere" style={{
              fontFamily: fonts.display, fontSize: 15.5, color: colors.text.primary, lineHeight: 1.4,
            }}>
              <span style={{ fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary, marginRight: 8 }}>
                {q.number}
              </span>
              {q.question}
            </span>

            {q.options.map((opt, i) => {
              const isRight = submitted && i === q.correctIndex;
              const isWrong = submitted && i === chosen && i !== q.correctIndex;
              return (
                <button
                  key={i}
                  onClick={() => { if (!submitted) setAnswers((p) => ({ ...p, [q.number]: i })); }}
                  disabled={submitted}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                    textAlign: 'left', padding: '10px 12px', borderRadius: 11,
                    cursor: submitted ? 'default' : 'pointer',
                    background: isRight ? 'rgba(107,226,181,0.13)'
                      : isWrong ? 'rgba(255,122,138,0.13)'
                      : chosen === i ? colors.brand.coralGlow : colors.surface.s2,
                    border: `1px solid ${isRight ? colors.semantic.success
                      : isWrong ? colors.semantic.error
                      : chosen === i ? colors.brand.coral : colors.line.soft}`,
                    color: colors.text.primary, fontSize: 14.5,
                  }}
                >
                  <span style={{
                    fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                    color: colors.text.quaternary, minWidth: 12,
                  }}>
                    {LETTER[i]}
                  </span>
                  <span className="wrap-anywhere" style={{ flex: 1 }}>{opt}</span>
                  {isRight && <Check size={15} style={{ color: colors.semantic.success, flexShrink: 0 }} />}
                  {isWrong && <X size={15} style={{ color: colors.semantic.error, flexShrink: 0 }} />}
                </button>
              );
            })}

            {submitted && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 2 }}>
                <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.55 }}>
                  {q.explanation}
                </span>
                <span className="wrap-anywhere" style={{
                  borderLeft: `2px solid ${colors.brand.coral}`, paddingLeft: 9,
                  fontFamily: fonts.display, fontSize: 13.5, color: colors.text.mid, lineHeight: 1.5,
                }}>
                  {q.evidence}
                </span>
              </div>
            )}
          </div>
        );
      })}

      {/* ── Submit / result ──────────────────────────────────────────────── */}
      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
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
            : t('training.answerAll', { count: task.questions.length - answered })}
        </button>
      ) : (
        <>
          <div style={{
            borderRadius: 16, padding: 16, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', alignItems: 'baseline', gap: 8,
          }}>
            <span style={{
              fontFamily: fonts.display, fontSize: 34, fontWeight: 400, lineHeight: 1,
              color: score === task.questions.length ? colors.semantic.success : colors.text.primary,
            }}>
              {score}
            </span>
            <span style={{ color: colors.text.tertiary, fontSize: 15 }}>/ {task.questions.length}</span>
            {listening && (
              <span style={{
                marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 5,
                fontFamily: fonts.mono, fontSize: 11, color: colors.text.tertiary,
              }}>
                <Timer size={12} />{t('training.playsUsed', { count: plays })}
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
      )}
    </div>
  );
}

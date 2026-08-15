import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, Check, ChevronDown, Mic, PenLine, Play, Square, Trash2,
} from 'lucide-react';

import type { ProductionTask } from '../../types/training';
import { colors, fonts } from '../../lib/theme/tokens';
import { useAuth } from '../../hooks/useAuth';
import { clearResumePoint, saveResumePoint } from '../../lib/progress/resumeStore';

/**
 * Writing and speaking, which no algorithm here can mark honestly — so this
 * screen does not pretend to.
 *
 * What it does instead is hand over the three things that are actually missing
 * when a learner faces a blank page: the content points that carry most of the
 * marks, openers so the first sentence is never the obstacle, and a checklist
 * phrased as questions the learner can answer without a teacher.
 *
 * The draft is kept in localStorage per task. Losing 200 words of B2 writing to
 * a stray back-tap is the kind of thing that stops someone coming back.
 */

interface ProductionTaskPageProps {
  task: ProductionTask;
  onBack: () => void;
}

const draftKey = (id: string) => `sprako:training:draft:${id}`;

/** Pull "80–100 Wörter" out of the instruction so the counter has a target. */
function wordTarget(instruction: string): [number, number] | null {
  const m = /(\d+)\s*[–-]\s*(\d+)\s*Wörter/.exec(instruction);
  if (m) return [Number(m[1]), Number(m[2])];
  const one = /etwa\s+(\d+)\s*Wörter/.exec(instruction);
  if (one) return [Math.round(Number(one[1]) * 0.85), Math.round(Number(one[1]) * 1.15)];
  return null;
}

export function ProductionTaskPage({ task, onBack }: ProductionTaskPageProps) {
  const { t } = useTranslation();
  const writing = task.skill === 'schreiben';

  const { user } = useAuth();
  const [draft, setDraft] = useState('');
  const [covered, setCovered] = useState<Set<number>>(new Set());
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [phrasesOpen, setPhrasesOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const tick = useRef<number | null>(null);

  const target = useMemo(() => wordTarget(task.instruction), [task.instruction]);
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const inRange = target ? words >= target[0] && words <= target[1] : false;

  useEffect(() => {
    if (!writing) return;
    try { setDraft(localStorage.getItem(draftKey(task.id)) ?? ''); } catch { /* private mode */ }
  }, [task.id, writing]);

  useEffect(() => {
    if (!writing) return;
    const id = window.setTimeout(() => {
      try { localStorage.setItem(draftKey(task.id), draft); } catch { /* quota / private mode */ }
    }, 600);
    return () => window.clearTimeout(id);
  }, [draft, task.id, writing]);

  // The draft above already survives on its own. This mirrors it into the
  // resume store purely so an unfinished piece of writing shows up on the
  // dashboard — otherwise it is only findable by remembering which task it was.
  useEffect(() => {
    if (!user) return;
    if (!writing || words === 0) {
      clearResumePoint(user.uid, 'training', task.id);
      return;
    }
    saveResumePoint(user.uid, {
      kind: 'training',
      key: task.id,
      label: task.title,
      index: words,
      total: Array.isArray(target) ? target[1] : (target ?? 0),
      data: { draft: true },
    });
  }, [target, task.id, task.title, user, words, writing]);

  useEffect(() => {
    if (!running) return;
    tick.current = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => { if (tick.current) window.clearInterval(tick.current); };
  }, [running]);

  const mmss = `${String(Math.floor(elapsed / 60)).padStart(2, '0')}:${String(elapsed % 60).padStart(2, '0')}`;
  const accent = writing ? colors.semantic.success : colors.brand.coral;
  const toggle = (set: Set<number>, i: number) => {
    const next = new Set(set);
    if (next.has(i)) next.delete(i); else next.add(i);
    return next;
  };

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
            {task.level} · {writing ? t('training.schreiben') : t('training.sprechen')}
          </span>
          <h1 className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 21, fontWeight: 400, letterSpacing: '-0.02em',
            color: colors.text.primary, margin: '8px 0 0', lineHeight: 1.2,
          }}>
            {task.title}
          </h1>
        </div>
      </div>

      {/* ── The situation ────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 16, padding: 16, background: colors.surface.s1,
        border: `1px solid ${accent}44`, display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        <span className="wrap-anywhere" style={{
          fontFamily: fonts.display, fontSize: 16.5, color: colors.text.primary, lineHeight: 1.5,
        }}>
          {task.prompt}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 13, lineHeight: 1.5 }}>
          {task.instruction}
        </span>
      </div>

      {/* ── Content points — where most of the marks are ─────────────────── */}
      <Section label={t('training.mustCover')} hint={t('training.mustCoverHint')}>
        {task.mustCover.map((point, i) => (
          <button
            key={i}
            onClick={() => setCovered((s) => toggle(s, i))}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%',
              textAlign: 'left', padding: '10px 12px', borderRadius: 11, cursor: 'pointer',
              background: covered.has(i) ? `${accent}14` : colors.surface.s2,
              border: `1px solid ${covered.has(i) ? accent : colors.line.soft}`,
              color: colors.text.primary, fontSize: 14,
            }}
          >
            <span style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
              background: covered.has(i) ? accent : 'transparent',
              border: `1.5px solid ${covered.has(i) ? accent : colors.line.default}`,
              color: '#0B0B0F',
            }}>
              {covered.has(i) && <Check size={12} strokeWidth={3} />}
            </span>
            <span className="wrap-anywhere" style={{ flex: 1 }}>{point}</span>
          </button>
        ))}
      </Section>

      {/* ── Openers ──────────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 16, background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, overflow: 'hidden',
      }}>
        <button
          onClick={() => setPhrasesOpen((v) => !v)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10,
            width: '100%', padding: '13px 15px', cursor: 'pointer',
            background: 'transparent', border: 'none', textAlign: 'left',
          }}
        >
          <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: colors.text.quaternary,
            }}>
              {t('training.usefulPhrases')}
            </span>
            <span style={{ color: colors.text.secondary, fontSize: 12.5 }}>
              {t('training.phrasesHint', { count: task.usefulPhrases.length })}
            </span>
          </span>
          <ChevronDown
            size={16}
            style={{
              color: colors.text.tertiary, flexShrink: 0,
              transform: phrasesOpen ? 'rotate(180deg)' : 'none', transition: 'transform 200ms',
            }}
          />
        </button>
        {phrasesOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7, padding: '0 15px 15px' }}>
            {task.usefulPhrases.map((p, i) => (
              <span key={i} className="wrap-anywhere" style={{
                fontFamily: fonts.display, fontSize: 14.5, color: colors.text.mid, lineHeight: 1.5,
                paddingLeft: 10, borderLeft: `2px solid ${colors.line.default}`,
              }}>
                {p}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* ── Working area ─────────────────────────────────────────────────── */}
      {writing ? (
        <div style={{
          borderRadius: 16, padding: 14, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 9,
        }}>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: colors.text.quaternary,
          }}>
            <PenLine size={12} />{t('training.yourText')}
          </span>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t('training.writeHere')}
            rows={12}
            style={{
              width: '100%', resize: 'vertical', padding: 12, borderRadius: 12,
              background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
              color: colors.text.primary, fontFamily: fonts.display, fontSize: 15.5,
              lineHeight: 1.7, outline: 'none',
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 12, fontWeight: 700,
              color: !target ? colors.text.tertiary : inRange ? colors.semantic.success : colors.text.tertiary,
            }}>
              {target ? `${words} / ${target[0]}–${target[1]}` : `${words}`} {t('training.words')}
            </span>
            {draft.length > 0 && (
              <button
                onClick={() => { setDraft(''); try { localStorage.removeItem(draftKey(task.id)); } catch { /* ignore */ } }}
                style={{
                  marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 5,
                  padding: '6px 10px', borderRadius: 9, cursor: 'pointer',
                  background: 'transparent', border: `1px solid ${colors.line.soft}`,
                  color: colors.text.tertiary, fontSize: 12, fontWeight: 600,
                }}
              >
                <Trash2 size={12} />{t('training.clear')}
              </button>
            )}
          </div>
          <span style={{ color: colors.text.tertiary, fontSize: 11.5, lineHeight: 1.5 }}>
            {t('training.draftSaved')}
          </span>
        </div>
      ) : (
        <div style={{
          borderRadius: 16, padding: 15, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`, display: 'flex', alignItems: 'center', gap: 13,
        }}>
          <button
            onClick={() => { if (running) { setRunning(false); } else { setElapsed(0); setRunning(true); } }}
            aria-label={running ? t('training.stopSpeaking') : t('training.startSpeaking')}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 50, height: 50, borderRadius: 25, flexShrink: 0, border: 'none',
              background: running ? colors.semantic.error : accent, color: '#fff', cursor: 'pointer',
            }}
          >
            {running ? <Square size={17} /> : <Mic size={19} />}
          </button>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 3, minWidth: 0 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 20, fontWeight: 700,
              color: running ? colors.text.primary : colors.text.tertiary,
            }}>
              {mmss}
            </span>
            <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 12.5, lineHeight: 1.45 }}>
              {t('training.speakAloudHint')}
            </span>
          </div>
        </div>
      )}

      {/* ── Self-check ───────────────────────────────────────────────────── */}
      <Section label={t('training.checklist')} hint={t('training.checklistHint')}>
        {task.checklist.map((item, i) => (
          <button
            key={i}
            onClick={() => setChecked((s) => toggle(s, i))}
            style={{
              display: 'flex', alignItems: 'flex-start', gap: 10, width: '100%',
              textAlign: 'left', padding: '10px 12px', borderRadius: 11, cursor: 'pointer',
              background: checked.has(i) ? 'rgba(107,226,181,0.10)' : colors.surface.s2,
              border: `1px solid ${checked.has(i) ? colors.semantic.success : colors.line.soft}`,
              color: colors.text.primary, fontSize: 13.5,
            }}
          >
            <span style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
              background: checked.has(i) ? colors.semantic.success : 'transparent',
              border: `1.5px solid ${checked.has(i) ? colors.semantic.success : colors.line.default}`,
              color: '#0B0B0F',
            }}>
              {checked.has(i) && <Check size={12} strokeWidth={3} />}
            </span>
            <span className="wrap-anywhere" style={{ flex: 1 }}>{item}</span>
          </button>
        ))}
      </Section>

      {/* ── What this trains ─────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.brand.coralGlow,
        display: 'flex', alignItems: 'flex-start', gap: 9,
      }}>
        <Play size={13} style={{ color: colors.brand.coral, flexShrink: 0, marginTop: 3 }} />
        <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13, lineHeight: 1.55 }}>
          {task.focus}
        </span>
      </div>
    </div>
  );
}

function Section({ label, hint, children }: {
  label: string; hint: string; children: React.ReactNode;
}) {
  return (
    <div style={{
      borderRadius: 16, padding: 14, background: colors.surface.s1,
      border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.text.quaternary,
        }}>
          {label}
        </span>
        <span className="wrap-anywhere" style={{ color: colors.text.secondary, fontSize: 12.5, lineHeight: 1.45 }}>
          {hint}
        </span>
      </div>
      {children}
    </div>
  );
}

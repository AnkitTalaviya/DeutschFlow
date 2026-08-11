import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, BookOpen, CalendarDays, Check, ExternalLink, Headphones, Layers,
  Mic, PenLine, Puzzle, RotateCcw, Target,
} from 'lucide-react';

import type { AppView, CEFRLevel } from '../../types';
import {
  buildPlanView, clearPlan, loadPlan, savePlan, today,
  type ExamPlanState, type PlanItem, type PlanSkill,
} from '../../lib/plan/examPlan';
import { FLASHCARD_THEME_KEY, TRAINING_TASK_ID_KEY } from '../../lib/search/keys';
import { colors, fonts } from '../../lib/theme/tokens';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';

/**
 * Prüfungsplan — an exam countdown that plans backwards from the date.
 *
 * The screen shows one day's work at a time, because a plan you can see the end
 * of is a plan you do not start. What makes it trustworthy is that the day is
 * derived, never stored: miss a day and the remaining work simply divides over
 * fewer days, which the header states plainly rather than hiding.
 *
 * Every item is a launcher, not a checkbox. Tapping one opens the actual lesson,
 * quiz or exam task through the same hand-off keys the search screen uses, so
 * the plan drives the app instead of duplicating it.
 */

interface ExamPlanPageProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const SKILL: Record<PlanSkill, { label: string; icon: typeof BookOpen; accent: string }> = {
  grammar:    { label: 'Grammatik',   icon: BookOpen,   accent: colors.semantic.ai },
  vocab:      { label: 'Wortschatz',  icon: Layers,     accent: colors.semantic.success },
  reading:    { label: 'Lesen',       icon: BookOpen,   accent: colors.brand.coral },
  listening:  { label: 'Hören',       icon: Headphones, accent: colors.semantic.attention },
  writing:    { label: 'Schreiben',   icon: PenLine,    accent: colors.semantic.success },
  speaking:   { label: 'Sprechen',    icon: Mic,        accent: colors.brand.coral },
  structures: { label: 'Sprachbausteine', icon: Puzzle, accent: colors.semantic.ai },
};

export function ExamPlanPage({ setView, onBack }: ExamPlanPageProps) {
  const { t } = useTranslation();
  const [state, setState] = useState<ExamPlanState | null>(() => loadPlan());
  const [draftDate, setDraftDate] = useState('');
  const [draftLevel, setDraftLevel] = useState<CEFRLevel>('A1');
  const [showAll, setShowAll] = useState(false);

  const view = useMemo(() => (state ? buildPlanView(state) : null), [state]);

  const persist = (next: ExamPlanState) => { savePlan(next); setState(next); };

  const start = () => {
    if (!draftDate) return;
    persist({ examDate: draftDate, level: draftLevel, createdAt: today(), done: {} });
  };

  const toggle = (uid: string) => {
    if (!state) return;
    const done = { ...state.done };
    if (done[uid]) delete done[uid]; else done[uid] = today();
    persist({ ...state, done });
  };

  const open = (item: PlanItem) => {
    const stash = (key: string, value: string) => {
      try { window.sessionStorage.setItem(key, value); } catch { /* private mode */ }
    };
    switch (item.action.kind) {
      case 'grammar': stash(GRAMMAR_TOPIC_ID_KEY, item.action.id); setView('grammar-topic'); break;
      case 'quiz':    stash(GRAMMAR_TOPIC_ID_KEY, item.action.id); setView('grammar-quiz'); break;
      case 'training': stash(TRAINING_TASK_ID_KEY, item.action.id); setView('training'); break;
      case 'deck':    stash(FLASHCARD_THEME_KEY, item.action.theme); setView('srs'); break;
      case 'link':    window.open(item.action.url, '_blank', 'noopener,noreferrer'); break;
    }
  };

  // ── Setup ─────────────────────────────────────────────────────────────────
  if (!state || !view) {
    const min = today();
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
        <Header title={t('plan.title')} onBack={onBack} t={t} />
        <div style={{
          borderRadius: 16, padding: 16, background: colors.surface.s1,
          border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 13.5, lineHeight: 1.6 }}>
            {t('plan.intro')}
          </span>

          <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: colors.text.quaternary,
            }}>
              {t('plan.examDate')}
            </span>
            <input
              type="date"
              value={draftDate}
              min={min}
              onChange={(e) => setDraftDate(e.target.value)}
              style={{
                padding: '11px 13px', borderRadius: 12, background: colors.surface.s2,
                border: `1px solid ${colors.line.default}`, color: colors.text.primary,
                fontFamily: fonts.body, fontSize: 15, outline: 'none',
              }}
            />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <span style={{
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
              textTransform: 'uppercase', color: colors.text.quaternary,
            }}>
              {t('plan.level')}
            </span>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {LEVELS.map((l) => (
                <button
                  key={l}
                  onClick={() => setDraftLevel(l)}
                  style={{
                    padding: '8px 14px', borderRadius: 10, cursor: 'pointer',
                    fontFamily: fonts.mono, fontSize: 12.5, fontWeight: 700,
                    background: draftLevel === l ? colors.brand.coral : colors.surface.s2,
                    border: `1px solid ${draftLevel === l ? colors.brand.coral : colors.line.soft}`,
                    color: draftLevel === l ? '#fff' : colors.text.secondary,
                  }}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={start}
            disabled={!draftDate}
            style={{
              padding: 14, borderRadius: 14, border: 'none',
              cursor: draftDate ? 'pointer' : 'default',
              background: draftDate ? colors.brand.coral : colors.surface.s3,
              color: draftDate ? '#fff' : colors.text.quaternary,
              fontWeight: 700, fontSize: 14,
            }}
          >
            {t('plan.create')}
          </button>
        </div>
      </div>
    );
  }

  const pct = view.total ? Math.round((view.doneCount / view.total) * 100) : 0;
  const items = showAll ? view.remaining : view.todaysItems;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 32 }}>
      <Header title={t('plan.title')} onBack={onBack} t={t} />

      {/* ── Countdown ────────────────────────────────────────────────────── */}
      <div style={{
        borderRadius: 18, padding: 16, background: colors.surface.s1,
        border: `1px solid ${view.onTrack ? colors.line.soft : `${colors.semantic.attention}55`}`,
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <span style={{
            fontFamily: fonts.display, fontSize: 40, fontWeight: 400, lineHeight: 1,
            color: view.examPassed ? colors.text.tertiary : colors.brand.coral,
          }}>
            {view.examPassed ? '—' : view.daysLeft}
          </span>
          <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 14 }}>
            {view.examPassed
              ? t('plan.examPassed')
              : view.daysLeft === 0 ? t('plan.examToday') : t('plan.daysLeft')}
          </span>
          <span style={{
            marginLeft: 'auto', fontFamily: fonts.mono, fontSize: 10.5, color: colors.text.quaternary,
          }}>
            {state.level} · {state.examDate}
          </span>
        </div>

        {/* Overall progress */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: colors.text.secondary, fontSize: 12.5 }}>
              {t('plan.overall', { done: view.doneCount, total: view.total })}
            </span>
            <span style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.text.mid }}>{pct}%</span>
          </div>
          <Bar value={view.doneCount} max={view.total} accent={colors.brand.coral} />
        </div>

        {/* The honest line: what the plan asks of you today, and why. */}
        <div style={{
          borderRadius: 12, padding: '10px 12px',
          background: view.onTrack ? colors.surface.s2 : 'rgba(255,178,62,0.12)',
          display: 'flex', alignItems: 'flex-start', gap: 8,
        }}>
          <Target size={13} style={{
            color: view.onTrack ? colors.text.tertiary : colors.semantic.attention,
            flexShrink: 0, marginTop: 2,
          }} />
          <span className="wrap-anywhere" style={{ color: colors.text.mid, fontSize: 12.5, lineHeight: 1.5 }}>
            {view.remaining.length === 0
              ? t('plan.allDone')
              : view.onTrack
                ? t('plan.pace', { perDay: view.perDay })
                : t('plan.behind', { behind: view.behindBy, perDay: view.perDay })}
          </span>
        </div>
      </div>

      {/* ── Per-skill progress ───────────────────────────────────────────── */}
      <div style={{
        borderRadius: 16, padding: 14, background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 11,
      }}>
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.text.quaternary,
        }}>
          {t('plan.bySkill')}
        </span>
        {view.bySkill.map((row) => {
          const meta = SKILL[row.skill];
          const Icon = meta.icon;
          return (
            <div key={row.skill} style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Icon size={12} style={{ color: meta.accent, flexShrink: 0 }} />
                <span style={{ flex: 1, color: colors.text.mid, fontSize: 12.5 }}>{meta.label}</span>
                <span style={{ fontFamily: fonts.mono, fontSize: 10.5, color: colors.text.quaternary }}>
                  {row.done}/{row.total}
                </span>
              </div>
              <Bar value={row.done} max={row.total} accent={meta.accent} />
            </div>
          );
        })}
      </div>

      {/* ── Today ────────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
        <CalendarDays size={13} style={{ color: colors.brand.coral, flexShrink: 0 }} />
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.brand.coral,
        }}>
          {showAll ? t('plan.everythingLeft') : t('plan.todayHeading')}
        </span>
        {!showAll && view.minutesToday > 0 && (
          <span style={{ fontFamily: fonts.mono, fontSize: 10.5, color: colors.text.quaternary }}>
            ~{view.minutesToday} min
          </span>
        )}
        <button
          onClick={() => setShowAll((s) => !s)}
          style={{
            marginLeft: 'auto', padding: '5px 10px', borderRadius: 9, cursor: 'pointer',
            background: 'transparent', border: `1px dashed ${colors.line.default}`,
            color: colors.text.secondary, fontSize: 11.5, fontWeight: 600,
          }}
        >
          {showAll ? t('plan.showToday') : t('plan.showAll', { count: view.remaining.length })}
        </button>
      </div>

      {view.todayComplete && !showAll ? (
        <div style={{
          borderRadius: 16, padding: 18, background: colors.surface.s1,
          border: `1px solid ${colors.semantic.success}55`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Check size={16} style={{ color: colors.semantic.success, flexShrink: 0 }} />
          <span className="wrap-anywhere" style={{ color: colors.text.primary, fontSize: 14, fontWeight: 600 }}>
            {t('plan.doneForToday', { count: view.doneToday })}
          </span>
        </div>
      ) : items.length === 0 ? (
        <div style={{
          borderRadius: 16, padding: 18, background: colors.surface.s1,
          border: `1px solid ${colors.semantic.success}55`,
        }}>
          <span style={{ color: colors.semantic.success, fontSize: 14, fontWeight: 700 }}>
            {t('plan.allDone')}
          </span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((item) => (
            <ItemRow key={item.uid} item={item} onOpen={() => open(item)} onToggle={() => toggle(item.uid)} t={t} />
          ))}
        </div>
      )}

      {/* ── Reset ────────────────────────────────────────────────────────── */}
      <button
        onClick={() => { clearPlan(); setState(null); setDraftDate(''); }}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          marginTop: 6, padding: 12, borderRadius: 12, cursor: 'pointer',
          background: 'transparent', border: `1px solid ${colors.line.soft}`,
          color: colors.text.tertiary, fontSize: 12.5, fontWeight: 600,
        }}
      >
        <RotateCcw size={13} />{t('plan.reset')}
      </button>
    </div>
  );
}

// ── Bits ────────────────────────────────────────────────────────────────────

function Bar({ value, max, accent }: { value: number; max: number; accent: string }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div style={{ height: 5, borderRadius: 3, background: colors.surface.s3, overflow: 'hidden' }}>
      <div style={{
        width: `${pct}%`, height: '100%', background: accent, borderRadius: 3,
        transition: 'width 400ms cubic-bezier(0.16,1,0.3,1)',
      }} />
    </div>
  );
}

function ItemRow({ item, onOpen, onToggle, t }: {
  item: PlanItem; onOpen: () => void; onToggle: () => void;
  t: (k: string, o?: Record<string, unknown>) => string;
}) {
  const meta = SKILL[item.skill];
  const Icon = meta.icon;
  const external = item.action.kind === 'link';
  return (
    <div style={{
      display: 'flex', alignItems: 'stretch', gap: 0, borderRadius: 12,
      background: colors.surface.s1, border: `1px solid ${colors.line.soft}`, overflow: 'hidden',
    }}>
      <button
        onClick={onToggle}
        aria-label={t('plan.markDone')}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          width: 44, cursor: 'pointer', background: 'transparent', border: 'none',
          borderRight: `1px solid ${colors.line.soft}`, color: colors.text.quaternary,
        }}
      >
        <span style={{
          width: 18, height: 18, borderRadius: 6,
          border: `1.5px solid ${colors.line.default}`, display: 'block',
        }} />
      </button>
      <button
        onClick={onOpen}
        style={{
          flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 10,
          textAlign: 'left', padding: '11px 13px', cursor: 'pointer',
          background: 'transparent', border: 'none',
        }}
      >
        <Icon size={14} style={{ color: meta.accent, flexShrink: 0 }} />
        <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span className="wrap-anywhere" style={{
            color: colors.text.primary, fontFamily: fonts.display, fontSize: 14.5, lineHeight: 1.3,
          }}>
            {item.title}
          </span>
          <span style={{ fontFamily: fonts.mono, fontSize: 9.5, color: colors.text.quaternary }}>
            {meta.label} · {item.minutes} min
          </span>
        </span>
        {external && <ExternalLink size={13} style={{ color: colors.text.tertiary, flexShrink: 0 }} />}
      </button>
    </div>
  );
}

function Header({ title, onBack, t }: {
  title: string; onBack: () => void; t: (k: string) => string;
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
      <h1 className="wrap-anywhere" style={{
        flex: 1, minWidth: 0, fontFamily: fonts.display, fontSize: 24, fontWeight: 400,
        letterSpacing: '-0.02em', color: colors.text.primary, margin: 0, lineHeight: 1.15,
      }}>
        {title}
      </h1>
    </div>
  );
}

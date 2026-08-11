import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowLeft, BookOpen, Check, ExternalLink, Headphones, Mic, PenLine, Puzzle,
  TrendingDown, Volume2,
} from 'lucide-react';

import type { CEFRLevel } from '../../types';
import type { AppView } from '../../types';
import type { TaskFormat, TrainingSkill } from '../../types/training';
import { CLOZE_TASKS } from '../../data/training/clozeTasks';
import { READING_TASKS } from '../../data/training/readingTasks';
import { PRODUCTION_TASKS } from '../../data/training/productionTasks';
import { BANK_TASKS } from '../../data/training/bankTasks';
import { MATCHING_TASKS } from '../../data/training/matchingTasks';
import { ERROR_TASKS } from '../../data/training/errorTasks';
import { ORDER_TASKS } from '../../data/training/orderTasks';
import { DICTATION_TASKS } from '../../data/training/dictationTasks';
import { listeningResourcesFor } from '../../data/plan/listeningResources';
import { getResults, saveResult, weakestPoints } from '../../lib/training/trainingStore';
import { TRAINING_TASK_ID_KEY, takeHandoff } from '../../lib/search/keys';
import { colors, fonts } from '../../lib/theme/tokens';
import { GRAMMAR_TOPIC_ID_KEY } from '../grammar/GrammarTopicPage';
import { BankTaskPage } from './BankTaskPage';
import { ClozeTaskPage } from './ClozeTaskPage';
import { DictationTaskPage } from './DictationTaskPage';
import { ErrorTaskPage } from './ErrorTaskPage';
import { MatchingTaskPage } from './MatchingTaskPage';
import { OrderTaskPage } from './OrderTaskPage';
import { ProductionTaskPage } from './ProductionTaskPage';
import { ReadingTaskPage } from './ReadingTaskPage';

/**
 * Zertifikatstraining — exam-format practice across every level and section.
 *
 * No certificate is named anywhere, and that is deliberate: the section shapes
 * are common to German exams generally, and a learner who has never decided
 * which one to sit still benefits from the format practice.
 *
 * The hub owns the whole flow rather than adding six entries to AppView. That
 * keeps the change to navigation to a single new view, which is what the
 * existing custom stack is comfortable with.
 */

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const LEVEL_KEY = 'sprako:training:level';

const SECTIONS: {
  id: TrainingSkill;
  de: string;
  icon: typeof Puzzle;
  accent: string;
}[] = [
  { id: 'sprachbausteine', de: 'Sprachbausteine', icon: Puzzle, accent: colors.semantic.ai },
  { id: 'lesen', de: 'Leseverstehen', icon: BookOpen, accent: colors.semantic.ai },
  { id: 'hoeren', de: 'Hörverstehen', icon: Headphones, accent: colors.semantic.attention },
  { id: 'schreiben', de: 'Schreiben', icon: PenLine, accent: colors.semantic.success },
  { id: 'sprechen', de: 'Sprechen', icon: Mic, accent: colors.brand.coral },
];

type OpenTask =
  | { kind: 'cloze'; id: string }
  | { kind: 'reading'; id: string }
  | { kind: 'production'; id: string }
  | { kind: 'bank'; id: string }
  | { kind: 'matching'; id: string }
  | { kind: 'error'; id: string }
  | { kind: 'order'; id: string }
  | { kind: 'dictation'; id: string };

/** A row in a section's task list. */
interface TaskRow {
  id: string;
  title: string;
  minutes: number;
  format: TaskFormat;
  open: OpenTask;
}

/** Badge colour per format — the sections themselves stay colour-coded by skill. */
const FORMAT_ACCENT: Record<TaskFormat, string> = {
  choice: colors.text.quaternary,
  bank: colors.semantic.success,
  matching: colors.semantic.ai,
  error: colors.semantic.error,
  truefalse: colors.semantic.attention,
  production: colors.brand.coral,
  order: colors.brand.coral,
  dictation: colors.semantic.attention,
};

/** Spelled out rather than built from the format name, so a key can never be
 *  silently wrong — 'truefalse' would capitalise to formatTruefalse. */
const FORMAT_KEY: Record<TaskFormat, string> = {
  choice: 'training.formatChoice',
  bank: 'training.formatBank',
  matching: 'training.formatMatching',
  error: 'training.formatError',
  truefalse: 'training.formatTrueFalse',
  production: 'training.formatProduction',
  order: 'training.formatOrder',
  dictation: 'training.formatDictation',
};

interface TrainingHubProps {
  setView: (view: AppView) => void;
  onBack: () => void;
}

export function TrainingHub({ setView, onBack }: TrainingHubProps) {
  const { t } = useTranslation();
  const [level, setLevel] = useState<CEFRLevel>(() => {
    try {
      const saved = localStorage.getItem(LEVEL_KEY);
      return LEVELS.includes(saved as CEFRLevel) ? (saved as CEFRLevel) : 'B1';
    } catch {
      return 'B1';
    }
  });
  // A search result can name a task directly. Read once and cleared, so coming
  // back to the hub by any other route does not reopen it.
  const [open, setOpen] = useState<OpenTask | null>(() => {
    const id = takeHandoff(TRAINING_TASK_ID_KEY);
    if (!id) return null;
    {
      if (CLOZE_TASKS.some((t) => t.id === id)) return { kind: 'cloze', id };
      if (READING_TASKS.some((t) => t.id === id)) return { kind: 'reading', id };
      if (PRODUCTION_TASKS.some((t) => t.id === id)) return { kind: 'production', id };
      if (BANK_TASKS.some((t) => t.id === id)) return { kind: 'bank', id };
      if (MATCHING_TASKS.some((t) => t.id === id)) return { kind: 'matching', id };
      if (ERROR_TASKS.some((t) => t.id === id)) return { kind: 'error', id };
      if (ORDER_TASKS.some((t) => t.id === id)) return { kind: 'order', id };
      if (DICTATION_TASKS.some((t) => t.id === id)) return { kind: 'dictation', id };
      return null;
    }
  });
  const [resultsVersion, setResultsVersion] = useState(0);

  const results = useMemo(() => getResults(), [resultsVersion]);
  const weak = useMemo(() => weakestPoints(4), [resultsVersion]);

  const pickLevel = (next: CEFRLevel) => {
    setLevel(next);
    try { localStorage.setItem(LEVEL_KEY, next); } catch { /* private mode */ }
  };

  const openTopic = useCallback((topicId: string) => {
    try { window.sessionStorage.setItem(GRAMMAR_TOPIC_ID_KEY, topicId); } catch { /* ignore */ }
    setView('grammar-topic');
  }, [setView]);

  // ── An open task takes over the screen ────────────────────────────────────
  if (open) {
    const close = () => { setOpen(null); setResultsVersion((n) => n + 1); };

    if (open.kind === 'cloze') {
      const task = CLOZE_TASKS.find((c) => c.id === open.id);
      if (task) {
        return (
          <ClozeTaskPage
            task={task}
            onBack={close}
            onOpenTopic={openTopic}
            onComplete={({ correct, total, weakPoints }) => saveResult({
              taskId: task.id, correct, total, weakPoints,
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'reading') {
      const task = READING_TASKS.find((r) => r.id === open.id);
      if (task) {
        return (
          <ReadingTaskPage
            task={task}
            onBack={close}
            onComplete={({ correct, total }) => saveResult({
              taskId: task.id, correct, total, weakPoints: [],
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'production') {
      const task = PRODUCTION_TASKS.find((p) => p.id === open.id);
      if (task) return <ProductionTaskPage task={task} onBack={close} />;
    }
    if (open.kind === 'bank') {
      const task = BANK_TASKS.find((b) => b.id === open.id);
      if (task) {
        return (
          <BankTaskPage
            task={task}
            onBack={close}
            onOpenTopic={openTopic}
            onComplete={({ correct, total, weakPoints }) => saveResult({
              taskId: task.id, correct, total, weakPoints,
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'matching') {
      const task = MATCHING_TASKS.find((m) => m.id === open.id);
      if (task) {
        return (
          <MatchingTaskPage
            task={task}
            onBack={close}
            onComplete={({ correct, total }) => saveResult({
              taskId: task.id, correct, total, weakPoints: [],
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'order') {
      const task = ORDER_TASKS.find((o) => o.id === open.id);
      if (task) {
        return (
          <OrderTaskPage
            task={task}
            onBack={close}
            onOpenTopic={openTopic}
            onComplete={({ correct, total, weakPoints }) => saveResult({
              taskId: task.id, correct, total, weakPoints,
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'dictation') {
      const task = DICTATION_TASKS.find((d) => d.id === open.id);
      if (task) {
        return (
          <DictationTaskPage
            task={task}
            onBack={close}
            onOpenTopic={openTopic}
            onComplete={({ correct, total, weakPoints }) => saveResult({
              taskId: task.id, correct, total, weakPoints,
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    if (open.kind === 'error') {
      const task = ERROR_TASKS.find((e) => e.id === open.id);
      if (task) {
        return (
          <ErrorTaskPage
            task={task}
            onBack={close}
            onOpenTopic={openTopic}
            onComplete={({ correct, total, weakPoints }) => saveResult({
              taskId: task.id, correct, total, weakPoints,
              completedAt: new Date().toISOString(),
            })}
          />
        );
      }
    }
    // Unknown id — fall through to the hub rather than showing a blank screen.
    // No state reset here: setting state during render is not allowed, and the
    // stale id is harmless because the next tap replaces it.
  }

  const here = <T extends { level: CEFRLevel }>(list: T[]) => list.filter((x) => x.level === level);
  const readingFormat = (r: (typeof READING_TASKS)[number]): TaskFormat =>
    r.format === 'truefalse' ? 'truefalse' : 'choice';

  // The new formats slot into the section they belong to rather than adding
  // sections of their own: a Wortbank is Sprachbausteine, a Zuordnung is Lesen.
  // Navigation stays as it was; only the variety inside each section grows.
  const bySection: Record<TrainingSkill, TaskRow[]> = {
    sprachbausteine: [
      ...here(CLOZE_TASKS).map((c): TaskRow => ({
        id: c.id, title: c.title, minutes: c.minutes, format: 'choice', open: { kind: 'cloze', id: c.id },
      })),
      ...here(BANK_TASKS).map((b): TaskRow => ({
        id: b.id, title: b.title, minutes: b.minutes, format: 'bank', open: { kind: 'bank', id: b.id },
      })),
      ...here(ERROR_TASKS).map((e): TaskRow => ({
        id: e.id, title: e.title, minutes: e.minutes, format: 'error', open: { kind: 'error', id: e.id },
      })),
      ...here(ORDER_TASKS).filter((o) => o.skill === 'sprachbausteine').map((o): TaskRow => ({
        id: o.id, title: o.title, minutes: o.minutes, format: 'order', open: { kind: 'order', id: o.id },
      })),
    ],
    lesen: [
      ...here(READING_TASKS).filter((r) => r.skill === 'lesen').map((r): TaskRow => ({
        id: r.id, title: r.title, minutes: r.minutes, format: readingFormat(r), open: { kind: 'reading', id: r.id },
      })),
      ...here(MATCHING_TASKS).map((m): TaskRow => ({
        id: m.id, title: m.title, minutes: m.minutes, format: 'matching', open: { kind: 'matching', id: m.id },
      })),
      ...here(ORDER_TASKS).filter((o) => o.skill === 'lesen').map((o): TaskRow => ({
        id: o.id, title: o.title, minutes: o.minutes, format: 'order', open: { kind: 'order', id: o.id },
      })),
    ],
    hoeren: [
      ...here(READING_TASKS).filter((r) => r.skill === 'hoeren').map((r): TaskRow => ({
        id: r.id, title: r.title, minutes: r.minutes, format: readingFormat(r), open: { kind: 'reading', id: r.id },
      })),
      ...here(DICTATION_TASKS).map((d): TaskRow => ({
        id: d.id, title: d.title, minutes: d.minutes, format: 'dictation', open: { kind: 'dictation', id: d.id },
      })),
    ],
    schreiben: here(PRODUCTION_TASKS).filter((p) => p.skill === 'schreiben').map((p): TaskRow => ({
      id: p.id, title: p.title, minutes: p.minutes, format: 'production', open: { kind: 'production', id: p.id },
    })),
    sprechen: here(PRODUCTION_TASKS).filter((p) => p.skill === 'sprechen').map((p): TaskRow => ({
      id: p.id, title: p.title, minutes: p.minutes, format: 'production', open: { kind: 'production', id: p.id },
    })),
  };

  const total = Object.values(bySection).reduce((n, list) => n + list.length, 0);
  const done = Object.values(bySection)
    .flat()
    .filter((task) => results[task.id]).length;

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
          <h1 className="wrap-anywhere" style={{
            fontFamily: fonts.display, fontSize: 26, fontWeight: 400, letterSpacing: '-0.025em',
            color: colors.text.primary, margin: 0, lineHeight: 1.1,
          }}>
            Zertifikats<span style={{ fontStyle: 'italic', color: colors.brand.coral }}>training</span>
          </h1>
          <p className="wrap-anywhere" style={{
            color: colors.text.secondary, fontSize: 13, lineHeight: 1.5, margin: '6px 0 0',
          }}>
            {t('training.hubIntro')}
          </p>
        </div>
      </div>

      {/* ── Level picker ─────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
        {LEVELS.map((l) => (
          <button
            key={l}
            onClick={() => pickLevel(l)}
            style={{
              padding: '8px 14px', borderRadius: 10, cursor: 'pointer', flexShrink: 0,
              fontFamily: fonts.mono, fontSize: 12.5, fontWeight: 700, letterSpacing: '0.04em',
              background: level === l ? colors.brand.coral : colors.surface.s2,
              border: `1px solid ${level === l ? colors.brand.coral : colors.line.soft}`,
              color: level === l ? '#fff' : colors.text.secondary,
            }}
          >
            {l}
          </button>
        ))}
      </div>

      {/* ── Progress at this level ───────────────────────────────────────── */}
      <div style={{
        borderRadius: 14, padding: '12px 14px', background: colors.surface.s1,
        border: `1px solid ${colors.line.soft}`, display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', color: colors.text.mid, fontSize: 13, fontWeight: 600 }}>
            {t('training.levelProgress', { level, done, total })}
          </span>
          <div style={{
            height: 5, borderRadius: 3, marginTop: 8, overflow: 'hidden',
            background: colors.surface.s3,
          }}>
            <div style={{
              width: total ? `${(done / total) * 100}%` : '0%', height: '100%',
              background: colors.brand.coral, borderRadius: 3,
              transition: 'width 400ms cubic-bezier(0.16,1,0.3,1)',
            }} />
          </div>
        </div>
      </div>

      {/* ── What you keep getting wrong ──────────────────────────────────── */}
      {weak.length > 0 && (
        <div style={{
          borderRadius: 16, padding: 14, background: colors.surface.s1,
          border: `1px solid ${colors.brand.coral}44`, display: 'flex', flexDirection: 'column', gap: 9,
        }}>
          <span style={{
            display: 'flex', alignItems: 'center', gap: 7,
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
            textTransform: 'uppercase', color: colors.brand.coral,
          }}>
            <TrendingDown size={12} />{t('training.yourWeakPoints')}
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {weak.map((w) => (
              <span key={w.point} style={{
                padding: '6px 10px', borderRadius: 9, fontSize: 12.5,
                background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                color: colors.text.mid,
              }}>
                {w.point}
                <span style={{ fontFamily: fonts.mono, fontSize: 10, color: colors.text.quaternary, marginLeft: 6 }}>
                  ×{w.misses}
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Sections ─────────────────────────────────────────────────────── */}
      {SECTIONS.map((section) => {
        const tasks = bySection[section.id];
        const Icon = section.icon;
        return (
          <div key={section.id} style={{
            borderRadius: 16, padding: 14, background: colors.surface.s1,
            border: `1px solid ${colors.line.soft}`, display: 'flex', flexDirection: 'column', gap: 9,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{
                display: 'flex', padding: 8, borderRadius: 10, flexShrink: 0,
                background: `${section.accent}1A`, color: section.accent,
              }}>
                <Icon size={15} />
              </span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ display: 'block', color: colors.text.primary, fontSize: 14.5, fontWeight: 700 }}>
                  {section.de}
                </span>
                <span style={{ display: 'block', color: colors.text.tertiary, fontSize: 12, marginTop: 1 }}>
                  {t(`training.desc.${section.id}`)}
                </span>
              </div>
            </div>

            {tasks.length === 0 ? (
              <span style={{ color: colors.text.quaternary, fontSize: 12.5, padding: '4px 2px' }}>
                {t('training.noneAtLevel', { level })}
              </span>
            ) : null}

            {/* Real German voices for the listening section. The tasks above are
                read by the device so their questions can match word for word;
                these are actual speakers, which is what trains the ear. */}
            {section.id === 'hoeren' && (
              <div style={{
                borderRadius: 12, padding: '11px 12px', marginTop: 2,
                background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                display: 'flex', flexDirection: 'column', gap: 8,
              }}>
                <span className="wrap-anywhere" style={{
                  color: colors.text.tertiary, fontSize: 11.5, lineHeight: 1.5,
                }}>
                  {t('training.realVoices')}
                </span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {listeningResourcesFor(level).map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none',
                        padding: '10px 12px', borderRadius: 10,
                        background: colors.surface.s1,
                        border: `1px solid ${colors.semantic.attention}33`,
                      }}
                    >
                      <Volume2 size={13} style={{ color: colors.semantic.attention, flexShrink: 0 }} />
                      <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <span className="wrap-anywhere" style={{
                          color: colors.text.primary, fontSize: 13.5, fontWeight: 600,
                        }}>
                          {resource.title}
                        </span>
                        <span className="wrap-anywhere" style={{
                          color: colors.text.tertiary, fontSize: 11.5, lineHeight: 1.45,
                        }}>
                          {resource.what}
                        </span>
                      </span>
                      <span style={{
                        flexShrink: 0, fontFamily: fonts.mono, fontSize: 10,
                        color: colors.text.quaternary,
                      }}>
                        {resource.minutes} min
                      </span>
                      <ExternalLink size={12} style={{ color: colors.text.tertiary, flexShrink: 0 }} />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {tasks.map((task) => {
              const result = results[task.id];
              return (
                <button
                  key={task.id}
                  onClick={() => setOpen(task.open)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, width: '100%',
                    textAlign: 'left', padding: '11px 13px', borderRadius: 12, cursor: 'pointer',
                    background: colors.surface.s2, border: `1px solid ${colors.line.soft}`,
                  }}
                >
                  <span style={{
                    flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 4,
                  }}>
                    <span className="wrap-anywhere" style={{
                      color: colors.text.primary, fontFamily: fonts.display, fontSize: 15,
                    }}>
                      {task.title}
                    </span>
                    {/* Without this a learner cannot tell that two tasks in the
                        same section want completely different things of them. */}
                    <span style={{
                      alignSelf: 'flex-start', padding: '2px 7px', borderRadius: 6,
                      fontFamily: fonts.mono, fontSize: 9, fontWeight: 600,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      background: `${FORMAT_ACCENT[task.format]}1A`,
                      color: FORMAT_ACCENT[task.format],
                    }}>
                      {t(FORMAT_KEY[task.format])}
                    </span>
                  </span>
                  {result ? (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0,
                      fontFamily: fonts.mono, fontSize: 11, fontWeight: 700,
                      color: result.correct === result.total ? colors.semantic.success : colors.text.tertiary,
                    }}>
                      <Check size={12} />{result.correct}/{result.total}
                    </span>
                  ) : (
                    <span style={{
                      flexShrink: 0, fontFamily: fonts.mono, fontSize: 11, color: colors.text.quaternary,
                    }}>
                      {task.minutes} min
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

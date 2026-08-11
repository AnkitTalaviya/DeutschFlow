import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ExternalLink, Flame, Headphones, Shuffle } from 'lucide-react';

import type { CEFRLevel } from '../../types';
import {
  daysWithoutRepeat, loadDaily, pickForDay, saveDaily, streak,
  type DailyLibrary,
} from '../../lib/plan/dailyActivity';
import { today } from '../../lib/plan/examPlan';
import { colors, fonts } from '../../lib/theme/tokens';

/**
 * One listening activity a day, done somewhere else.
 *
 * The app deliberately does not try to host this. It picks the day's activity,
 * says exactly what to do on that site, and takes a tick when the learner comes
 * back — that is the whole loop. A list of links was a bookmark folder; a single
 * dated task with a streak behind it is something you actually open.
 */

interface DailyActivityCardProps {
  level: CEFRLevel;
  library: DailyLibrary;
  /** localStorage key — listening and reading keep separate streaks. */
  storageKey: string;
  heading: string;
  accent: string;
  icon: typeof Headphones;
}

export function DailyActivityCard({
  level, library, storageKey, heading, accent, icon: Icon,
}: DailyActivityCardProps) {
  const { t } = useTranslation();
  const [state, setState] = useState(() => loadDaily(storageKey));
  const day = today();

  const activity = useMemo(
    () => pickForDay(library, level, day, state.offset),
    [library, level, day, state.offset],
  );
  const runway = useMemo(() => daysWithoutRepeat(library, level), [library, level]);

  const doneToday = Boolean(state.done[day]);
  const run = streak(state, day);

  const persist = (next: typeof state) => { saveDaily(storageKey, next); setState(next); };

  const toggleDone = () => {
    if (!activity) return;
    const done = { ...state.done };
    if (done[day]) delete done[day]; else done[day] = activity.id;
    persist({ ...state, done });
  };

  if (!activity) return null;
  const { resource, technique } = activity;

  return (
    <div style={{
      borderRadius: 16, padding: 15,
      background: colors.surface.s1,
      border: `1px solid ${doneToday ? `${colors.semantic.success}55` : `${accent}55`}`,
      display: 'flex', flexDirection: 'column', gap: 12,
    }}>
      {/* ── Heading ──────────────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon size={13} style={{ color: accent, flexShrink: 0 }} />
        <span style={{
          fontFamily: fonts.mono, fontSize: 10, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: accent,
        }}>
          {heading}
        </span>
        {run > 0 && (
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 'auto',
            padding: '3px 8px', borderRadius: 7,
            background: colors.brand.coralGlow, color: colors.brand.coral,
            fontFamily: fonts.mono, fontSize: 10.5, fontWeight: 700,
          }}>
            <Flame size={11} />{t('listening.streak', { count: run })}
          </span>
        )}
      </div>

      {/* ── The one activity ─────────────────────────────────────────────── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="wrap-anywhere" style={{
          fontFamily: fonts.display, fontSize: 17, color: colors.text.primary, lineHeight: 1.25,
        }}>
          {resource.title}
        </span>
        <span className="wrap-anywhere" style={{
          color: colors.text.tertiary, fontSize: 12, lineHeight: 1.45,
        }}>
          {resource.what}
        </span>
        <span style={{
          alignSelf: 'flex-start', marginTop: 3, padding: '3px 9px', borderRadius: 7,
          background: `${accent}1A`, color: accent,
          fontFamily: fonts.mono, fontSize: 9.5, fontWeight: 700,
          letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          {technique.label}
        </span>
      </div>

      {/* The instruction is the point — a link without one is just a bookmark. */}
      <div style={{
        borderRadius: 11, padding: '11px 12px', background: colors.surface.s2,
        display: 'flex', flexDirection: 'column', gap: 4,
      }}>
        <span style={{
          fontFamily: fonts.mono, fontSize: 9, fontWeight: 600, letterSpacing: '0.1em',
          textTransform: 'uppercase', color: colors.text.quaternary,
        }}>
          {t('listening.yourTask')}
        </span>
        <span className="wrap-anywhere" style={{
          color: colors.text.mid, fontSize: 13.5, lineHeight: 1.55,
        }}>
          {technique.task}
        </span>
      </div>

      {/* ── Go, then come back and tick ──────────────────────────────────── */}
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          padding: 13, borderRadius: 12, textDecoration: 'none',
          background: accent, color: '#0B0B0F',
          fontWeight: 700, fontSize: 14,
        }}
      >
        {t('listening.open', { minutes: technique.minutes })}
        <ExternalLink size={14} />
      </a>

      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={toggleDone}
          style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: 11, borderRadius: 11, cursor: 'pointer',
            background: doneToday ? 'rgba(107,226,181,0.13)' : 'transparent',
            border: `1px solid ${doneToday ? colors.semantic.success : colors.line.default}`,
            color: doneToday ? colors.semantic.success : colors.text.secondary,
            fontSize: 12.5, fontWeight: 600,
          }}
        >
          <Check size={13} />
          {doneToday ? t('listening.doneToday') : t('listening.markDone')}
        </button>
        <button
          onClick={() => persist({ ...state, offset: state.offset + 1 })}
          aria-label={t('listening.another')}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '11px 13px', borderRadius: 11, cursor: 'pointer',
            background: 'transparent', border: `1px solid ${colors.line.soft}`,
            color: colors.text.tertiary, fontSize: 12.5, fontWeight: 600,
          }}
        >
          <Shuffle size={13} />
        </button>
      </div>

      <span className="wrap-anywhere" style={{
        color: colors.text.quaternary, fontSize: 11, lineHeight: 1.45,
      }}>
        {t('listening.note', { days: runway })}
      </span>
    </div>
  );
}

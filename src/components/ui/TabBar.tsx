/**
 * Sprako new 4-tab navigation bar.
 * Standalone — does NOT replace Navigation.tsx yet (Phase 2 will wire it).
 * Renders: Heute · Lernen · Sprechen · Du
 */
import React from 'react';
import { cn } from '../../lib/utils';
import { colors, fonts, motion } from '../../lib/theme/tokens';

export type DFTab = 'heute' | 'lernen' | 'sprechen' | 'du';

interface TabItem {
  key: DFTab;
  label: string;
  icon: (active: boolean) => React.ReactNode;
}

const tabs: TabItem[] = [
  {
    key: 'heute',
    label: 'Heute',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
        <rect x="3" y="4" width="18" height="18" rx="3" />
        <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'lernen',
    label: 'Lernen',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
        <path d="M4 19V7a2 2 0 012-2h12a2 2 0 012 2v12" strokeLinecap="round" />
        <path d="M4 19h16M9 11h6M9 15h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'sprechen',
    label: 'Sprechen',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
        <path d="M12 2a3 3 0 013 3v5a3 3 0 01-6 0V5a3 3 0 013-3z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19 10a7 7 0 01-14 0M12 19v3M9 22h6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    key: 'du',
    label: 'Du',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" strokeLinecap="round" />
      </svg>
    ),
  },
];

interface TabBarProps {
  activeTab: DFTab;
  onTabChange: (tab: DFTab) => void;
  className?: string;
}

export function TabBar({ activeTab, onTabChange, className }: TabBarProps) {
  return (
    <nav
      className={cn('flex items-end justify-around pb-safe', className)}
      style={{
        // Theme token, not a literal — the bar sits over four themes, and a
        // hardcoded near-black read as a dark slab in light and paper mode.
        background: colors.background.glass,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `1px solid ${colors.line.soft}`,
        paddingTop: '8px',
        paddingBottom: 'max(env(safe-area-inset-bottom), 12px)',
      }}
    >
      {tabs.map(({ key, label, icon }) => {
        const active = activeTab === key;
        return (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            aria-label={label}
            aria-pressed={active}
            className="flex flex-col items-center gap-0.5 min-w-[56px] py-1 select-none"
            style={{
              color: active ? colors.brand.coral : colors.text.tertiary,
              transition: `color ${motion.duration.micro} ${motion.easing.standard}`,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {icon(active)}
            <span
              style={{
                fontFamily: fonts.body,
                fontSize: '10px',
                fontWeight: active ? 600 : 500,
                letterSpacing: '0.01em',
                lineHeight: 1.2,
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

// ── Light-mode variant ────────────────────────────────────────────────────────

export function TabBarLight({ activeTab, onTabChange, className }: TabBarProps) {
  return (
    <nav
      className={cn('flex items-end justify-around', className)}
      style={{
        background: 'rgba(251,248,243,0.9)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid #E6DFD3',
        paddingTop: '8px',
        paddingBottom: 'max(env(safe-area-inset-bottom), 12px)',
      }}
    >
      {tabs.map(({ key, label, icon }) => {
        const active = activeTab === key;
        return (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            aria-label={label}
            aria-pressed={active}
            className="flex flex-col items-center gap-0.5 min-w-[56px] py-1 select-none"
            style={{
              color: active ? colors.brand.coral : '#9A9488',
              transition: `color ${motion.duration.micro} ${motion.easing.standard}`,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {icon(active)}
            <span
              style={{
                fontFamily: fonts.body,
                fontSize: '10px',
                fontWeight: active ? 600 : 500,
                letterSpacing: '0.01em',
                lineHeight: 1.2,
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

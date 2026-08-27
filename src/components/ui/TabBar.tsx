/**
 * Sprako 4-section navigation bar: Heute · Lernen · Sprechen · Du.
 *
 * Section identity comes from src/lib/navigation/viewRegistry.ts; this file
 * only draws it. The labels are German by product decision (they are part of
 * the lesson), but they go through i18n rather than being hardcoded, so they
 * stay editable and the screen-reader label matches what is rendered.
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { colors, fonts, motion } from '../../lib/theme/tokens';
import {
  SECTION_LABEL_KEY,
  SECTION_ORDER,
  type DFSection,
} from '../../lib/navigation/viewRegistry';

/** @deprecated Use DFSection from viewRegistry — kept so old imports compile. */
export type DFTab = DFSection;

const ICONS: Record<DFSection, (active: boolean) => React.ReactNode> = {
  heute: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
    </svg>
  ),
  lernen: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
      <path d="M4 19V7a2 2 0 012-2h12a2 2 0 012 2v12" strokeLinecap="round" />
      <path d="M4 19h16M9 11h6M9 15h4" strokeLinecap="round" />
    </svg>
  ),
  sprechen: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
      <path d="M12 2a3 3 0 013 3v5a3 3 0 01-6 0V5a3 3 0 013-3z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 10a7 7 0 01-14 0M12 19v3M9 22h6" strokeLinecap="round" />
    </svg>
  ),
  du: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth={active ? 2.2 : 1.8} stroke="currentColor">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" strokeLinecap="round" />
    </svg>
  ),
};

interface TabBarProps {
  activeTab: DFSection;
  onTabChange: (tab: DFSection) => void;
  className?: string;
  /** Inactive label colour, for the light-surface variant. */
  inactiveColor?: string;
  background?: string;
  borderTop?: string;
}

export function TabBar({
  activeTab,
  onTabChange,
  className,
  inactiveColor = colors.text.tertiary,
  background = colors.background.glass,
  borderTop = colors.line.soft,
}: TabBarProps) {
  const { t } = useTranslation();

  return (
    <nav
      className={cn('flex items-end justify-around pb-safe', className)}
      style={{
        // Theme token, not a literal — the bar sits over four themes, and a
        // hardcoded near-black read as a dark slab in light and paper mode.
        background,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `1px solid ${borderTop}`,
        paddingTop: '8px',
        paddingBottom: 'max(env(safe-area-inset-bottom), 12px)',
      }}
    >
      {SECTION_ORDER.map((key) => {
        const active = activeTab === key;
        const label = t(SECTION_LABEL_KEY[key]);
        return (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            className="flex flex-col items-center gap-0.5 min-w-[56px] py-1 select-none"
            style={{
              color: active ? colors.brand.coral : inactiveColor,
              transition: `color ${motion.duration.micro} ${motion.easing.standard}`,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {ICONS[key](active)}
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

/** Light-surface variant — same bar, warmer chrome. */
export function TabBarLight(props: TabBarProps) {
  return (
    <TabBar
      {...props}
      background="rgba(251,248,243,0.9)"
      borderTop="#E6DFD3"
      inactiveColor="#9A9488"
    />
  );
}

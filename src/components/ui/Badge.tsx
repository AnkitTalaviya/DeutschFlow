import React from 'react';
import { cn } from '../../lib/utils';
import { colors, fonts, radius } from '../../lib/theme/tokens';

// ── CEFR Level Badge ──────────────────────────────────────────────────────────

type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

const cefrColor: Record<CEFRLevel, { bg: string; text: string }> = {
  A1: { bg: 'rgba(107,226,181,0.15)', text: '#6BE2B5' },
  A2: { bg: 'rgba(107,226,181,0.15)', text: '#6BE2B5' },
  B1: { bg: 'rgba(255,178,62,0.15)',  text: '#FFB23E' },
  B2: { bg: 'rgba(255,178,62,0.15)',  text: '#FFB23E' },
  C1: { bg: 'rgba(123,140,255,0.15)', text: '#7B8CFF' },
  C2: { bg: 'rgba(123,140,255,0.15)', text: '#7B8CFF' },
};

interface CEFRBadgeProps {
  level: CEFRLevel | string;
  className?: string;
}

export function CEFRBadge({ level, className }: CEFRBadgeProps) {
  const colors_ = cefrColor[level as CEFRLevel] ?? { bg: 'rgba(153,153,163,0.15)', text: '#9999A3' };
  return (
    <span
      className={cn('inline-flex items-center', className)}
      style={{
        fontFamily: fonts.mono,
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '0.04em',
        lineHeight: 1,
        paddingInline: '6px',
        paddingBlock: '3px',
        borderRadius: radius.sm,
        background: colors_.bg,
        color: colors_.text,
      }}
    >
      {level}
    </span>
  );
}

// ── German Gender Chip ────────────────────────────────────────────────────────
// Apply wherever a German noun is displayed — the single most important
// visual treatment in the design system.

type Article = 'der' | 'die' | 'das';

const articleColor: Record<Article, { bg: string; text: string; border: string }> = {
  der: { bg: 'rgba(123,140,255,0.12)', text: colors.gender.der, border: 'rgba(123,140,255,0.25)' },
  die: { bg: 'rgba(255,122,138,0.12)', text: colors.gender.die, border: 'rgba(255,122,138,0.25)' },
  das: { bg: 'rgba(107,226,181,0.12)', text: colors.gender.das, border: 'rgba(107,226,181,0.25)' },
};

interface GenderChipProps {
  article: Article;
  /** Show the article label alongside the chip (default: true) */
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const chipSize: Record<NonNullable<GenderChipProps['size']>, { fontSize: string; padding: string }> = {
  sm: { fontSize: '10px', padding: '2px 6px' },
  md: { fontSize: '12px', padding: '3px 8px' },
  lg: { fontSize: '15px', padding: '4px 12px' },
};

export function GenderChip({ article, showLabel = true, size = 'md', className }: GenderChipProps) {
  const c = articleColor[article];
  const { fontSize, padding } = chipSize[size];

  return (
    <span
      className={cn('inline-flex items-center font-semibold', className)}
      style={{
        fontFamily: fonts.body,
        fontSize,
        fontWeight: 600,
        letterSpacing: '-0.01em',
        padding,
        borderRadius: radius.full,
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
      }}
    >
      {showLabel ? article : article.charAt(0).toUpperCase()}
    </span>
  );
}

// ── SRS Status Badge ──────────────────────────────────────────────────────────

type SRSStatus = 'new' | 'learning' | 'review' | 'mastered' | 'leech' | 'suspended' | 'learn_again';

const statusConfig: Record<SRSStatus, { label: string; bg: string; text: string }> = {
  new:         { label: 'New',         bg: 'rgba(153,153,163,0.15)', text: '#9999A3' },
  learning:    { label: 'Learning',    bg: 'rgba(255,178,62,0.15)',  text: '#FFB23E' },
  review:      { label: 'Review',      bg: 'rgba(123,140,255,0.15)', text: '#7B8CFF' },
  mastered:    { label: 'Mastered',    bg: 'rgba(107,226,181,0.15)', text: '#6BE2B5' },
  learn_again: { label: 'Again',       bg: 'rgba(255,107,71,0.15)',  text: '#FF6B47' },
  leech:       { label: 'Leech',       bg: 'rgba(255,122,138,0.15)', text: '#FF7A8A' },
  suspended:   { label: 'Suspended',   bg: 'rgba(58,58,68,0.5)',     text: '#5C5C68' },
};

interface StatusBadgeProps {
  status: SRSStatus | string;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const cfg = statusConfig[status as SRSStatus] ?? statusConfig.new;
  return (
    <span
      className={cn('inline-flex items-center', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        paddingInline: '6px',
        paddingBlock: '2px',
        borderRadius: radius.sm,
        background: cfg.bg,
        color: cfg.text,
      }}
    >
      {cfg.label}
    </span>
  );
}

// ── Streak Pill ───────────────────────────────────────────────────────────────

interface StreakPillProps {
  count: number;
  className?: string;
}

export function StreakPill({ count, className }: StreakPillProps) {
  return (
    <span
      className={cn('inline-flex items-center gap-1', className)}
      style={{
        fontFamily: fonts.mono,
        fontSize: '12px',
        fontWeight: 700,
        paddingInline: '8px',
        paddingBlock: '3px',
        borderRadius: radius.full,
        background: 'rgba(255,107,71,0.15)',
        color: colors.brand.coral,
      }}
    >
      🔥 {count}
    </span>
  );
}

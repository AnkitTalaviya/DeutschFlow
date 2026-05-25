import React from 'react';
import { cn } from '../../lib/utils';

type ScreenBg = 'default' | 'warm';

interface ScreenProps {
  /** Warm bg (#0E0D0C) for hero/celebration moments; default is #0B0B0F */
  bg?: ScreenBg;
  /** Apply horizontal safe-area padding (24px). Default: true */
  padded?: boolean;
  /** Make the screen vertically scrollable */
  scrollable?: boolean;
  /** Extra bottom padding so content clears the tab bar (64px) */
  tabBarOffset?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const bgClass: Record<ScreenBg, string> = {
  default: 'bg-df-bg',
  warm:    'bg-df-bg-warm',
};

/**
 * Root wrapper for every new-design screen.
 * Handles background, safe-area insets, and scroll.
 * Does NOT replace MainLayout — use inside it per screen.
 */
export function Screen({
  bg = 'default',
  padded = true,
  scrollable = false,
  tabBarOffset = true,
  className,
  style,
  children,
}: ScreenProps) {
  return (
    <div
      className={cn(
        'flex flex-col min-h-dvh text-df-tx',
        bgClass[bg],
        padded && 'px-6',
        scrollable ? 'overflow-y-auto' : 'overflow-hidden',
        tabBarOffset && 'pb-20',
        'pt-safe',
        className,
      )}
      style={{ fontFamily: '"General Sans", -apple-system, system-ui, sans-serif', ...style }}
    >
      {children}
    </div>
  );
}

// ── ScreenHeader — sticky top bar with optional back button ─────────────────

interface ScreenHeaderProps {
  title?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  transparent?: boolean;
  className?: string;
}

export function ScreenHeader({ title, left, right, transparent, className }: ScreenHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between h-14 px-2 shrink-0',
        !transparent && 'border-b border-df-line-soft',
        className,
      )}
    >
      <div className="w-10 flex justify-start">{left}</div>
      <div className="flex-1 text-center">
        {typeof title === 'string' ? (
          <span
            className="text-df-tx font-semibold text-[15px]"
            style={{ fontFamily: '"General Sans", -apple-system, system-ui, sans-serif', letterSpacing: '-0.01em' }}
          >
            {title}
          </span>
        ) : title}
      </div>
      <div className="w-10 flex justify-end">{right}</div>
    </div>
  );
}

// ── Divider ──────────────────────────────────────────────────────────────────

export function Divider({ className }: { className?: string }) {
  return <div className={cn('h-px bg-df-line-soft', className)} />;
}

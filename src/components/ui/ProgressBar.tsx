import React from 'react';
import { cn } from '../../lib/utils';
import { colors, motion, radius } from '../../lib/theme/tokens';

type ProgressSize = 'xs' | 'sm' | 'md';

interface ProgressBarProps {
  /** 0–1 */
  value: number;
  size?: ProgressSize;
  /** Defaults to coral. Pass any valid CSS color string. */
  color?: string;
  /** Animate the fill when value changes */
  animated?: boolean;
  /** Optional track color override */
  trackColor?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Accessible label */
  'aria-label'?: string;
}

const sizeH: Record<ProgressSize, string> = { xs: '2px', sm: '3px', md: '4px' };

export function ProgressBar({
  value,
  size = 'sm',
  color = colors.brand.coral,
  animated = true,
  trackColor,
  className,
  style,
  'aria-label': ariaLabel,
}: ProgressBarProps) {
  const pct = Math.min(1, Math.max(0, value)) * 100;

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={ariaLabel}
      className={cn('w-full overflow-hidden', className)}
      style={{
        height: sizeH[size],
        borderRadius: radius.full,
        background: trackColor ?? colors.surface.s3,
        ...style,
      }}
    >
      <div
        style={{
          width: `${pct}%`,
          height: '100%',
          borderRadius: radius.full,
          background: color,
          transition: animated
            ? `width ${motion.duration.transition} ${motion.easing.standard}`
            : undefined,
        }}
      />
    </div>
  );
}

// ── Segmented progress (e.g. lesson steps) ───────────────────────────────────

interface SegmentedProgressProps {
  total: number;
  completed: number;
  color?: string;
  className?: string;
}

export function SegmentedProgress({
  total,
  completed,
  color = colors.brand.coral,
  className,
}: SegmentedProgressProps) {
  return (
    <div className={cn('flex gap-1', className)}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="flex-1"
          style={{
            height: '3px',
            borderRadius: radius.full,
            background: i < completed ? color : colors.surface.s3,
            transition: `background ${motion.duration.micro} ${motion.easing.standard}`,
          }}
        />
      ))}
    </div>
  );
}

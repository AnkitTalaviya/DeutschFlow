import React from 'react';
import { cn } from '../../lib/utils';
import { motion, radius } from '../../lib/theme/tokens';

type CardSurface = 's1' | 's2';

interface CardProps {
  surface?: CardSurface;
  /** Adds interactive hover/press states — use when the card is clickable */
  interactive?: boolean;
  /** Remove default border (useful inside another surface) */
  borderless?: boolean;
  /** Apply horizontal+vertical padding. Default: true */
  padded?: boolean;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

const surfaceBg: Record<CardSurface, string> = {
  s1: 'bg-df-s1',
  s2: 'bg-df-s2',
};

export function Card({
  surface = 's1',
  interactive = false,
  borderless = false,
  padded = true,
  onClick,
  className,
  style,
  children,
}: CardProps) {
  const Tag = onClick ? 'button' : 'div';

  return (
    <Tag
      onClick={onClick}
      className={cn(
        surfaceBg[surface],
        !borderless && 'border border-df-line-soft',
        padded && 'p-4',
        interactive && [
          'cursor-pointer text-left w-full',
          'hover:bg-df-s2 active:scale-[0.985]',
        ],
        className,
      )}
      style={{
        borderRadius: radius.lg,
        transition: interactive
          ? `background ${motion.duration.micro} ${motion.easing.standard}, transform ${motion.duration.micro} ${motion.easing.standard}`
          : undefined,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

// ── HeroCard — larger radius for featured/celebration cards ─────────────────

interface HeroCardProps extends Omit<CardProps, 'surface'> {
  gradient?: boolean;
}

export function HeroCard({ gradient, className, style, children, ...rest }: HeroCardProps) {
  return (
    <Card
      surface="s1"
      className={cn(
        gradient && 'bg-gradient-to-br from-df-s1 to-df-s2',
        className,
      )}
      style={{ borderRadius: radius['3xl'], ...style }}
      {...rest}
    >
      {children}
    </Card>
  );
}

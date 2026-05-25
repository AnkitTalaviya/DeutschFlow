import React from 'react';
import { cn } from '../../lib/utils';
import { motion, radius } from '../../lib/theme/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:     'bg-df-coral text-white border-transparent hover:bg-df-coral-dim active:bg-df-coral-dim',
  secondary:   'bg-df-s1 text-df-tx border-df-line hover:bg-df-s2 active:bg-df-s2',
  ghost:       'bg-transparent text-df-tx3 border-transparent hover:text-df-tx hover:bg-df-s1 active:bg-df-s1',
  destructive: 'bg-transparent text-df-rose border-df-rose/40 hover:bg-df-rose/10 active:bg-df-rose/10',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-8  px-3 text-[12px] gap-1.5',
  md: 'h-11 px-5 text-[13px] gap-2',
  lg: 'h-13 px-6 text-[15px] gap-2.5',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  disabled,
  className,
  children,
  style,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-body font-semibold border',
        'select-none outline-none',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variantStyles[variant],
        sizeStyles[size],
        fullWidth && 'w-full',
        className,
      )}
      style={{
        borderRadius: radius.lg,
        fontFamily: '"General Sans", -apple-system, system-ui, sans-serif',
        letterSpacing: '-0.01em',
        transition: `background ${motion.duration.micro} ${motion.easing.standard}, color ${motion.duration.micro} ${motion.easing.standard}, opacity ${motion.duration.micro} ${motion.easing.standard}`,
        boxShadow: variant === 'primary' && !isDisabled
          ? '0 8px 20px -8px rgba(255,107,71,0.5)'
          : undefined,
        ...style,
      }}
      {...rest}
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          {iconLeft && <span className="shrink-0">{iconLeft}</span>}
          {children}
          {iconRight && <span className="shrink-0">{iconRight}</span>}
        </>
      )}
    </button>
  );
}

function Spinner() {
  return (
    <svg
      className="animate-spin"
      width="16" height="16" viewBox="0 0 16 16" fill="none"
      style={{ animationDuration: '700ms' }}
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
      <path d="M14 8a6 6 0 00-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

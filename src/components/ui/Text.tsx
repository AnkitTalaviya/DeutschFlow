import React from 'react';
import { cn } from '../../lib/utils';
import { fonts, scale } from '../../lib/theme/tokens';

type As = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label';

interface BaseProps {
  as?: As;
  italic?: boolean;
  className?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  id?: string;
}

// ── Display (Fraunces serif) ─────────────────────────────────────────────────

interface DisplayProps extends BaseProps {
  size?: 'xl' | 'l' | 'm';
}

export function Display({ size = 'l', italic, as: Tag = 'h2', className, style, children, ...rest }: DisplayProps) {
  const s = scale[`display-${size}` as keyof typeof scale] as typeof scale['display-l'];
  return (
    <Tag
      className={cn('text-df-tx', className)}
      style={{
        fontFamily: fonts.display,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        letterSpacing: s.letterSpacing,
        fontStyle: italic ? 'italic' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Title (General Sans, semibold) ───────────────────────────────────────────

export function Title({ as: Tag = 'h3', italic, className, style, children, ...rest }: BaseProps) {
  const s = scale.title;
  return (
    <Tag
      className={cn('text-df-tx', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        letterSpacing: s.letterSpacing,
        fontStyle: italic ? 'italic' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Body ─────────────────────────────────────────────────────────────────────

export function Body({ as: Tag = 'p', italic, className, style, children, ...rest }: BaseProps) {
  const s = scale.body;
  return (
    <Tag
      className={cn('text-df-tx2', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        fontStyle: italic ? 'italic' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Label (semibold, small) ──────────────────────────────────────────────────

export function Label({ as: Tag = 'span', italic, className, style, children, ...rest }: BaseProps) {
  const s = scale.label;
  return (
    <Tag
      className={cn('text-df-tx', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        letterSpacing: s.letterSpacing,
        fontStyle: italic ? 'italic' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Caption ──────────────────────────────────────────────────────────────────

export function Caption({ as: Tag = 'span', italic, className, style, children, ...rest }: BaseProps) {
  const s = scale.caption;
  return (
    <Tag
      className={cn('text-df-tx3', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        fontStyle: italic ? 'italic' : undefined,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Eyebrow (uppercase tracking) ─────────────────────────────────────────────

export function Eyebrow({ as: Tag = 'span', className, style, children, ...rest }: BaseProps) {
  const s = scale.eyebrow;
  return (
    <Tag
      className={cn('text-df-coral', className)}
      style={{
        fontFamily: fonts.body,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        letterSpacing: s.letterSpacing,
        textTransform: s.textTransform,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

// ── Mono (JetBrains Mono, data/counts/codes) ─────────────────────────────────

export function Mono({ as: Tag = 'span', className, style, children, ...rest }: BaseProps) {
  const s = scale['mono-sm'];
  return (
    <Tag
      className={cn('text-df-tx3', className)}
      style={{
        fontFamily: fonts.mono,
        fontSize: s.fontSize,
        lineHeight: s.lineHeight,
        fontWeight: s.fontWeight,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

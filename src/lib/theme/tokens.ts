/**
 * DeutschFlow design tokens — generated from df_design/deutschflow-tokens.json v1.0.0
 * Single source of truth for all Phase 1+ UI primitives.
 * Import this module; do NOT hardcode hex values in components.
 */

// ── Colors ──────────────────────────────────────────────────────────────────

export const colors = {
  background: {
    base: '#0B0B0F',
    warm: '#0E0D0C',
  },
  surface: {
    s1: '#15151B',
    s2: '#1C1C24',
    s3: '#26262F',
    s4: '#33333E',
  },
  line: {
    default: '#2A2A33',
    soft: '#1F1F27',
  },
  text: {
    primary:    '#F4F4F7',
    mid:        '#C8C8D0',
    secondary:  '#9999A3',
    tertiary:   '#5C5C68',
    quaternary: '#3A3A44',
  },
  brand: {
    coral:     '#FF6B47',
    coralDim:  '#C95237',
    coralGlow: 'rgba(255,107,71,0.15)',
  },
  semantic: {
    success:    '#6BE2B5',
    successDim: '#3FA47C',
    attention:  '#FFB23E',
    ai:         '#7B8CFF',
    error:      '#FF7A8A',
  },
  /** German grammatical gender — apply everywhere a noun appears */
  gender: {
    der: '#7B8CFF',
    die: '#FF7A8A',
    das: '#6BE2B5',
  },
  light: {
    background: '#FBF8F3',
    surface1:   '#FFFFFF',
    surface2:   '#F2EDE4',
    line:       '#E6DFD3',
    text:       '#1A1814',
    textMid:    '#6B665C',
    textSub:    '#9A9488',
  },
} as const;

// ── Typography ───────────────────────────────────────────────────────────────

export const fonts = {
  display: '"Fraunces", "Times New Roman", serif',
  body:    '"General Sans", -apple-system, system-ui, sans-serif',
  mono:    '"JetBrains Mono", "Courier New", monospace',
} as const;

export const scale = {
  'display-xl': { fontSize: '48px', lineHeight: 1.05, fontWeight: 400, letterSpacing: '-0.035em', fontFamily: 'display' },
  'display-l':  { fontSize: '32px', lineHeight: 1.1,  fontWeight: 400, letterSpacing: '-0.03em',  fontFamily: 'display' },
  'display-m':  { fontSize: '26px', lineHeight: 1.15, fontWeight: 400, letterSpacing: '-0.025em', fontFamily: 'display' },
  'title':      { fontSize: '18px', lineHeight: 1.2,  fontWeight: 600, letterSpacing: '-0.01em',  fontFamily: 'body' },
  'body':       { fontSize: '14px', lineHeight: 1.5,  fontWeight: 400, letterSpacing: '0',        fontFamily: 'body' },
  'label':      { fontSize: '13px', lineHeight: 1.4,  fontWeight: 600, letterSpacing: '-0.01em',  fontFamily: 'body' },
  'caption':    { fontSize: '11px', lineHeight: 1.4,  fontWeight: 500, letterSpacing: '0',        fontFamily: 'body' },
  'eyebrow':    { fontSize: '11px', lineHeight: 1.2,  fontWeight: 600, letterSpacing: '0.15em',   fontFamily: 'body', textTransform: 'uppercase' as const },
  'mono-sm':    { fontSize: '11px', lineHeight: 1.3,  fontWeight: 600, letterSpacing: '0',        fontFamily: 'mono' },
} as const;

// ── Spacing ──────────────────────────────────────────────────────────────────

export const spacing = {
  0:  '0px',
  1:  '4px',
  2:  '8px',
  3:  '12px',
  4:  '16px',
  5:  '20px',
  6:  '24px',
  8:  '32px',
  10: '40px',
  screenPadding: '24px',
} as const;

// ── Border radius ────────────────────────────────────────────────────────────

export const radius = {
  sm:    '8px',
  md:    '12px',
  lg:    '14px',
  xl:    '16px',
  '2xl': '18px',
  '3xl': '20px',
  sheet: '28px',
  full:  '9999px',
} as const;

// ── Motion ───────────────────────────────────────────────────────────────────

export const motion = {
  duration: {
    micro:      '200ms',
    transition: '400ms',
    hero:       '1000ms',
  },
  easing: {
    standard: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

/** Shorthand for CSS transition string */
export const transition = (
  prop: string,
  speed: keyof typeof motion.duration = 'micro',
) => `${prop} ${motion.duration[speed]} ${motion.easing.standard}`;

// ── Elevation ────────────────────────────────────────────────────────────────

export const elevation = {
  /** Light mode only; dark mode uses borders instead */
  card:   '0 1px 3px rgba(0,0,0,0.04)',
  button: `0 8px 20px -8px ${colors.brand.coral}`,
  fab:    `0 6px 16px rgba(255,107,71,0.4)`,
} as const;

// ── Locale ───────────────────────────────────────────────────────────────────

export const locale = {
  tabLabels: { home: 'Heute', learn: 'Lernen', talk: 'Sprechen', you: 'Du' } as const,
  supportedVariants: ['de-DE', 'de-AT', 'de-CH'] as const,
  cefrLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const,
} as const;

// ── Product principles (enforced via component APIs) ─────────────────────────

export const principles = {
  noHearts:           true,
  noEnergySystem:     true,
  noPublicLeaderboard:true,
  pauseBeforeCancel:  true,
  aiFaceIsAbstractOrb:true,
} as const;

// ── Convenience re-export ─────────────────────────────────────────────────────

const tokens = { colors, fonts, scale, spacing, radius, motion, transition, elevation, locale, principles };
export default tokens;

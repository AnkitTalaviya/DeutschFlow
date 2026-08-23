/**
 * Named stacking layers.
 *
 * Thirteen different z-index literals had been assigned ad hoc across 27
 * places, and they had drifted into contradictions: the daily-tip floating
 * button sat at 75, above the AI setup sheet at 70, so a modal rendered
 * underneath a floating button. Two toasts occupied the same coordinates. Two
 * different challenge modals shared 100 and could both be open at once.
 *
 * The order below is the product's actual claim about what interrupts what.
 * Use these instead of literals, and the next person can see the whole stack
 * in one place rather than inferring it from grep.
 */
export const layer = {
  /** Sticky app chrome. */
  topBar: 30,
  sidebar: 40,
  /** Floating action buttons — page furniture, below anything that interrupts. */
  fab: 50,
  /** The bottom tab bar. */
  tabBar: 60,
  /** Transient feedback: XP, game results. */
  toast: 70,
  /** In-flow sheets a screen opens: quiz runner, theme picker, AI setup. */
  sheet: 80,
  /** Slide-over panels: notifications, another learner's profile. */
  panel: 90,
  /** Dialogs that demand an answer before the app continues. */
  dialog: 100,
  /** App-level interruptions the user did not open a screen to get. */
  alert: 200,
  /** Connectivity banner — must sit above an alert to stay readable. */
  offline: 210,
  /** "A new version is available." */
  update: 990,
  /** Force-update and splash: nothing renders above these. */
  blocking: 9999,
} as const;

export type Layer = keyof typeof layer;

/**
 * Apply as `style={{ zIndex: layer.sheet }}`, not as a Tailwind class.
 * Tailwind generates utilities by scanning source text, so a computed
 * `z-[${...}]` would never be emitted — the class would silently do nothing.
 */

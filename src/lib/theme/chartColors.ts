import { useEffect, useState } from 'react';

/**
 * Chart colours that follow the theme.
 *
 * Recharts sets `stroke` and `fill` as SVG presentation attributes, and those
 * do not resolve `var(--…)` — so a chart cannot simply name a design token the
 * way the rest of the app does. Hardcoding hex instead is what left the weekly
 * chart drawing in `#0E2547`: a navy that is the deliberate games accent, not a
 * chart colour, and close enough to the dark background (`#0B0B0F`) to be
 * barely visible on it.
 *
 * So the tokens are read from the document at runtime, which keeps one source
 * of truth in `index.css` — including its light-theme overrides, which are
 * already contrast-checked (mint 5.0:1, amber 5.6:1, indigo 6.5:1).
 */

export interface ChartPalette {
  /** Words reviewed — the primary measure. */
  reviewed: string;
  /** Words retained — success. */
  retained: string;
  /** A day the app credited but could not measure, shown as XP. */
  xp: string;
  /** Gridlines and axis labels. */
  axis: string;
}

const FALLBACK: ChartPalette = {
  reviewed: '#7B8CFF',   // df-indigo
  retained: '#6BE2B5',   // df-mint
  xp:       '#FFB23E',   // df-amber
  axis:     'rgba(148,163,184,0.55)',
};

function token(styles: CSSStyleDeclaration, name: string, fallback: string): string {
  const value = styles.getPropertyValue(name).trim();
  return value || fallback;
}

/** Read the palette for whichever theme is applied to the document right now. */
export function readChartPalette(): ChartPalette {
  if (typeof window === 'undefined' || typeof document === 'undefined') return FALLBACK;
  try {
    const styles = getComputedStyle(document.documentElement);
    return {
      reviewed: token(styles, '--color-df-indigo', FALLBACK.reviewed),
      retained: token(styles, '--color-df-mint',   FALLBACK.retained),
      xp:       token(styles, '--color-df-amber',  FALLBACK.xp),
      axis:     token(styles, '--color-df-tx4',    FALLBACK.axis),
    };
  } catch {
    // Some embedding contexts throw on getComputedStyle; a readable chart in
    // the wrong shade beats no chart.
    return FALLBACK;
  }
}

/**
 * The palette, kept in step with whatever theme the document is actually
 * wearing.
 *
 * Reading during render is a render too early. The theme is applied to
 * `<html>` from an effect, so a component that re-reads when the resolved mode
 * changes still runs before that effect and gets the *previous* theme's
 * variables — which is how a light-theme chart ended up drawn in the dark
 * palette, on white.
 *
 * Watching the element instead removes the ordering question: whoever changes
 * the class or the data attribute, and whenever they do it, the read happens
 * afterwards.
 */
export function useChartPalette(): ChartPalette {
  const [palette, setPalette] = useState<ChartPalette>(FALLBACK);

  useEffect(() => {
    const sync = () => setPalette((prev) => {
      const next = readChartPalette();
      // Same values, same object — no re-render, and no new SVG attributes.
      const same = prev.reviewed === next.reviewed
        && prev.retained === next.retained
        && prev.xp === next.xp
        && prev.axis === next.axis;
      return same ? prev : next;
    });

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-mode', 'data-accent', 'style'],
    });
    return () => observer.disconnect();
  }, []);

  return palette;
}

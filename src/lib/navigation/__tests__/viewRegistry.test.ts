/**
 * Invariants the three hand-written navigation maps used to violate silently.
 *
 * Each of these encodes a bug that shipped: a view filed under Lernen on mobile
 * and Heute on desktop, a rail highlight pointing at a screen that did not
 * contain the current one, a back chain that could not terminate.
 */
import { describe, it, expect } from 'vitest';
import en from '../../../locales/en.json';
import de from '../../../locales/de.json';
import {
  SECTION_ORDER,
  SECTION_ROOT,
  VIEWS,
  railAncestor,
  railViews,
  type DFSection,
} from '../viewRegistry';
import { pathForView, resolveViewFromPath, BACK_PARENT } from '../routes';
import type { AppView } from '../../../types';

const ALL = Object.keys(VIEWS) as AppView[];
const ROOTS = new Set<AppView>(Object.values(SECTION_ROOT));

function lookup(bundle: unknown, dottedKey: string): unknown {
  return dottedKey.split('.').reduce<unknown>(
    (node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined),
    bundle,
  );
}

describe('viewRegistry — structure', () => {
  it('gives every view a section in the settled four', () => {
    for (const view of ALL) {
      expect(SECTION_ORDER).toContain(VIEWS[view].section);
    }
  });

  it('walks every parent chain to a section root without cycling', () => {
    for (const view of ALL) {
      const seen = new Set<AppView>();
      let current: AppView | undefined = view;
      while (current && !ROOTS.has(current)) {
        expect(seen.has(current), `cycle in parent chain at ${current}`).toBe(false);
        seen.add(current);
        current = VIEWS[current].parent;
      }
      expect(current, `${view} never reaches a section root`).toBeDefined();
    }
  });

  it('keeps a view in the same section as its parent, unless the parent is a root', () => {
    for (const view of ALL) {
      const parent = VIEWS[view].parent;
      if (!parent || ROOTS.has(parent)) continue;
      expect(VIEWS[parent].section, `${view} and its parent ${parent} disagree`).toBe(
        VIEWS[view].section,
      );
    }
  });

  it('leaves only the Heute root without a parent', () => {
    const orphans = ALL.filter((v) => !VIEWS[v].parent);
    expect(orphans).toEqual(['dashboard']);
  });
});

describe('viewRegistry — the rail', () => {
  it('gives every section at least one rail entry', () => {
    for (const section of SECTION_ORDER) {
      expect(railViews(section).length, `${section} has no rail entries`).toBeGreaterThan(0);
    }
  });

  it('orders rail entries without ties inside a section', () => {
    for (const section of SECTION_ORDER) {
      const orders = railViews(section).map((v) => VIEWS[v].railOrder);
      expect(new Set(orders).size, `duplicate railOrder in ${section}`).toBe(orders.length);
    }
  });

  it('never highlights a rail entry outside the current section', () => {
    // The old ACTIVE_ALIAS map pointed the Dictionary at "Lernpfad", a screen
    // that does not contain it. Highlighting the wrong *section* is worse
    // still: it tells the user they are somewhere they are not.
    for (const view of ALL) {
      const anchor = railAncestor(view);
      if (anchor === null) continue; // section root with no rail entry of its own
      expect(VIEWS[anchor].rail).toBe(true);
      expect(VIEWS[anchor].section, `${view} highlights ${anchor}`).toBe(VIEWS[view].section);
    }
  });

  it('highlights something for every rail destination and its children', () => {
    for (const view of ALL) {
      if (!VIEWS[view].rail && !VIEWS[view].parent) continue;
      const anchor = railAncestor(view);
      // Only the two section indexes that are deliberately absent from the
      // rail may resolve to nothing; everything else must orient the user.
      if (anchor === null) {
        expect(['learn', 'search'], `${view} orients the user nowhere`).toContain(view);
      }
    }
  });
});

describe('viewRegistry — URLs', () => {
  it('keeps every path and altPath globally unique', () => {
    const seen = new Map<string, AppView>();
    for (const view of ALL) {
      for (const path of [VIEWS[view].path, ...(VIEWS[view].altPaths ?? [])]) {
        expect(seen.has(path), `${path} claimed by both ${seen.get(path)} and ${view}`).toBe(false);
        seen.set(path, view);
      }
    }
  });

  it('round-trips every restorable view through its canonical path', () => {
    for (const view of ALL) {
      if (!VIEWS[view].restorable) continue;
      expect(resolveViewFromPath(pathForView(view))).toBe(view);
    }
  });

  it('lands a non-restorable view on a renderable fallback', () => {
    for (const view of ALL) {
      if (VIEWS[view].restorable) continue;
      const landed = resolveViewFromPath(pathForView(view));
      expect(VIEWS[landed].restorable, `${view} falls back to unrenderable ${landed}`).toBe(true);
    }
  });

  it('still resolves renamed URLs', () => {
    // /quiz was pronunciation practice before it moved to /pronunciation.
    expect(resolveViewFromPath('/quiz')).toBe(resolveViewFromPath('/pronunciation'));
  });

  it('derives BACK_PARENT from the registry', () => {
    for (const view of ALL) {
      expect(BACK_PARENT[view]).toBe(VIEWS[view].parent);
    }
  });
});

describe('viewRegistry — copy', () => {
  it('has a label and a subtitle in both locales for every view', () => {
    for (const view of ALL) {
      for (const [name, bundle] of [['en', en], ['de', de]] as const) {
        expect(lookup(bundle, VIEWS[view].navLabelKey), `${name}: ${VIEWS[view].navLabelKey}`).toBeTypeOf('string');
        expect(lookup(bundle, VIEWS[view].subtitleKey), `${name}: ${VIEWS[view].subtitleKey}`).toBeTypeOf('string');
      }
    }
  });

  it('uses the same German nav label in both locales', () => {
    // The label is product vocabulary and part of the lesson; only the
    // subtitle under it follows the reader's language.
    for (const view of ALL) {
      expect(lookup(de, VIEWS[view].navLabelKey)).toBe(lookup(en, VIEWS[view].navLabelKey));
    }
  });

  it('names each section in both locales', () => {
    for (const section of SECTION_ORDER as readonly DFSection[]) {
      expect(lookup(en, `nav.section.${section}`)).toBeTypeOf('string');
      expect(lookup(de, `nav.section.${section}`)).toBeTypeOf('string');
    }
  });
});

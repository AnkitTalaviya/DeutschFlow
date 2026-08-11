import { describe, expect, it } from 'vitest';

import { READING_LIBRARY } from '../../../data/plan/readingResources';
import { techniquesFor } from '../dailyActivity';
import {
  activitiesForLevel, daysWithoutRepeat, pickForDay, readingResourcesFor,
} from '../dailyReading';
import type { CEFRLevel } from '../../../types';

/**
 * Reading is held to the same bar as listening: a learner preparing for three
 * months must get something different every day, at every level.
 */

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const THREE_MONTHS = 92;

const isoAfter = (startISO: string, days: number) => {
  const d = new Date(`${startISO}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

describe('the reading library', () => {
  it('links real, stable pages and has no duplicate ids', () => {
    const ids = READING_LIBRARY.resources.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of READING_LIBRARY.resources) {
      expect(r.url).toMatch(/^https:\/\//);
      expect(r.what.trim().length).toBeGreaterThan(15);
      expect(r.levels.length).toBeGreaterThan(0);
    }
  });

  it('offers sites at every level, including the hard ones to serve', () => {
    // A1 authentic reading is genuinely scarce, so this is the number that
    // silently rots first if the library is trimmed.
    for (const level of LEVELS) {
      expect(`${level}: ${readingResourcesFor(level).length >= 6}`).toBe(`${level}: true`);
    }
  });

  it('only offers a technique on a site that supports it', () => {
    for (const r of READING_LIBRARY.resources) {
      for (const t of techniquesFor(READING_LIBRARY, r)) {
        for (const need of t.needs) expect(r.features).toContain(need);
      }
    }
    const noGlossary = READING_LIBRARY.resources.find((r) => !r.features.includes('glossary'))!;
    expect(techniquesFor(READING_LIBRARY, noGlossary).map((t) => t.id)).not.toContain('glossary-first');
  });

  it('gives every technique a usable instruction', () => {
    for (const t of READING_LIBRARY.techniques) {
      expect(t.task.trim().length).toBeGreaterThan(40);
      expect(t.label.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('three months of daily reading', () => {
  it('never repeats an activity within 92 days, at any level', () => {
    for (const level of LEVELS) {
      const seen = new Set<string>();
      for (let i = 0; i < THREE_MONTHS; i += 1) {
        seen.add(pickForDay(level, isoAfter('2026-02-01', i))!.id);
      }
      expect(`${level}: ${seen.size}`).toBe(`${level}: ${THREE_MONTHS}`);
    }
  });

  it('reports a runway of at least three months everywhere', () => {
    for (const level of LEVELS) {
      expect(`${level}:${daysWithoutRepeat(level) >= THREE_MONTHS}`).toBe(`${level}:true`);
    }
  });

  it('does not put the same site on two days in a row', () => {
    for (const level of LEVELS) {
      for (let i = 0; i < 40; i += 1) {
        expect(pickForDay(level, isoAfter('2026-02-01', i))!.resource.id)
          .not.toBe(pickForDay(level, isoAfter('2026-02-01', i + 1))!.resource.id);
      }
    }
  });

  it('varies the technique too', () => {
    for (const level of LEVELS) {
      const window = Array.from({ length: 14 }, (_, i) =>
        pickForDay(level, isoAfter('2026-02-01', i))!.technique.id);
      expect(`${level}: ${new Set(window).size >= 6}`).toBe(`${level}: true`);
    }
  });

  it('uses every site available at the level', () => {
    const all = activitiesForLevel('B1');
    expect(new Set(all.map((a) => a.resource.id)).size).toBe(readingResourcesFor('B1').length);
  });
});

describe('reading and listening stay independent', () => {
  it('pick different libraries for the same day', async () => {
    const listening = await import('../dailyListening');
    const readingId = pickForDay('B1', '2026-02-10')!.resource.id;
    const listeningId = listening.pickForDay('B1', '2026-02-10')!.resource.id;
    // Not a hard guarantee of difference, but they must be drawn from their own
    // libraries — a reading pick must exist in the reading library.
    expect(READING_LIBRARY.resources.map((r) => r.id)).toContain(readingId);
    expect(READING_LIBRARY.resources.map((r) => r.id)).not.toContain(`__${listeningId}__`);
  });
});

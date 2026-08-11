import { describe, expect, it } from 'vitest';

import { LISTENING_LIBRARY } from '../../../data/plan/listeningResources';
import {
  activitiesForLevel, daysWithoutRepeat, listeningResourcesFor, pickForDay,
  streak, techniquesFor, type DailyListeningState,
} from '../dailyListening';

const LISTENING_RESOURCES = LISTENING_LIBRARY.resources;
import type { CEFRLevel } from '../../../types';

/**
 * The promise this feature makes is that a learner preparing for three months
 * gets something different every day. That is not visible in a screenshot and is
 * easy to regress by trimming the library, so it is asserted directly.
 */

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const THREE_MONTHS = 92;

const state = (days: string[]): DailyListeningState => ({
  done: Object.fromEntries(days.map((d) => [d, 'x'])),
  offset: 0,
});

const isoAfter = (startISO: string, days: number) => {
  const d = new Date(`${startISO}T00:00:00`);
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

describe('the library', () => {
  it('has real, stable https links and no duplicate ids', () => {
    const ids = LISTENING_RESOURCES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of LISTENING_RESOURCES) {
      expect(r.url).toMatch(/^https:\/\//);
      expect(r.what.trim().length).toBeGreaterThan(15);
      expect(r.levels.length).toBeGreaterThan(0);
    }
  });

  it('never links a YouTube /@handle', () => {
    // A handle is exact and 404s if one character is wrong — @24hDeutsch did.
    // A search URL always resolves and puts the channel at the top.
    for (const r of LISTENING_RESOURCES) {
      expect(`${r.id}: ${r.url}`).not.toMatch(/youtube\.com\/@/);
      if (r.url.includes('youtube.com')) {
        expect(`${r.id}: ${r.url}`).toMatch(/results\?search_query=/);
      }
    }
  });

  it('offers several sites at every level', () => {
    for (const level of LEVELS) {
      expect(listeningResourcesFor(level).length).toBeGreaterThanOrEqual(6);
    }
  });

  it('only offers a technique on a site that supports it', () => {
    for (const r of LISTENING_RESOURCES) {
      for (const t of techniquesFor(r)) {
        for (const need of t.needs) expect(r.features).toContain(need);
      }
    }
    // A site with no transcript must never be asked for dictation.
    const noTranscript = LISTENING_RESOURCES.find((r) => !r.features.includes('transcript'))!;
    expect(techniquesFor(noTranscript).map((t) => t.id)).not.toContain('dictation');
  });

  it('gives every technique a usable instruction', () => {
    for (const r of listeningResourcesFor('B1')) {
      for (const t of techniquesFor(r)) {
        expect(t.task.trim().length).toBeGreaterThan(40);
        expect(t.label.trim().length).toBeGreaterThan(0);
      }
    }
  });
});

describe('three months of daily practice', () => {
  it('never repeats an activity within 92 days, at any level', () => {
    for (const level of LEVELS) {
      const seen = new Set<string>();
      for (let i = 0; i < THREE_MONTHS; i += 1) {
        const activity = pickForDay(level, isoAfter('2026-02-01', i))!;
        expect(activity).toBeTruthy();
        seen.add(activity.id);
      }
      expect(`${level}: ${seen.size} distinct`).toBe(`${level}: ${THREE_MONTHS} distinct`);
    }
  });

  it('reports a runway of at least three months for every level', () => {
    for (const level of LEVELS) {
      expect(`${level}:${daysWithoutRepeat(level) >= THREE_MONTHS}`).toBe(`${level}:true`);
    }
  });

  it('does not put the same site on two days in a row', () => {
    for (const level of LEVELS) {
      for (let i = 0; i < 40; i += 1) {
        const a = pickForDay(level, isoAfter('2026-02-01', i))!;
        const b = pickForDay(level, isoAfter('2026-02-01', i + 1))!;
        expect(a.resource.id).not.toBe(b.resource.id);
      }
    }
  });

  it('varies the technique too, not just the site', () => {
    // Built technique-major this used to give a week of shadowing in a row.
    for (const level of LEVELS) {
      for (let start = 0; start < 20; start += 7) {
        const window = Array.from({ length: 14 }, (_, i) =>
          pickForDay(level, isoAfter('2026-02-01', start + i))!.technique.id);
        expect(`${level}@${start}: ${new Set(window).size}`)
          .toBe(`${level}@${start}: ${Math.max(6, new Set(window).size)}`);
      }
    }
  });

  it('uses every site and rotates the technique too', () => {
    const all = activitiesForLevel('B1');
    expect(new Set(all.map((a) => a.resource.id)).size).toBe(listeningResourcesFor('B1').length);
    expect(new Set(all.map((a) => a.technique.id)).size).toBeGreaterThan(5);
  });
});

describe('pickForDay', () => {
  it('is stable within a day', () => {
    expect(pickForDay('A1', '2026-02-10')?.id).toBe(pickForDay('A1', '2026-02-10')?.id);
  });

  it('changes from one day to the next', () => {
    expect(pickForDay('A1', '2026-02-10')?.id).not.toBe(pickForDay('A1', '2026-02-11')?.id);
  });

  it('offset moves to a different activity on the same day', () => {
    expect(pickForDay('B1', '2026-02-10', 0)?.id).not.toBe(pickForDay('B1', '2026-02-10', 1)?.id);
  });

  it('only ever returns a site valid for the level', () => {
    for (let i = 0; i < 30; i += 1) {
      expect(pickForDay('A1', isoAfter('2026-02-01', i))!.resource.levels).toContain('A1');
    }
  });
});

describe('streak', () => {
  it('is zero with nothing done', () => {
    expect(streak(state([]), '2026-02-10')).toBe(0);
  });

  it('counts consecutive days ending today', () => {
    expect(streak(state(['2026-02-08', '2026-02-09', '2026-02-10']), '2026-02-10')).toBe(3);
  });

  it('survives today still being open', () => {
    expect(streak(state(['2026-02-08', '2026-02-09']), '2026-02-10')).toBe(2);
  });

  it('breaks on a missed day', () => {
    expect(streak(state(['2026-02-06', '2026-02-09', '2026-02-10']), '2026-02-10')).toBe(2);
  });

  it('handles a month boundary', () => {
    expect(streak(state(['2026-01-30', '2026-01-31', '2026-02-01']), '2026-02-01')).toBe(3);
  });
});

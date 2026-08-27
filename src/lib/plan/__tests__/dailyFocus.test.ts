import { describe, expect, it } from 'vitest';
import {
  EMPTY_FOCUS,
  SNOOZE_MAX_DAYS,
  SNOOZE_MIN_DAYS,
  addDays,
  daysOfMaterial,
  eligible,
  finish,
  focusKey,
  later,
  pickFocus,
  rememberShown,
  repeatTomorrow,
  undo,
  type FocusCandidate,
  type FocusState,
} from '../dailyFocus';

const grammar = (id: string): FocusCandidate => ({
  key: focusKey('grammar', id), kind: 'grammar', id, title: id, level: 'A1',
});
const deck = (id: string): FocusCandidate => ({
  key: focusKey('deck', id), kind: 'deck', id, title: id, level: 'A1',
});

const POOL: FocusCandidate[] = [
  grammar('g1'), grammar('g2'), grammar('g3'),
  deck('d1'), deck('d2'), deck('d3'),
];

const state = (over: Partial<FocusState> = {}): FocusState => ({ ...EMPTY_FOCUS, ...over });

describe('pickFocus', () => {
  it('gives the same card all day', () => {
    const a = pickFocus(POOL, state(), '2026-08-24');
    const b = pickFocus(POOL, state(), '2026-08-24');
    expect(a).toEqual(b);
  });

  it('alternates grammar and vocabulary on consecutive days', () => {
    const kinds = ['2026-08-24', '2026-08-25', '2026-08-26', '2026-08-27']
      .map((d) => pickFocus(POOL, state(), d)?.kind);
    expect(kinds).toEqual(['grammar', 'deck', 'grammar', 'deck']);
  });

  it('does not repeat within a full cycle of one kind', () => {
    // Every other day is grammar, so three grammar topics span six days.
    const seen = ['2026-08-24', '2026-08-26', '2026-08-28']
      .map((d) => pickFocus(POOL, state(), d)?.id);
    expect(new Set(seen).size).toBe(3);
  });

  it('falls back to the other kind when one pool is spent', () => {
    const spent = state({
      finished: { 'grammar:g1': true, 'grammar:g2': true, 'grammar:g3': true },
    });
    // A day that wants grammar, with no grammar left.
    const pick = pickFocus(POOL, spent, '2026-08-24');
    expect(pick?.kind).toBe('deck');
  });

  it('returns null once nothing is left', () => {
    const done = state({
      finished: Object.fromEntries(POOL.map((c) => [c.key, true as const])),
    });
    expect(pickFocus(POOL, done, '2026-08-24')).toBeNull();
  });

  it('honours what the day already showed, even against the rotation', () => {
    const pinnedToShown = state({ shown: { '2026-08-24': 'deck:d3' } });
    expect(pickFocus(POOL, pinnedToShown, '2026-08-24')?.id).toBe('d3');
  });

  it('prefers a card pinned by yesterday over the rotation', () => {
    const s = state({ pinned: { '2026-08-25': 'grammar:g2' } });
    const pick = pickFocus(POOL, s, '2026-08-25');
    expect(pick?.id).toBe('g2');
    // …and 25 August is otherwise a deck day, so this really overrode it.
    expect(pickFocus(POOL, state(), '2026-08-25')?.kind).toBe('deck');
  });
});

describe('finished', () => {
  it('never offers the item again', () => {
    const iso = '2026-08-24';
    const first = pickFocus(POOL, state(), iso)!;
    const after = finish(state(), first.key, iso);
    const laterDays = ['2026-08-26', '2026-09-14', '2027-01-02'];
    for (const day of laterDays) {
      expect(pickFocus(POOL, after, day)?.key).not.toBe(first.key);
    }
    expect(eligible(POOL, after, iso).map((c) => c.key)).not.toContain(first.key);
  });

  it('settles the day', () => {
    const after = finish(state(), 'grammar:g1', '2026-08-24');
    expect(after.done['2026-08-24']).toBe('grammar:g1');
  });
});

describe('later', () => {
  it('brings the item back on a day inside the snooze window, and not before', () => {
    const iso = '2026-08-24';
    const after = later(state(), 'grammar:g1', iso, () => 0.5);
    const back = after.snoozed['grammar:g1'];

    expect(back > addDays(iso, SNOOZE_MIN_DAYS - 1)).toBe(true);
    expect(back <= addDays(iso, SNOOZE_MAX_DAYS)).toBe(true);

    // Ineligible the day before it returns, eligible on the day itself.
    const dayBefore = addDays(back, -1);
    expect(eligible(POOL, after, dayBefore).map((c) => c.key)).not.toContain('grammar:g1');
    expect(eligible(POOL, after, back).map((c) => c.key)).toContain('grammar:g1');
  });

  it('spreads across the whole window rather than landing on one day', () => {
    const iso = '2026-08-24';
    const days = new Set<string>();
    for (let i = 0; i < 40; i += 1) {
      days.add(later(state(), 'grammar:g1', iso, () => i / 40).snoozed['grammar:g1']);
    }
    expect(days.size).toBe(SNOOZE_MAX_DAYS - SNOOZE_MIN_DAYS + 1);
  });

  it('offers something else today instead of leaving the day empty', () => {
    const iso = '2026-08-24';
    const first = pickFocus(POOL, state(), iso)!;
    const after = later(state({ shown: { [iso]: first.key } }), first.key, iso, () => 0.5);
    const second = pickFocus(POOL, after, iso);
    expect(second).not.toBeNull();
    expect(second!.key).not.toBe(first.key);
  });

  it('keeps offering something else through repeated skips', () => {
    const iso = '2026-08-24';
    let s = state();
    const seen: string[] = [];
    for (let i = 0; i < 4; i += 1) {
      const pick = pickFocus(POOL, s, iso)!;
      seen.push(pick.key);
      s = later(rememberShown(s, iso, pick.key), pick.key, iso, () => 0.5);
    }
    expect(new Set(seen).size).toBe(4);
  });
});

describe('repeatTomorrow', () => {
  it('puts the same card up tomorrow and settles today', () => {
    const iso = '2026-08-24';
    const after = repeatTomorrow(state(), 'deck:d1', iso);
    expect(after.done[iso]).toBe('deck:d1');
    expect(pickFocus(POOL, after, '2026-08-25')?.key).toBe('deck:d1');
  });

  it('does not pin it beyond tomorrow', () => {
    const after = repeatTomorrow(state(), 'deck:d1', '2026-08-24');
    expect(after.pinned['2026-08-26']).toBeUndefined();
  });
});

describe('undo', () => {
  it('restores an item retired by mistake', () => {
    const iso = '2026-08-24';
    const gone = finish(state(), 'grammar:g1', iso);
    const back = undo(gone, 'grammar:g1', iso);
    expect(back.finished['grammar:g1']).toBeUndefined();
    expect(back.done[iso]).toBeUndefined();
    expect(eligible(POOL, back, iso).map((c) => c.key)).toContain('grammar:g1');
  });

  it('cancels a snooze', () => {
    const iso = '2026-08-24';
    const snoozed = later(state(), 'deck:d1', iso, () => 0.5);
    const back = undo(snoozed, 'deck:d1', iso);
    expect(back.snoozed['deck:d1']).toBeUndefined();
    expect(back.skips[iso]).toBe(0);
  });

  it('cancels a tomorrow pin', () => {
    const iso = '2026-08-24';
    const pinned = repeatTomorrow(state(), 'deck:d1', iso);
    const back = undo(pinned, 'deck:d1', iso);
    expect(pickFocus(POOL, back, '2026-08-25')?.key).not.toBe('deck:d1');
  });
});

describe('daysOfMaterial', () => {
  it('counts what is left, ignoring retired and snoozed items', () => {
    const iso = '2026-08-24';
    let s = finish(state(), 'grammar:g1', iso);
    s = later(s, 'deck:d1', iso, () => 0.5);
    expect(daysOfMaterial(POOL, s, iso)).toBe(4);
  });
});

describe('addDays', () => {
  it('crosses a month boundary', () => {
    expect(addDays('2026-08-31', 1)).toBe('2026-09-01');
  });
  it('crosses a year boundary', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
  });
  it('handles a leap day', () => {
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
  });
  it('goes backwards', () => {
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
  });
});

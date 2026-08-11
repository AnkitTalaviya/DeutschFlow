import { describe, expect, it } from 'vitest';

import {
  buildBacklog, buildPlanView, daysBetween, today,
  type ExamPlanState,
} from '../examPlan';

/**
 * The behaviour worth protecting is the redistribution: because the schedule is
 * derived rather than stored, missing a day has to raise tomorrow's load by
 * itself. These tests pin that down, plus the interleave that stops a day being
 * seven grammar topics in a row.
 */

const at = (iso: string) => new Date(`${iso}T12:00:00`);

const plan = (over: Partial<ExamPlanState> = {}): ExamPlanState => ({
  examDate: '2026-03-01',
  level: 'A1',
  createdAt: '2026-02-01',
  done: {},
  ...over,
});

describe('date helpers', () => {
  it('uses the local calendar day, not UTC', () => {
    expect(today(at('2026-02-10'))).toBe('2026-02-10');
  });

  it('counts whole days between dates', () => {
    expect(daysBetween('2026-02-01', '2026-02-10')).toBe(9);
    expect(daysBetween('2026-02-10', '2026-02-01')).toBe(-9);
  });
});

describe('buildBacklog', () => {
  it('produces a substantial backlog for A1', () => {
    expect(buildBacklog('A1').length).toBeGreaterThan(50);
  });

  it('gives every item a unique id', () => {
    const uids = buildBacklog('A1').map((i) => i.uid);
    expect(new Set(uids).size).toBe(uids.length);
  });

  it('covers more than one skill', () => {
    const skills = new Set(buildBacklog('A1').map((i) => i.skill));
    expect(skills.size).toBeGreaterThan(3);
  });

  it('interleaves so the opening run is not all one skill', () => {
    // Plain concatenation would give seven grammar topics; the proportional
    // interleave must mix them.
    const first = buildBacklog('A1').slice(0, 7).map((i) => i.skill);
    expect(new Set(first).size).toBeGreaterThan(1);
  });

  it('includes listening links as real backlog items', () => {
    const links = buildBacklog('A1').filter((i) => i.action.kind === 'link');
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link.skill).toBe('listening');
      if (link.action.kind === 'link') expect(link.action.url).toMatch(/^https:\/\//);
    }
  });

  it('is deterministic', () => {
    expect(buildBacklog('A1').map((i) => i.uid)).toEqual(buildBacklog('A1').map((i) => i.uid));
  });
});

describe('buildPlanView', () => {
  it('counts the exam day itself as usable study time', () => {
    const view = buildPlanView(plan({ examDate: '2026-02-10' }), at('2026-02-10'));
    expect(view.daysLeft).toBe(0);
    expect(view.examPassed).toBe(false);
    expect(view.todaysItems.length).toBeGreaterThan(0);
  });

  it('flags an exam date in the past', () => {
    expect(buildPlanView(plan({ examDate: '2026-02-01' }), at('2026-02-05')).examPassed).toBe(true);
  });

  it('spreads the backlog evenly when nothing is done', () => {
    const view = buildPlanView(plan(), at('2026-02-01'));
    // 29 days to the exam inclusive.
    expect(view.perDay).toBe(Math.ceil(view.total / 29));
    expect(view.todaysItems).toHaveLength(view.perDay);
  });

  it('RAISES the daily load as days are missed', () => {
    const state = plan();
    const start = buildPlanView(state, at('2026-02-01')).perDay;
    // perDay is a whole number of items, so a short gap may not cross a
    // boundary — it must never fall, and over a real gap it must rise.
    expect(buildPlanView(state, at('2026-02-04')).perDay).toBeGreaterThanOrEqual(start);
    expect(buildPlanView(state, at('2026-02-15')).perDay).toBeGreaterThan(start);
  });

  it('grows the load without bound as the exam closes in', () => {
    const state = plan();
    const week = buildPlanView(state, at('2026-02-22')).perDay;
    const lastDay = buildPlanView(state, at('2026-03-01')).perDay;
    expect(lastDay).toBeGreaterThan(week);
    // Nothing done and one day left means the whole backlog lands on it.
    expect(lastDay).toBe(buildPlanView(state, at('2026-03-01')).total);
  });

  it('LOWERS the daily load when you work ahead', () => {
    const backlog = buildBacklog('A1');
    const base = buildPlanView(plan(), at('2026-02-01')).perDay;
    const done: Record<string, string> = {};
    for (const item of backlog.slice(0, 30)) done[item.uid] = '2026-02-01';
    const ahead = buildPlanView(plan({ done }), at('2026-02-02')).perDay;
    expect(ahead).toBeLessThan(base);
  });

  it('does not ask for work already done today', () => {
    const backlog = buildBacklog('A1');
    const day = '2026-02-05';
    const view0 = buildPlanView(plan(), at(day));
    const done: Record<string, string> = {};
    for (const item of backlog.slice(0, 2)) done[item.uid] = day;
    const view1 = buildPlanView(plan({ done }), at(day));
    expect(view1.todaysItems.length).toBe(view0.todaysItems.length - 2);
    expect(view1.doneToday).toBe(2);
  });

  it('reports today complete once the day’s share is finished', () => {
    const backlog = buildBacklog('A1');
    const day = '2026-02-05';
    const perDay = buildPlanView(plan(), at(day)).perDay;
    const done: Record<string, string> = {};
    for (const item of backlog.slice(0, perDay)) done[item.uid] = day;
    const view = buildPlanView(plan({ done }), at(day));
    expect(view.todaysItems).toHaveLength(0);
    expect(view.todayComplete).toBe(true);
  });

  it('reports being behind, and clears it once caught up', () => {
    const backlog = buildBacklog('A1');
    const behind = buildPlanView(plan(), at('2026-02-15'));
    expect(behind.behindBy).toBeGreaterThan(0);
    expect(behind.onTrack).toBe(false);

    const done: Record<string, string> = {};
    for (const item of backlog) done[item.uid] = '2026-02-14';
    const caught = buildPlanView(plan({ done }), at('2026-02-15'));
    expect(caught.behindBy).toBe(0);
    expect(caught.onTrack).toBe(true);
  });

  it('never asks for more than what is left', () => {
    const backlog = buildBacklog('A1');
    const done: Record<string, string> = {};
    for (const item of backlog.slice(0, backlog.length - 2)) done[item.uid] = '2026-02-02';
    const view = buildPlanView(plan({ done }), at('2026-02-03'));
    expect(view.remaining).toHaveLength(2);
    expect(view.perDay).toBeLessThanOrEqual(2);
  });

  it('tracks progress per skill', () => {
    const backlog = buildBacklog('A1');
    const grammar = backlog.filter((i) => i.skill === 'grammar');
    const done: Record<string, string> = {};
    for (const item of grammar.slice(0, 3)) done[item.uid] = '2026-02-02';
    const view = buildPlanView(plan({ done }), at('2026-02-03'));
    const row = view.bySkill.find((s) => s.skill === 'grammar');
    expect(row?.done).toBe(3);
    expect(row?.total).toBe(grammar.length);
  });

  it('handles a single day left without dividing by zero', () => {
    const view = buildPlanView(plan({ examDate: '2026-02-01' }), at('2026-02-01'));
    expect(Number.isFinite(view.perDay)).toBe(true);
    expect(view.perDay).toBe(view.total);
  });
});

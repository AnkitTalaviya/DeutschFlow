/**
 * Seeded rounds. The property that matters is reproducibility: two devices,
 * one seed, the same questions AND the same wrong answers.
 */
import { describe, it, expect } from 'vitest';
import { buildArtikelRound, buildPluralRound, buildWortsucheRound, gridForm } from '../rounds';

describe('buildArtikelRound', () => {
  it('is reproducible from the seed', () => {
    expect(buildArtikelRound(10, 55, 'B1')).toEqual(buildArtikelRound(10, 55, 'B1'));
  });

  it('only ever asks about der, die or das', () => {
    for (const q of buildArtikelRound(40, 3, 'B2')) {
      expect(['der', 'die', 'das']).toContain(q.answer);
    }
  });

  it('does not repeat a noun inside a round', () => {
    const words = buildArtikelRound(30, 8, 'A2').map((q) => q.word);
    expect(new Set(words).size).toBe(words.length);
  });

  it('gets easier vocabulary on easy than on hard', () => {
    // Not a strict subset — the bands overlap — but the two must differ, or
    // difficulty is doing nothing.
    const easy = buildArtikelRound(20, 11, 'A2').map((q) => q.word);
    const hard = buildArtikelRound(20, 11, 'B2').map((q) => q.word);
    expect(easy).not.toEqual(hard);
  });
});

describe('buildPluralRound', () => {
  it('is reproducible from the seed, distractors included', () => {
    expect(buildPluralRound(8, 21, 'B1')).toEqual(buildPluralRound(8, 21, 'B1'));
  });

  it('always offers the correct plural among the options', () => {
    for (const q of buildPluralRound(20, 4, 'B1')) {
      expect(q.options).toContain(q.answer);
      expect(q.options).toHaveLength(4);
    }
  });

  it('never offers the same option twice', () => {
    for (const q of buildPluralRound(20, 6, 'B2')) {
      expect(new Set(q.options).size).toBe(q.options.length);
    }
  });

  it('never asks for a plural identical to the singular', () => {
    for (const q of buildPluralRound(30, 9, 'B1')) {
      expect(q.answer.toLowerCase()).not.toBe(q.singular.toLowerCase());
    }
  });
});

describe('buildWortsucheRound', () => {
  it('is reproducible from the seed', () => {
    expect(buildWortsucheRound(6, 77, 'A2')).toEqual(buildWortsucheRound(6, 77, 'A2'));
  });

  it('fills every cell', () => {
    const { grid, size } = buildWortsucheRound(6, 12, 'A2');
    expect(grid).toHaveLength(size);
    for (const row of grid) {
      expect(row).toHaveLength(size);
      for (const cell of row) expect(cell).toMatch(/^[A-Z]$/);
    }
  });

  it('actually places every word it claims to have placed', () => {
    const { grid, placements } = buildWortsucheRound(7, 31, 'B1');
    expect(placements.length).toBeGreaterThan(0);
    for (const p of placements) {
      const read = [...p.word].map((_, i) => grid[p.row + p.dRow * i][p.col + p.dCol * i]).join('');
      expect(read).toBe(p.word);
    }
  });

  it('spells out characters a letter grid cannot hold', () => {
    // There is no single cell a learner would scan for "ß" or "ü".
    expect(gridForm('Tür')).toBe('TUER');
    expect(gridForm('Straße')).toBe('STRASSE');
    expect(gridForm('Fuß-Ball')).toBe('FUSSBALL');
  });
});

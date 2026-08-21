import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

import en from '../../../locales/en.json';
import de from '../../../locales/de.json';

/**
 * A missing translation key is not a silent failure — i18next falls back to
 * printing the key itself, so the user sees a button labelled "training.check".
 * That is worse than the untranslated word would have been, and it is invisible
 * in a typecheck because the key is just a string.
 *
 * This is exactly how training.check shipped: two task pages rendered the raw
 * key as their button label.
 *
 * The suite checks both directions:
 *   · every key the code asks for exists in BOTH locales
 *   · the two locales have identical shapes, so adding a string to one and
 *     forgetting the other fails here rather than in front of a learner
 */

type Json = string | string[] | { [k: string]: Json };

const SRC = join(process.cwd(), 'src');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.tsx?$/.test(entry)) out.push(full);
  }
  return out;
}

/**
 * Only real i18n calls. A bare /t\(/ also matches the tail of
 * searchParams.get('hairColor') and setActiveSocialList('followers'), which is
 * how an earlier version of this check produced 80 false positives.
 */
const T_CALL = /(?<![A-Za-z0-9_$.])t\(\s*'([a-zA-Z0-9_.]+)'/g;

/** Arrays are legitimate: t(key, { returnObjects: true }) — streak.dow is one. */
function lookup(root: Json, key: string): Json | undefined {
  let cur: Json = root;
  for (const part of key.split('.')) {
    if (typeof cur !== 'object' || Array.isArray(cur) || !(part in cur)) return undefined;
    cur = cur[part];
  }
  return cur;
}

/**
 * i18next stores a counted key under its plural forms — `x_one`, `x_other` —
 * and the bare `x` never exists. Asking for the bare key with a count option is
 * still correct, so a guard that only looked for the bare key reported a false
 * miss on the first plural the app ever used.
 *
 * (Written without a literal call example on purpose: the scanner below reads
 * every file including this one, and would have matched the example itself.)
 */
const PLURAL_SUFFIXES = ['_other', '_one', '_zero', '_two', '_few', '_many'];

function resolves(root: Json, key: string): boolean {
  const direct = lookup(root, key);
  if (typeof direct === 'string' || Array.isArray(direct)) return true;
  // `_other` is the form every language must define, so its presence is what
  // proves the key was authored as a plural rather than simply forgotten.
  return PLURAL_SUFFIXES.some((suffix) => typeof lookup(root, key + suffix) === 'string')
    && typeof lookup(root, `${key}_other`) === 'string';
}

function paths(node: Json, prefix = ''): Set<string> {
  const out = new Set<string>();
  if (typeof node !== 'object' || Array.isArray(node)) return out.add(prefix), out;
  for (const [k, v] of Object.entries(node)) {
    const q = prefix ? `${prefix}.${k}` : k;
    if (typeof v === 'object' && !Array.isArray(v)) for (const p of paths(v, q)) out.add(p);
    else out.add(q);
  }
  return out;
}

const files = walk(SRC).filter((f) => readFileSync(f, 'utf-8').includes('useTranslation'));

describe('translation keys', () => {
  it('finds files that use i18n at all', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it('resolves every key the code asks for, in both locales', () => {
    const missing: string[] = [];
    for (const file of files) {
      const src = readFileSync(file, 'utf-8');
      for (const [, key] of src.matchAll(T_CALL)) {
        for (const [lang, dict] of [['en', en], ['de', de]] as const) {
          if (!resolves(dict as Json, key)) {
            missing.push(`${lang}: ${key} — ${file.replace(SRC, 'src')}`);
          }
        }
      }
    }
    expect([...new Set(missing)]).toEqual([]);
  });

  it('keeps the two locales the same shape', () => {
    const a = paths(en as Json);
    const b = paths(de as Json);
    expect({
      enOnly: [...a].filter((k) => !b.has(k)).sort(),
      deOnly: [...b].filter((k) => !a.has(k)).sort(),
    }).toEqual({ enOnly: [], deOnly: [] });
  });

  it('leaves no empty strings, which render as blank UI', () => {
    const blank: string[] = [];
    for (const [lang, dict] of [['en', en], ['de', de]] as const) {
      for (const key of paths(dict as Json)) {
        let cur: Json = dict as Json;
        for (const part of key.split('.')) cur = (cur as { [k: string]: Json })[part];
        if (typeof cur === 'string' && cur.trim() === '') blank.push(`${lang}: ${key}`);
      }
    }
    expect(blank).toEqual([]);
  });
});

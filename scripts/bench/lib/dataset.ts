/**
 * Dataset loading and validation.
 *
 * The dataset is ground truth, so it gets validated harder than the models do. A
 * duplicate id silently overwrites a cache entry; an unknown scorer silently falls
 * through to the lenient one; an expected answer repeated in acceptableAlternatives
 * hides the fact that nobody thought about the alternatives. All of those turn into
 * quiet accuracy changes that look like model behaviour, so they throw here instead.
 */

import fs from 'node:fs';
import path from 'node:path';

import { DATASET_DIR } from './cache.ts';
import type { BenchDataset, BenchItem, BenchSplit } from './types.ts';

const SCORERS = new Set(['normalized', 'exact', 'contains', 'json-field']);
const SPLITS = new Set<BenchSplit>(['train', 'validation', 'test']);

export function datasetPath(name: string): string {
  const direct = path.join(DATASET_DIR, name);
  if (fs.existsSync(direct)) return direct;

  const versioned = fs.existsSync(DATASET_DIR)
    ? fs.readdirSync(DATASET_DIR).filter((f) => f.startsWith(`${name}.`) && f.endsWith('.json')).sort()
    : [];

  if (versioned.length === 0) {
    throw new Error(`No dataset matching "${name}" in ${DATASET_DIR}`);
  }

  // Highest version wins when a name matches several files.
  return path.join(DATASET_DIR, versioned[versioned.length - 1]);
}

export function loadDataset(name: string): BenchDataset {
  const file = datasetPath(name);
  const parsed = JSON.parse(fs.readFileSync(file, 'utf8')) as BenchDataset;

  if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
    throw new Error(`${file}: dataset has no items`);
  }

  const seen = new Set<string>();
  const problems: string[] = [];

  for (const item of parsed.items) {
    if (!item.id) problems.push('an item is missing an id');
    else if (seen.has(item.id)) problems.push(`duplicate item id "${item.id}"`);
    seen.add(item.id);

    if (!item.prompt?.trim())   problems.push(`${item.id}: empty prompt`);
    if (!item.expected?.trim()) problems.push(`${item.id}: empty expected answer`);
    if (!item.category?.trim()) problems.push(`${item.id}: missing category`);
    if (!SPLITS.has(item.split)) problems.push(`${item.id}: unknown split "${item.split}"`);
    if (!SCORERS.has(item.scorer)) problems.push(`${item.id}: unknown scorer "${item.scorer}"`);

    if (item.scorer === 'json-field' && !item.jsonField) {
      problems.push(`${item.id}: scorer 'json-field' needs a jsonField`);
    }

    const alts = item.acceptableAlternatives ?? [];
    if (alts.includes(item.expected)) {
      problems.push(`${item.id}: expected answer repeated in acceptableAlternatives`);
    }
    if (new Set(alts).size !== alts.length) {
      problems.push(`${item.id}: duplicate acceptableAlternatives`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`${file} is invalid:\n  - ${problems.join('\n  - ')}`);
  }

  return parsed;
}

export function selectItems(dataset: BenchDataset, split: BenchSplit | 'all', limit?: number): BenchItem[] {
  const items = split === 'all' ? dataset.items : dataset.items.filter((i) => i.split === split);
  return typeof limit === 'number' ? items.slice(0, limit) : items;
}

export function categoriesOf(items: BenchItem[]): string[] {
  return [...new Set(items.map((i) => i.category))].sort();
}

/** Synthetic items may pad coverage but may never be the sole ground truth for a change. */
export function syntheticCount(items: BenchItem[]): number {
  return items.filter((i) => i.synthetic === true).length;
}

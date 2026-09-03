/**
 * Builds the error-correction suite — the one that measures the metric that matters.
 *
 *   npm run bench:build
 *
 * The project's own success criteria say "valid German is not incorrectly marked as
 * wrong — measured, not asserted." Nothing measured it. This does.
 *
 * The design is MATCHED PAIRS. Every sentence appears twice: once exactly as the app
 * ships it to learners, and once with a single deterministic error injected. The two
 * items are given the same split, so within one run you can read both numbers off the
 * same sentences:
 *
 *   correction-valid        → 1 - accuracy is the FALSE-POSITIVE RATE. A tutor that
 *                             "corrects" correct German teaches the learner an error
 *                             and destroys their trust. This is the headline number.
 *   correction-error-gender → detection rate on a blatant, unambiguous error. It is
 *                             the control: a model that flags everything scores 100%
 *                             here and 0% above, and the pair exposes it immediately.
 *
 * The valid half needs no authoring and carries no risk: the sentences are the curated
 * examples already shipped to learners, so they are correct by construction.
 *
 * The corrupted half only uses substitutions that CANNOT be read as correct German:
 *
 *   "Der <masculine>" → "Die <masculine>"      die never agrees with a masculine singular
 *   "Das <neuter>"    → "Der <neuter>"         der never agrees with a neuter singular
 *
 * Both are gated on the noun having a plural form DIFFERENT from its singular. Without
 * that gate "Die Lehrer" is a perfectly good plural and "Der Messer" a perfectly good
 * genitive plural, and the "error" item would be correct German — the exact dataset bug
 * this suite exists to catch in others.
 *
 * The answer is requested as JSON matching the shape conversations.ts already parses,
 * so this doubles as a structured-output reliability test: a response that is not valid
 * JSON scores wrong and is reported as such.
 */

import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { DATASET_DIR, ROOT } from './lib/cache.ts';
import { hasAmbiguousGender } from './lib/german.ts';
import { shortHash, splitFor, stableOrder } from './lib/sampling.ts';
import type { BenchDataset, BenchItem } from './lib/types.ts';

const DB_FILE = path.join(ROOT, 'content', 'db', 'deutschflow.db');
const OUT     = path.join(DATASET_DIR, 'correction.v1.json');

/**
 * Matched pairs. Each contributes one valid item and one corrupted item.
 *
 * Sized so the held-out split alone clears the 50-per-category threshold: the split is
 * ~60% of the suite, so 60 pairs left only 39 per category in `test` and no acceptance
 * decision could have been made from it.
 */
const TARGET_PAIRS = 90;

const SYSTEM_INSTRUCTION =
  'You are a German grammar expert. Reply with valid JSON only, never wrapped in markdown fences.';

interface SentenceRow { german: string; noun: string; gender: string; level: string | null }

function loadSentences(): SentenceRow[] {
  if (!fs.existsSync(DB_FILE)) {
    throw new Error(`Content database missing at ${DB_FILE}. Run: npm run content:build`);
  }

  const db = new DatabaseSync(DB_FILE, { readOnly: true });

  const rows = db.prepare(`
    SELECT DISTINCT e.german AS german, c.german AS noun, c.gender AS gender, c.level AS level
    FROM card_example e
    JOIN card c ON c.id = e.card_id
    WHERE c.part_of_speech = 'noun'
      AND c.plural IS NOT NULL AND c.plural <> '' AND c.plural <> c.german
      AND (
            (c.gender = 'der' AND e.german LIKE 'Der ' || c.german || ' %')
         OR (c.gender = 'das' AND e.german LIKE 'Das ' || c.german || ' %')
      )
      AND LENGTH(e.german) BETWEEN 25 AND 95
  `).all() as unknown as SentenceRow[];

  db.close();

  // One sentence may be an example on several cards; keep the first reading of each.
  const seen = new Set<string>();
  return rows.filter((r) => {
    // "Das Gehalt" → "Der Gehalt" is not an error: der Gehalt (content) is a real word.
    // The strict compound-aware check is used here because this suite asserts that the
    // injected form has NO valid reading at all.
    if (hasAmbiguousGender(r.noun)) return false;
    if (seen.has(r.german)) return false;
    seen.add(r.german);
    return true;
  });
}

/** Only ever called on rows the SQL already proved safe to corrupt. */
function corrupt(row: SentenceRow): string {
  return row.gender === 'der'
    ? row.german.replace(/^Der /, 'Die ')
    : row.german.replace(/^Das /, 'Der ');
}

function buildPrompt(sentence: string): string {
  return [
    'Is this German sentence grammatically correct?',
    '',
    `Satz: "${sentence}"`,
    '',
    'Reply with JSON only, no markdown fences:',
    '{"hasError": true or false, "corrected": "the corrected sentence"}',
    '',
    'Set hasError to true only if there is a real grammatical error.',
    'If the sentence is already correct, set hasError to false and repeat it unchanged in "corrected".',
  ].join('\n');
}

const pairs = stableOrder(loadSentences(), (r) => r.german, 'correction').slice(0, TARGET_PAIRS);

if (pairs.length < TARGET_PAIRS) {
  console.log(`  ⚠  only ${pairs.length} pairs available, wanted ${TARGET_PAIRS}`);
}

const items: BenchItem[] = [];

for (const row of pairs) {
  const pairKey = shortHash(row.german);
  // Both halves share a split so the pair can be read against each other in one run.
  const split = splitFor(pairKey);
  const level = row.level ?? 'B1';

  items.push({
    id: `corr-ok-${pairKey}`,
    category: 'correction-valid',
    split,
    level,
    prompt: buildPrompt(row.german),
    expected: 'false',
    scorer: 'json-field',
    jsonField: 'hasError',
    source: 'content-db',
    note: 'Shipped to learners as a correct example. Flagging it is a false positive — the headline failure.',
  });

  items.push({
    id: `corr-err-${pairKey}`,
    category: 'correction-error-gender',
    split,
    level,
    prompt: buildPrompt(corrupt(row)),
    expected: 'true',
    scorer: 'json-field',
    jsonField: 'hasError',
    source: 'content-db',
    note: `Article/gender disagreement injected into the sentence paired with corr-ok-${pairKey}.`,
  });
}

const dataset: BenchDataset = {
  name: 'correction',
  version: 1,
  description:
    'Error-correction suite built as matched pairs: every sentence appears once as the app ' +
    'ships it and once with a single provably-wrong article/gender disagreement injected. ' +
    '1 - accuracy on correction-valid is the false-positive rate, which is the metric that ' +
    'decides whether the tutor can be trusted. Answers are requested as JSON in the shape ' +
    'conversations.ts already parses, so this also measures structured-output reliability. ' +
    'Regenerate with: npm run bench:build',
  systemInstruction: SYSTEM_INSTRUCTION,
  items,
};

fs.mkdirSync(DATASET_DIR, { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(dataset, null, 2)}\n`, 'utf8');

const count = (category: string, split?: string) =>
  items.filter((i) => i.category === category && (!split || i.split === split)).length;

console.log(`\nbench:build  →  ${OUT.replace(ROOT, '.')}`);
console.log(`  ${pairs.length} matched pairs → ${items.length} items\n`);
console.log(`  ${'category'.padEnd(26)} ${'n'.padStart(4)}  ${'test'.padStart(5)} ${'train'.padStart(6)} ${'valid'.padStart(6)}`);
for (const category of ['correction-valid', 'correction-error-gender']) {
  console.log(
    `  ${category.padEnd(26)} ${String(count(category)).padStart(4)}  ` +
    `${String(count(category, 'test')).padStart(5)} ${String(count(category, 'train')).padStart(6)} ` +
    `${String(count(category, 'validation')).padStart(6)}`,
  );
}
console.log(`\n  Both halves of a pair share a split, so false-positive and detection`);
console.log(`  rates are read off the same sentences.\n`);

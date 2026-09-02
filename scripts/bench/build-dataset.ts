/**
 * Builds the objective grammar dataset from the app's own curated vocabulary.
 *
 *   npm run bench:build
 *
 * Hand-typing 200 German nouns and their genders would put a typo in the instrument
 * that every later measurement inherits. The repo already ships 4,281 curated nouns
 * with gender and plural to real learners, so this derives the bulk of the dataset
 * from that instead — human-authored teaching content, not model output, so nothing
 * here is `synthetic`. It does inherit that data's errors, which is exactly what
 * `bench:report --misses` is for.
 *
 * Everything is deterministic. Sampling is ordered by a hash of the word rather than
 * by chance, so re-running produces a byte-identical dataset and a cached response
 * stays valid.
 *
 * Two rules the generator will not break:
 *
 *   1. SPLITS ARE NEVER REASSIGNED. An item that has been in `test` stays in `test`,
 *      because reshuffling leaks held-out data into whatever was tuned against it.
 *      Hand-authored splits are carried over verbatim; generated items take a split
 *      from a hash of their own id, which is stable across regenerations.
 *   2. GENDER IS BALANCED. The source is 46% feminine. Sampled straight, a model that
 *      always answered "die" would score 46% and look like it knew something.
 */

import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

import { DATASET_DIR, ROOT } from './lib/cache.ts';
import { loadDataset } from './lib/dataset.ts';
import type { BenchDataset, BenchItem, BenchSplit } from './lib/types.ts';

const DB_FILE = path.join(ROOT, 'content', 'db', 'deutschflow.db');
const OUT     = path.join(DATASET_DIR, 'grammar.v2.json');

/**
 * How many items to derive per category. Thresholds need >= 50 in a category, and
 * >= 150 in the split actually being measured — plural is oversized because the
 * held-out split is ~60% of the suite and 50 here left the test split at 149.
 */
const TARGET = { gender: 60, akkusativ: 50, dativ: 50, plural: 58 } as const;

/**
 * Nouns whose gender genuinely depends on which word you mean. Every one of these was
 * confirmed present in the content database before being listed — this is not a
 * speculative blocklist.
 *
 *   der Leiter (leader) / die Leiter (ladder)      der Teil (portion) / das Teil (part)
 *   das Möbel (item) / die Möbel (furniture)       der See (lake) / die See (sea)
 *   das Schild (sign) / der Schild (shield)        das Tor (gate) / der Tor (fool)
 *   die Steuer (tax) / das Steuer (wheel)          das Gehalt (salary) / der Gehalt (content)
 *   der Moment (instant) / das Moment (factor)     der Kunde (customer) / die Kunde (tidings)
 *   der Laster (truck) / das Laster (vice)         die Weise (manner) / der Weise (wise man)
 *   der Flur (hallway) / die Flur (open field)     der Junge (boy) / das Junge (animal young)
 *   der/das Joghurt, Liter, Meter                  der Bauer (farmer) / das Bauer (birdcage)
 *
 * Asking for "the" article of any of these would score a correct answer as wrong,
 * which is a dataset bug and outranks any model result.
 */
const AMBIGUOUS_GENDER = new Set([
  'Leiter', 'Teil', 'Möbel', 'See', 'Schild', 'Tor', 'Steuer', 'Gehalt', 'Moment',
  'Kunde', 'Laster', 'Weise', 'Flur', 'Junge', 'Joghurt', 'Liter', 'Meter', 'Bauer',
  'Messer',
]);

// ── Deterministic helpers ─────────────────────────────────────────────────────

function hashInt(value: string): number {
  return parseInt(createHash('sha256').update(value).digest('hex').slice(0, 8), 16);
}

/** 60% test / 20% train / 20% validation, from the id alone so it never moves. */
function splitFor(id: string): BenchSplit {
  const bucket = hashInt(`split:${id}`) % 10;
  if (bucket < 6) return 'test';
  if (bucket < 8) return 'train';
  return 'validation';
}

// ── Source rows ───────────────────────────────────────────────────────────────

interface NounRow { german: string; gender: string; plural: string | null; level: string | null }

function loadNouns(): NounRow[] {
  if (!fs.existsSync(DB_FILE)) {
    throw new Error(`Content database missing at ${DB_FILE}. Run: npm run content:build`);
  }

  const db = new DatabaseSync(DB_FILE, { readOnly: true });

  const rows = db.prepare(`
    SELECT german, gender, plural, level
    FROM card
    WHERE part_of_speech = 'noun'
      AND gender IN ('der','die','das')
    GROUP BY german
    HAVING COUNT(DISTINCT gender) = 1
  `).all() as unknown as NounRow[];

  db.close();

  // Single capitalised word: no spaces, no hyphens, no digits. That drops the
  // multi-word phrases and meta-entries ("W-Fragen") that make poor test items.
  return rows.filter((r) =>
    /^[A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ]{2,}$/.test(r.german)
    && !AMBIGUOUS_GENDER.has(r.german)
    && !isPluralHeadword(r),
  );
}

/**
 * Plural-only headwords, caught by rule rather than by name.
 *
 * German has no feminine noun whose plural equals its singular, so "gender is die and
 * plural equals the headword" reliably means the headword IS a plural: Eltern, Ferien,
 * Geschwister, Daten, Nebenkosten, Hausaufgaben. Asking for the accusative *singular*
 * of one of those is an incoherent question, and the first baseline run found exactly
 * that — a model sensibly answered "die Hausaufgabe" and was marked wrong.
 *
 * It also drops a few invariant loanwords (die Ananas, die Cola, die Jeans) that would
 * have been fine. Out of a pool of ~2,600 that is a cheap price for not asking
 * nonsense.
 */
function isPluralHeadword(row: NounRow): boolean {
  return row.gender === 'die' && row.plural !== null && row.plural.trim() === row.german;
}

/**
 * Whether it is coherent to ask for this noun's *singular* declension.
 *
 * The rule above catches plural headwords that record their own form as the plural,
 * but not ones that record no plural at all — "die Hausaufgaben" (homework) has a null
 * plural and slipped through, so the first run asked for its accusative singular and
 * marked the sensible answer "die Hausaufgabe" wrong.
 *
 * A plural headword is always feminine, because the German plural article is always
 * die. So for declension only, a feminine noun has to come with a recorded plural
 * before we will treat it as a singular. Masculine and neuter headwords cannot be
 * plurals and need no such check. This costs a few genuine singulars whose plural data
 * is simply missing (die Polizei), which is the right trade against asking nonsense.
 */
function canDeclineInSingular(row: NounRow): boolean {
  return row.gender !== 'die' || (row.plural !== null && row.plural.trim() !== '');
}

/** Plurals arrive mostly bare but sometimes carry an article; a few are unusable. */
function cleanPlural(raw: string | null): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/^(der|die|das)\s+/i, '').trim();
  if (!cleaned) return null;
  if (/[,/()]|kein|nur\s/i.test(cleaned)) return null;
  if (!/^[A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ-]*$/.test(cleaned)) return null;
  return cleaned;
}

/**
 * Equal counts per gender, each bucket ordered by hash so the pick is reproducible.
 *
 * The remainder is handed out one per gender rather than dropped: three into 50 does
 * not divide, and silently returning 48 would leave a category two items under the
 * 50 an acceptance decision needs.
 */
function balancedPick(pool: NounRow[], total: number, salt: string, used: Set<string>): NounRow[] {
  const genders   = ['der', 'die', 'das'];
  const perGender = Math.floor(total / genders.length);
  const remainder = total % genders.length;
  const picked: NounRow[] = [];

  genders.forEach((gender, index) => {
    const bucket = pool
      .filter((r) => r.gender === gender && !used.has(r.german))
      .sort((a, b) => hashInt(`${salt}:${a.german}`) - hashInt(`${salt}:${b.german}`))
      .slice(0, perGender + (index < remainder ? 1 : 0));

    for (const row of bucket) used.add(row.german);
    picked.push(...bucket);
  });

  return picked;
}

// ── Item builders ─────────────────────────────────────────────────────────────

const ACCUSATIVE = { der: 'den', die: 'die', das: 'das' } as const;
const DATIVE     = { der: 'dem', die: 'der', das: 'dem' } as const;

function genderItem(row: NounRow): BenchItem {
  const id = `gen-${row.german.toLowerCase()}`;
  return {
    id,
    category: 'gender',
    split: splitFor(id),
    level: row.level ?? 'A2',
    prompt: `Which definite article does the German noun "${row.german}" take? Answer with one word: der, die or das.`,
    expected: row.gender,
    scorer: 'normalized',
    source: 'content-db',
  };
}

/**
 * The nominative article is given, so this isolates the case transformation from
 * knowing the gender — that is what the `gender` category measures separately.
 *
 * The full declined phrase is accepted alongside the bare article. The first baseline
 * run scored deepseek-v4-flash at 6.9% here, and every single "failure" was the right
 * article with the noun still attached ("den Schnaps" for "den"). That is correct
 * German answering a question about German, so marking it wrong was a dataset bug,
 * and a dataset bug outranks any model result. Note that this category now measures
 * declension ONLY — how well a model obeys "answer with one word" is a different
 * skill and needs its own category rather than a silent penalty inside this one.
 */
function declensionItem(row: NounRow, kase: 'akkusativ' | 'dativ'): BenchItem {
  const table = kase === 'akkusativ' ? ACCUSATIVE : DATIVE;
  const id = `${kase.slice(0, 3)}-${row.german.toLowerCase()}`;
  const caseName = kase === 'akkusativ' ? 'accusative' : 'dative';
  const article = table[row.gender as keyof typeof table];

  return {
    id,
    category: `declension-${kase}`,
    split: splitFor(id),
    level: row.level ?? 'A2',
    prompt:
      `Put the German noun "${row.gender} ${row.german}" into the ${caseName} singular. ` +
      `Answer with the definite article only, one word.`,
    expected: article,
    acceptableAlternatives: [`${article} ${row.german}`],
    scorer: 'normalized',
    source: 'content-db',
    note: 'The full declined phrase is correct German and is accepted; only the article is being measured.',
  };
}

function pluralItem(row: NounRow, plural: string): BenchItem {
  const id = `plu-${row.german.toLowerCase()}`;
  return {
    id,
    category: 'plural',
    split: splitFor(id),
    level: row.level ?? 'A2',
    prompt: `What is the plural of the German noun "${row.gender} ${row.german}"? Answer with the plural noun only, without an article.`,
    expected: plural,
    scorer: 'normalized',
    source: 'content-db',
  };
}

// ── Build ─────────────────────────────────────────────────────────────────────

const nouns = loadNouns();
const v1 = loadDataset('grammar.v1.json');

// Words already covered by a reviewed hand-authored item — never test one twice.
const handAuthoredWords = new Set(
  v1.items.flatMap((i) => {
    const match = /"([^"]+)"/.exec(i.prompt);
    return match ? [match[1]] : [];
  }),
);

const used = new Set<string>(handAuthoredWords);

const declinable = nouns.filter(canDeclineInSingular);

const genderRows = balancedPick(nouns, TARGET.gender, 'gender', used);
const akkRows    = balancedPick(declinable, TARGET.akkusativ, 'akk', used);
const datRows    = balancedPick(declinable, TARGET.dativ, 'dat', used);

const pluralPool = nouns
  .filter((r) => !used.has(r.german) && cleanPlural(r.plural) !== null)
  .sort((a, b) => hashInt(`plural:${a.german}`) - hashInt(`plural:${b.german}`))
  .slice(0, TARGET.plural);
for (const row of pluralPool) used.add(row.german);

const generated: BenchItem[] = [
  ...genderRows.map(genderItem),
  ...akkRows.map((r) => declensionItem(r, 'akkusativ')),
  ...datRows.map((r) => declensionItem(r, 'dativ')),
  ...pluralPool.map((r) => pluralItem(r, cleanPlural(r.plural) as string)),
];

// Hand-authored items keep their own splits, verbatim. See rule 1 at the top.
const items = [...v1.items.map((i) => ({ ...i, source: i.source ?? 'authored' as const })), ...generated];

const dataset: BenchDataset = {
  name: 'grammar',
  version: 2,
  description:
    'Objective German grammar suite. The bulk is derived deterministically from the ' +
    'curated vocabulary the app ships to learners (content/db/deutschflow.db), which is ' +
    'human-authored teaching content rather than model output — nothing here is synthetic. ' +
    'Genuinely dual-gender nouns are excluded by name. The 22 hand-authored items from v1 ' +
    'are carried over with their original splits unchanged. Regenerate with: npm run bench:build',
  systemInstruction: v1.systemInstruction,
  items,
};

fs.mkdirSync(DATASET_DIR, { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(dataset, null, 2)}\n`, 'utf8');

// ── Report ────────────────────────────────────────────────────────────────────

const byCategory = new Map<string, BenchItem[]>();
for (const item of items) {
  const list = byCategory.get(item.category) ?? [];
  list.push(item);
  byCategory.set(item.category, list);
}

console.log(`\nbench:build  →  ${OUT.replace(ROOT, '.')}`);
console.log(`  source pool  ${nouns.length} eligible nouns (${AMBIGUOUS_GENDER.size} dual-gender names excluded)\n`);
console.log(`  ${'category'.padEnd(24)} ${'n'.padStart(4)}  ${'test'.padStart(5)} ${'train'.padStart(6)} ${'valid'.padStart(6)}   threshold`);

for (const [category, list] of [...byCategory].sort()) {
  const count = (s: BenchSplit) => list.filter((i) => i.split === s).length;
  const ok = list.length >= 50 ? 'ok (n>=50)' : 'BELOW 50 — cannot accept a change';
  console.log(
    `  ${category.padEnd(24)} ${String(list.length).padStart(4)}  ` +
    `${String(count('test')).padStart(5)} ${String(count('train')).padStart(6)} ${String(count('validation')).padStart(6)}   ${ok}`,
  );
}

const genderItems = byCategory.get('gender') ?? [];
const genderMix = ['der', 'die', 'das']
  .map((g) => `${g} ${genderItems.filter((i) => i.expected === g).length}`)
  .join(' · ');

console.log(`\n  total        ${items.length} items  (suite threshold is 150)`);
console.log(`  gender mix   ${genderMix}  — balanced, so "always die" scores ~33%, not 46%`);
console.log(`\n  Validate it:  npm run test:run\n`);

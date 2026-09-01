/**
 * Build the shared game word pool.
 *
 * Friend games compare two players' scores, which is only meaningful if both
 * answered the same questions. The pool therefore has to be identical for
 * everyone — the same list, in the same order, in both players' bundles — so a
 * seed can pick the same words on both devices.
 *
 * That rules out building it from a player's own deck, and it rules out
 * fetching it at runtime. It is generated here from the content database, at
 * build time, into one module both players ship.
 *
 * Regenerate:  npx tsx scripts/content/build-game-pool.ts
 */
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const DB = resolve(process.cwd(), 'content/db/deutschflow.db');
const OUT = resolve(process.cwd(), 'src/data/games/wordPool.generated.ts');

/**
 * Per CEFR level, not per bucket.
 *
 * This used to be one cap of 900 across the whole bucket, filled by an evenly
 * spaced alphabetical slice. That preserved the source's level distribution,
 * and the source is two thirds A2 — so the pool came out with 47 A1 general
 * words against 606 A2 ones, and an "easy" round was A2 vocabulary with a
 * rounding error of A1 in it. Which is exactly what A1 learners reported.
 *
 * A quota per level gives every level a pool of its own. The levels that
 * cannot fill it — C1 and C2 are thin everywhere — contribute what they have.
 */
const MAX_PER_LEVEL = 220;

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

interface Row {
  german: string;
  english: string;
  level: string | null;
  gender: string | null;
  plural: string | null;
}

const db = new DatabaseSync(DB, { readOnly: true });

/**
 * One clean entry per German word, sampled across the whole vocabulary.
 *
 * The decks overlap on purpose, so the same noun appears many times; a game
 * that asked "der or die?" about Haus four times in one round would feel
 * broken, hence the de-duplication.
 *
 * The cap is then applied by taking an evenly spaced slice rather than the
 * first N alphabetically — that produced a pool running A to Handtuch, so
 * every game silently lived in the first half of the dictionary. Even spacing
 * is deterministic, so both players still get byte-identical pools.
 */
function query(where: string): Row[] {
  const out: Row[] = [];

  for (const level of LEVELS) {
    const all = db.prepare(`
      SELECT german, english, level, gender, plural
      FROM (
        SELECT german, english, level, gender, plural,
               ROW_NUMBER() OVER (PARTITION BY lower(german) ORDER BY id) AS rn
        FROM card
        WHERE german <> '' AND english <> '' AND level = ? AND ${where}
      )
      WHERE rn = 1
      ORDER BY german
    `).all(level) as unknown as Row[];

    // Even spacing rather than the first N alphabetically, which once produced
    // a pool running A to Handtuch. Deterministic either way, so both players
    // still get byte-identical pools.
    if (all.length <= MAX_PER_LEVEL) {
      out.push(...all);
    } else {
      const step = all.length / MAX_PER_LEVEL;
      for (let i = 0; i < MAX_PER_LEVEL; i += 1) out.push(all[Math.floor(i * step)]);
    }
  }

  /**
   * One entry per word, at the lowest level any deck teaches it.
   *
   * The old single query deduplicated across the whole bucket. Querying per
   * level does not: a word tagged A2 in one deck and C1 in another came back
   * twice, so a round could show it twice, and a C1 round could contain a word
   * the app itself calls A2. Abonnement was in the pool as both.
   *
   * Lowest wins because that is the honest claim — if any deck introduces it at
   * A2 then an A2 learner has met it, and calling it C1 elsewhere would put it
   * out of reach of the level that actually teaches it. LEVELS runs A1 first,
   * so the first occurrence is already the lowest.
   */
  const seen = new Set<string>();
  const unique = out.filter((row) => {
    const key = row.german.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // One order for everyone, and not grouped by level — a seeded shuffle picks
  // from this, and a pool sorted by level would make an unshuffled slice a
  // single-level round by accident.
  return unique.sort((a, b) => a.german.localeCompare(b.german, 'de'));
}

// A word only belongs in a gender round if the gender is unambiguous.
const nouns = query(
  "gender IN ('der','die','das') AND german NOT LIKE '% %' AND length(german) BETWEEN 3 AND 18",
);

// Plurals must actually differ from the singular, or the question has no answer.
const plurals = query(
  "plural IS NOT NULL AND plural <> '' AND lower(plural) <> lower(german) AND german NOT LIKE '% %' AND length(german) BETWEEN 3 AND 18",
);

// General vocabulary for translation and letter games. Letters only — a grid
// cannot hold a hyphen, and a scramble of a two-word phrase is unsolvable.
const general = query(
  "length(german) BETWEEN 3 AND 12 AND german GLOB '[A-Za-zÄÖÜäöüß]*' AND german NOT LIKE '% %' AND german NOT LIKE '%-%'",
);

const esc = (s: string) => JSON.stringify(s);
const lvl = (l: string | null) => (l ? `, level: ${esc(l)}` : '');

const file = `// AUTO-GENERATED by scripts/content/build-game-pool.ts — do not edit by hand.
// Regenerate:  npx tsx scripts/content/build-game-pool.ts
//
// The shared pool every friend game draws from. It must be byte-identical in
// both players' bundles: a challenge picks words by seed, and two different
// pools would silently produce two different games with one shared score.

import type { CEFRLevel } from '../../types';

export interface PoolWord {
  de: string;
  en: string;
  level?: CEFRLevel;
}

export interface GenderWord extends PoolWord {
  article: 'der' | 'die' | 'das';
}

export interface PluralWord extends PoolWord {
  plural: string;
}

/** Nouns with an unambiguous article — Artikel-Duell. */
export const GENDER_POOL: GenderWord[] = [
${nouns.map((r) => `  { de: ${esc(r.german)}, en: ${esc(r.english)}, article: ${esc(r.gender!)}${lvl(r.level)} },`).join('\n')}
];

/** Nouns whose plural differs from the singular — Plural-Meister. */
export const PLURAL_POOL: PluralWord[] = [
${plurals.map((r) => `  { de: ${esc(r.german)}, en: ${esc(r.english)}, plural: ${esc(r.plural!)}${lvl(r.level)} },`).join('\n')}
];

/** Single-word vocabulary for translation, scramble and grid games. */
export const GENERAL_POOL: PoolWord[] = [
${general.map((r) => `  { de: ${esc(r.german)}, en: ${esc(r.english)}${lvl(r.level)} },`).join('\n')}
];
`;

writeFileSync(OUT, file, 'utf8');
db.close();
console.log(
  `game pool → ${OUT}\n` +
  `  gender  ${nouns.length}\n  plural  ${plurals.length}\n  general ${general.length}`,
);

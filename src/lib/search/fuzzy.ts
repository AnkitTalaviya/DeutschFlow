/**
 * Typo-tolerant matching for the content search.
 *
 * A learner searching this app is usually typing a German word they are not yet
 * sure how to spell — that is *why* they are searching. „Prasentation",
 * „Konjuktiv", „Wechselpreposition" and „grammer" all have to land, so exact
 * substring matching is not good enough on its own.
 *
 * The approach, in order of confidence: exact, prefix, substring, word-prefix,
 * and only then edit distance. Everything above the fuzzy tier is scored higher,
 * so a real match is never pushed below a guess.
 */

/**
 * Fold a string down to something comparable: lower case, umlauts to their base
 * letter, ß to ss, accents stripped, everything else to single spaces.
 *
 * Umlauts fold to the bare vowel (ä→a) rather than to ae, because a learner who
 * cannot produce ä on their keyboard types either „prasentation" or
 * „praesentation" — the first matches exactly after folding, and the second is
 * one edit away, which the fuzzy tier catches.
 */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function tokenise(text: string): string[] {
  const n = normalise(text);
  return n ? n.split(' ') : [];
}

/**
 * How many typos to forgive in a word of this length. Short words get no
 * latitude at all: at three letters, one edit reaches half the dictionary.
 */
export function tolerance(length: number): number {
  if (length <= 3) return 0;
  if (length <= 5) return 1;
  if (length <= 9) return 2;
  return 3;
}

/**
 * Optimal string alignment distance — Levenshtein plus adjacent transposition,
 * so „Konjuktiv"/„Konjunktiv" (deletion) and „Gramamtik"/„Grammatik" (swap) both
 * cost one rather than two.
 *
 * Bails out as soon as every cell in a row exceeds `max`, which is what keeps
 * this cheap enough to run against the whole index on every keystroke.
 */
export function editDistance(a: string, b: string, max: number): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > max) return max + 1;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let prev2: number[] = [];
  let prev: number[] = Array.from({ length: b.length + 1 }, (_, i) => i);
  let curr: number[] = new Array(b.length + 1);

  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    let rowBest = curr[0];
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        v = Math.min(v, prev2[j - 2] + 1);
      }
      curr[j] = v;
      if (v < rowBest) rowBest = v;
    }
    if (rowBest > max) return max + 1;
    prev2 = prev;
    prev = curr;
    curr = new Array(b.length + 1);
  }
  return prev[b.length];
}

export interface FieldScore {
  score: number;
  /** True when the match only survived because typos were forgiven. */
  fuzzy: boolean;
}

const NO_MATCH: FieldScore = { score: 0, fuzzy: false };

/**
 * Score one field against the query, 0–100.
 *
 * Multi-word queries are an AND: every word the learner typed has to land
 * somewhere in the field, or the field does not match at all. Without that,
 * "dativ prepositions" would match every topic containing "dativ" and the
 * second word would be decoration.
 */
export function scoreField(query: string, field: string): FieldScore {
  const q = normalise(query);
  const f = normalise(field);
  if (!q || !f) return NO_MATCH;

  if (f === q) return { score: 100, fuzzy: false };
  if (f.startsWith(q)) return { score: 88, fuzzy: false };
  if (f.includes(q)) return { score: 72, fuzzy: false };

  const fieldWords = f.split(' ');
  const queryWords = q.split(' ');
  let total = 0;
  let fuzzy = false;

  for (const qw of queryWords) {
    let best = 0;
    let bestFuzzy = false;
    for (const fw of fieldWords) {
      if (fw.startsWith(qw)) { best = Math.max(best, 66); continue; }
      if (qw.length >= 4 && fw.includes(qw)) { best = Math.max(best, 58); continue; }
      const tol = tolerance(qw.length);
      if (tol === 0) continue;
      const d = editDistance(qw, fw, tol);
      if (d <= tol) {
        const candidate = 54 - d * 10;
        if (candidate > best) { best = candidate; bestFuzzy = true; }
      }
    }
    if (best === 0) return NO_MATCH;
    if (bestFuzzy) fuzzy = true;
    total += best;
  }

  return { score: total / queryWords.length, fuzzy };
}

export interface WeightedField {
  text: string;
  /** 1 for the title, less for anything the learner is less likely to mean. */
  weight: number;
}

/** Best field wins; a strong title match must not be diluted by a weak one. */
export function scoreFields(query: string, fields: WeightedField[]): FieldScore {
  let best = NO_MATCH;
  for (const { text, weight } of fields) {
    const hit = scoreField(query, text);
    if (hit.score === 0) continue;
    const weighted = hit.score * weight;
    if (weighted > best.score) best = { score: weighted, fuzzy: hit.fuzzy };
  }
  return best;
}

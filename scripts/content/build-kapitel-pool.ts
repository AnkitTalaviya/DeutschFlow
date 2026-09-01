/**
 * Build the B2.1 chapter game pool.
 *
 * This reads the three chapter decks **directly**, unlike build-game-pool.ts
 * which goes through content/db/deutschflow.db. That is deliberate: the DB on
 * disk was built five weeks before these decks were written, so every b21 card
 * was invisible to games. Reading the JSON removes a staleness trap that has no
 * way of announcing itself — a forgotten `npm run content:build` would silently
 * produce a pool missing a whole chapter.
 *
 * It also keeps what the DB path throws away. The richest thing in these decks
 * is that every single card carries a hand-written German example sentence with
 * its English — 859 of them, no gaps. build-game-pool.ts never selects them, and
 * no game has ever used one. Here they are the point.
 *
 * The pool must be byte-identical in both players' bundles, for the same reason
 * the word pool must: a challenge picks questions by seed, and two different
 * pools would silently produce two different games with one shared score.
 *
 * Regenerate:  npm run content:kapitel
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const OUT = resolve(process.cwd(), 'src/data/games/kapitelPool.generated.ts');

const DECKS = [
  { kapitel: 'k1', file: 'src/data/flashcards/topicwise/b21_ch1_begegnungen.json' },
  { kapitel: 'k2', file: 'src/data/flashcards/topicwise/b21_ch2_arbeit.json' },
  { kapitel: 'k3', file: 'src/data/flashcards/topicwise/b21_ch3_wandel.json' },
] as const;

interface RawCard {
  id: string;
  german: string;
  english: string;
  level: string;
  partOfSpeech: string;
  gender: string;
  plural: string;
  tags: string[];
  examples: { german: string; english: string }[];
}

/**
 * Fold a German word to a comparable ASCII skeleton.
 *
 * Umlauts have to go because the plural umlauts the stem (Stammgast →
 * Stammgäste) and we are matching a headword against an inflected form.
 */
const fold = (s: string) =>
  s.toLowerCase()
    .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
    .replace(/-/g, '');

const bare = (s: string) => fold(s).replace(/[^a-z]/g, '');

/**
 * Separable prefixes, longest first so `zurück` wins over `zu`.
 *
 * The lookahead stops `an` from eating the start of `anderen`: a prefix is only
 * a prefix if a plausible stem follows it.
 */
const SEPARABLE =
  /^(zusammen|zuruck|weiter|dazu|wieder|unter|durch|statt|nach|uber|auf|aus|ein|mit|vor|her|hin|fest|frei|teil|weg|bei|los|dar|an|ab|um|zu)(?=[a-z]{3})/;

/**
 * Strip the participle `ge`, in both places German puts it.
 *
 * loben → gelobt (prefix), ansprechen → angesprochen (infix, after the
 * separable prefix). Both are ordinary forms a learner meets constantly, and
 * both are excellent gaps — "Die Chefin hat unser Projekt ___" is exactly the
 * question worth asking. Without this, 26 verbs would be lost for a reason that
 * has nothing to do with whether they make a good question.
 */
function deGe(token: string): string[] {
  const out = [token];
  if (token.startsWith('ge') && token.length > 4) out.push(token.slice(2));
  const m = SEPARABLE.exec(token);
  if (m) {
    const rest = token.slice(m[0].length);
    if (rest.startsWith('ge') && rest.length > 4) out.push(m[0] + rest.slice(2));
  }
  return out;
}

/**
 * Find the token in the example that is the headword at work.
 *
 * Returns the exact surface form so it can be cut out of the sentence and
 * offered back as the answer — the learner must recognise "Stammgäste", not
 * the dictionary form.
 *
 * A compound match is refused on purpose. `Kompetenz` does occur inside
 * "Kommunikationskompetenz", but blanking it yields "Kommunikations___", which
 * is a worse question than no question. The token has to *start* with the stem.
 */
function findSurface(headword: string, sentence: string): string | null {
  const tokens = sentence.split(/\s+/);
  const roots = headword
    .replace(/^(sich|etw\.|jdn\.|jdm\.)\s+/i, '')
    .split(/[\s/(]+/)
    .map(bare)
    .filter((w) => w.length >= 3)
    // Longest root first: for "ein neues Leben aufbauen" we would rather blank
    // aufbauen than Leben, because the verb is what the card teaches.
    .sort((a, b) => b.length - a.length);

  for (const root of roots) {
    // Trim inflectional endings, but never below 4 characters or the stem stops
    // identifying anything: "Rat" must not match "Ratschlag" by way of "Ra".
    const stems = [
      root.length >= 7 ? root.slice(0, root.length - 2) : root.slice(0, Math.max(4, root.length - 1)),
    ];
    // A second, shorter attempt with the infinitive ending removed. "loben"
    // trimmed the ordinary way gives "lobe", which does not match the participle
    // "gelobt"; dropping the -en first gives "lob", which does. Tried only as a
    // fallback, so it can find more but never change a match already made.
    const noInf = root.replace(/e?n$/, '');
    if (noInf.length >= 3 && noInf !== root) stems.push(noInf);

    for (const stem of stems) {
      if (stem.length < 3) continue;
      for (const raw of tokens) {
        const clean = raw.replace(/^[„"'(]+/, '').replace(/[.,;:!?)"'“]+$/, '');
        if (!clean) continue;
        const candidates = deGe(bare(clean));
        if (candidates.some((c) => c.startsWith(stem))) return clean;
      }
    }
  }
  return null;
}

type Dropped = { id: string; german: string; example: string };

const admitted: string[] = [];
const dropped: Dropped[] = [];
const perChapter: Record<string, { ok: number; total: number }> = {};

for (const { kapitel, file } of DECKS) {
  const deck = JSON.parse(readFileSync(resolve(process.cwd(), file), 'utf8')) as {
    flashcards: RawCard[];
  };
  perChapter[kapitel] = { ok: 0, total: deck.flashcards.length };

  for (const card of deck.flashcards) {
    const example = card.examples?.[0];
    if (!example?.german || !example.english) continue;

    const surface = findSurface(card.german, example.german);
    if (!surface) {
      dropped.push({ id: card.id, german: card.german, example: example.german });
      continue;
    }

    // Replace only the first occurrence, and only as a whole token, so a
    // sentence using the word twice keeps one of them visible as context.
    const gapped = example.german.replace(surface, '___');
    if (!gapped.includes('___') || gapped === example.german) {
      dropped.push({ id: card.id, german: card.german, example: example.german });
      continue;
    }

    const modul = card.tags[2] ?? '';
    const esc = (s: string) => JSON.stringify(s);
    const opt = (key: string, value: string) => (value ? `, ${key}: ${esc(value)}` : '');

    admitted.push(
      `  { de: ${esc(card.german)}, en: ${esc(card.english)}, kapitel: ${esc(kapitel)}` +
      `, modul: ${esc(modul)}, pos: ${esc(card.partOfSpeech)}, level: ${esc(card.level)}` +
      `, official: ${card.tags.includes('wortschatzliste')}` +
      opt('article', card.gender) + opt('plural', card.plural) +
      `, surface: ${esc(surface)}, gapped: ${esc(gapped)}, gloss: ${esc(example.english)} },`,
    );
    perChapter[kapitel].ok++;
  }
}

const file = `// AUTO-GENERATED by scripts/content/build-kapitel-pool.ts — do not edit by hand.
// Regenerate:  npm run content:kapitel
//
// The B2.1 Kapitel 1-3 vocabulary, with each card's own example sentence gapped
// at the headword. Built straight from the three deck JSONs, not from the
// content DB, so it cannot go stale behind an unrun build step.
//
// Must be byte-identical in both players' bundles: a challenge picks questions
// by seed, and two different pools would produce two different games sharing
// one score.

export type Kapitel = 'k1' | 'k2' | 'k3';
export type KapitelPos = 'noun' | 'verb' | 'adjective' | 'phrase';

export interface KapitelWord {
  de: string;
  en: string;
  kapitel: Kapitel;
  /** Module within the chapter: m1-m4, k, p, v, w, neg, wg. */
  modul: string;
  pos: KapitelPos;
  level: 'B1' | 'B2' | 'C1';
  /** On the chapter's official Wortschatz list. */
  official: boolean;
  /**
   * 'der/die' is not a data error. Nominalized adjectives — der/die Studierende,
   * der/die Vorgesetzte, der/die Abgeordnete — really do take either article
   * depending on who is meant, which is the point Kapitel 3's Gendern section
   * makes. A gender game must skip these; Satzlücke does not use the field.
   */
  article?: 'der' | 'die' | 'das' | 'der/die';
  plural?: string;
  /** The exact inflected form removed from the sentence — the answer. */
  surface: string;
  /** The example with \`surface\` replaced by ___ */
  gapped: string;
  /** The English of the same sentence, shown as the hint. */
  gloss: string;
}

export const KAPITEL_POOL: KapitelWord[] = [
${admitted.join('\n')}
];
`;

writeFileSync(OUT, file, 'utf8');

const total = Object.values(perChapter).reduce((a, c) => a + c.total, 0);
console.log(
  `kapitel pool → ${OUT}\n` +
  Object.entries(perChapter)
    .map(([k, v]) => `  ${k}  ${v.ok}/${v.total}`)
    .join('\n') +
  `\n  admitted ${admitted.length}/${total} (${((100 * admitted.length) / total).toFixed(1)}%)` +
  `\n  dropped  ${dropped.length} — headword not findable as a whole token in its own example:`,
);
for (const d of dropped) console.log(`    ${d.id}  ${d.german}  |  ${d.example}`);

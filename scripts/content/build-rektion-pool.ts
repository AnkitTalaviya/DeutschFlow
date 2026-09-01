/**
 * Build the verb + preposition game pool.
 *
 * Source is src/data/flashcards/topicwise/topic_verb_praeposition.json, which is
 * purpose-built for this: each verb card names the pair and the case in its
 * headword ("warten auf + AKK"), tags the preposition, and carries two real
 * sentences that use it. Nothing here has to be guessed.
 *
 * Generated rather than parsed at runtime for the same reason as every other
 * pool: a challenge picks questions by seed, so both players must hold a
 * byte-identical list. Generating also puts the parsing where its failures are
 * visible — a card this script cannot read is printed, not silently skipped.
 *
 * Regenerate:  npm run content:rektion
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const SRC = resolve(process.cwd(), 'src/data/flashcards/topicwise/topic_verb_praeposition.json');
const OUT = resolve(process.cwd(), 'src/data/games/rektionPool.generated.ts');

interface RawCard {
  id: string;
  german: string;
  english: string;
  level: string;
  partOfSpeech: string;
  example1?: { german: string; english: string };
  example2?: { german: string; english: string };
  tags?: string[];
}

/**
 * The forms a preposition can wear inside a sentence.
 *
 * German contracts a preposition with a following article — an dem becomes am,
 * in das becomes ins — so the token to cut out is often not the preposition as
 * the dictionary lists it. Blanking "am" and offering "an" as the answer would
 * be marking a learner wrong for reading correctly.
 */
const CONTRACTIONS: Record<string, string[]> = {
  an:     ['am', 'ans'],
  in:     ['im', 'ins'],
  bei:    ['beim'],
  von:    ['vom'],
  zu:     ['zum', 'zur'],
  auf:    ['aufs'],
  'über': ['übers'],
  vor:    ['vorm'],
  durch:  ['durchs'],
  für:    ['fürs'],
};

const PREPS = [
  'an', 'auf', 'über', 'um', 'für', 'mit', 'von', 'zu',
  'bei', 'nach', 'in', 'vor', 'aus', 'gegen', 'durch',
];

const HEAD = new RegExp(`^(.*?)\\s+(${PREPS.join('|')})\\s*\\+\\s*(AKK|DAT)`);

const raw = JSON.parse(readFileSync(SRC, 'utf8')) as { flashcards: RawCard[] };

/**
 * The gloss shown while the learner is choosing — so it must not name the
 * preposition.
 *
 * These cards' `english` is a teaching note, not a dictionary gloss: several
 * spell the pair out ("auf = something still ahead · über = something that has
 * already happened"), which is exactly what makes them good flashcards and
 * exactly what would print the answer above the options.
 *
 * Take the leading gloss only — everything before the first full stop, colon,
 * dash or middot — and if that still contains the preposition, show nothing.
 * A verb with no gloss is a harder question; a verb with the answer written
 * under it is not a question at all.
 */
function safeGloss(english: string, prep: string, surface: string): string {
  const lead = english.split(/[.·—:]/)[0].trim();
  const words = lead.toLowerCase().split(/[^a-zäöüß]+/);
  if (words.includes(prep.toLowerCase()) || words.includes(surface.toLowerCase())) return '';
  return lead;
}

/** Verbs that take more than one preposition — see the note on siblings below. */
const prepsByVerb = new Map<string, Set<string>>();
for (const card of raw.flashcards) {
  if (card.partOfSpeech !== 'verb') continue;
  const m = HEAD.exec(card.german);
  if (!m) continue;
  const set = prepsByVerb.get(m[1]) ?? new Set<string>();
  set.add(m[2]);
  prepsByVerb.set(m[1], set);
}

interface Entry {
  verb: string;
  english: string;
  prep: string;
  kase: 'AKK' | 'DAT';
  level: string;
  surface: string;
  gapped: string;
  siblings: string[];
}

const entries: Entry[] = [];
const dropped: string[] = [];

function gap(sentence: string, prep: string): { surface: string; gapped: string } | null {
  const wanted = [prep, ...(CONTRACTIONS[prep] ?? [])].map((p) => p.toLowerCase());
  const tokens = sentence.split(/\s+/);
  for (const token of tokens) {
    // Strip punctuation for the comparison but keep it in what gets replaced,
    // so "auf." does not become "___." with the full stop eaten.
    const clean = token.replace(/[.,;:!?«»„“"]/g, '');
    if (!wanted.includes(clean.toLowerCase())) continue;
    const gapped = sentence.replace(clean, '___');
    if (!gapped.includes('___')) return null;
    return { surface: clean, gapped };
  }
  return null;
}

for (const card of raw.flashcards) {
  if (card.partOfSpeech !== 'verb') continue;
  // Comparison cards set two pairs against each other — "fragen + AKK (Person)
  // ↔ fragen nach + DAT". The regex happily reads the second half of one and
  // produces a question whose verb is a fragment of a heading.
  if (card.german.includes('↔')) {
    dropped.push(`${card.id}  comparison card, not one pair: ${card.german}`);
    continue;
  }
  const m = HEAD.exec(card.german);
  if (!m) {
    dropped.push(`${card.id}  unparsed headword: ${card.german}`);
    continue;
  }
  const [, verb, prep, kase] = m;
  const siblings = [...(prepsByVerb.get(verb) ?? [])].filter((p) => p !== prep);

  for (const ex of [card.example1, card.example2]) {
    if (!ex?.german) continue;
    const found = gap(ex.german, prep);
    if (!found) {
      // Mostly the wo(r)- question forms — "Worauf wartest du?" — where the
      // preposition is welded into one word, plus the deliberate contrast
      // sentences that show the verb without its preposition at all.
      dropped.push(`${card.id}  no bare "${prep}" in: ${ex.german}`);
      continue;
    }
    entries.push({
      verb,
      english: safeGloss(card.english, prep, found.surface),
      prep,
      kase: kase as 'AKK' | 'DAT',
      level: card.level,
      surface: found.surface,
      gapped: found.gapped,
      siblings,
    });
  }
}

const esc = (s: string) => JSON.stringify(s);

const file = `// AUTO-GENERATED by scripts/content/build-rektion-pool.ts — do not edit by hand.
// Regenerate:  npm run content:rektion
//
// Verb + preposition pairs with a real sentence each, gapped at the preposition.
// Built from topic_verb_praeposition.json, where every pair already names its
// case and tags its preposition.
//
// Must be byte-identical in both players' bundles: a challenge picks questions
// by seed, and two different pools would produce two different games sharing
// one score.

export interface RektionQuestion {
  /** Dictionary form of the verb, shown as the prompt's hint. */
  verb: string;
  /**
   * What the pair means, shown while choosing — empty where the deck's own
   * wording would have named the preposition. See safeGloss in the generator.
   */
  english: string;
  /** The preposition as the dictionary lists it. */
  prep: string;
  /** The case it governs — fixed for the pair, shown after answering. */
  kase: 'AKK' | 'DAT';
  level: string;
  /** The form actually removed: may be contracted (am, ins) or capitalised. */
  surface: string;
  /** The sentence with \`surface\` replaced by ___ */
  gapped: string;
  /**
   * Other prepositions this same verb takes, with a different meaning —
   * bestehen auf/aus, halten für/von. Excluded from the wrong answers: the
   * sentence usually rules them out, but "usually" is not good enough when
   * being marked wrong is the cost.
   */
  siblings: string[];
}

export const REKTION_POOL: RektionQuestion[] = [
${entries.map((e) => (
  `  { verb: ${esc(e.verb)}, english: ${esc(e.english)}, prep: ${esc(e.prep)}` +
  `, kase: ${esc(e.kase)}, level: ${esc(e.level)}, surface: ${esc(e.surface)}` +
  `, gapped: ${esc(e.gapped)}, siblings: ${JSON.stringify(e.siblings)} },`
)).join('\n')}
];

/** Every preposition the pool actually asks for, for building wrong answers. */
export const REKTION_PREPS: string[] = ${JSON.stringify([...new Set(entries.map((e) => e.prep))].sort())};
`;

writeFileSync(OUT, file, 'utf8');

const verbs = new Set(entries.map((e) => e.verb)).size;
console.log(
  `rektion pool → ${OUT}\n` +
  `  questions ${entries.length} from ${verbs} verbs\n` +
  `  prepositions ${[...new Set(entries.map((e) => e.prep))].sort().join(' ')}\n` +
  `  contracted forms ${entries.filter((e) => e.surface.toLowerCase() !== e.prep).length}\n` +
  `  dropped ${dropped.length}:`,
);
for (const d of dropped) console.log(`    ${d}`);

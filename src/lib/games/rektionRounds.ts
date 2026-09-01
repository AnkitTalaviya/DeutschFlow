/**
 * Question builder for Präpositionsjagd.
 *
 * Same contract as the other builders: pure and seeded, so one seed gives two
 * players one game — the same sentences, in the same order, with the same wrong
 * answers under them.
 */
import { seededShuffle } from './gameTypes';
import { REKTION_POOL, REKTION_PREPS } from '../../data/games/rektionPool.generated';
import type { RektionQuestion } from '../../data/games/rektionPool.generated';
import type { GameDifficulty } from './gameTypes';

/**
 * Contracted forms, mapped back to the preposition they contain.
 *
 * A gap that removed "am" must be answered with "am", not "an" — so the wrong
 * answers have to be contractions too, or the shape of the options gives the
 * answer away before the sentence is read.
 */
const CONTRACTED: Record<string, string> = {
  am: 'an',    ans: 'an',
  im: 'in',    ins: 'in',
  beim: 'bei', vom: 'von',
  zum: 'zu',   zur: 'zu',
  aufs: 'auf', 'übers': 'über',
  fürs: 'für', vorm: 'vor',
  durchs: 'durch',
};

const CONTRACTED_FORMS = Object.keys(CONTRACTED);

/**
 * Difficulty is which pairs get asked, not how fast.
 *
 * The deck spans A2 to C1, and the difference a learner feels is between
 * warten auf, which they have met, and sich sehnen nach, which they have not.
 */
const LEVELS_FOR: Record<GameDifficulty, string[]> = {
  // The Rektion deck runs A2 to C1; there are no A1 verb-preposition pairs,
  // because the structure itself is not taught before A2.
  A1: ['A2'],
  A2: ['A2', 'B1'],
  B1: ['B1', 'A2'],
  B2: ['B2', 'B1'],
  C1: ['C1', 'B2'],
  C2: ['C1', 'B2'],
};

export interface PraepositionQuestion {
  /** The sentence with the preposition removed. */
  gapped: string;
  /** The verb it belongs to, shown so the question is about the pair. */
  verb: string;
  /** What the pair means, so this is not also a vocabulary test. */
  english: string;
  /** The exact form removed — contracted or capitalised as it stood. */
  answer: string;
  options: string[];
  /** Shown after answering: the rule the question was about. */
  note: string;
}

function atLevel(pool: RektionQuestion[], difficulty: GameDifficulty): RektionQuestion[] {
  const wanted = new Set(LEVELS_FOR[difficulty]);
  const matching = pool.filter((q) => wanted.has(q.level));
  // A narrow band must never leave a round short.
  return matching.length >= 20 ? matching : pool;
}

/** Match the answer's shape so the options are indistinguishable until read. */
function shapeOf(surface: string): { contracted: boolean; capitalised: boolean; base: string } {
  const lower = surface.toLowerCase();
  return {
    contracted: CONTRACTED_FORMS.includes(lower),
    capitalised: surface[0] === surface[0]?.toUpperCase() && surface[0] !== surface[0]?.toLowerCase(),
    base: CONTRACTED[lower] ?? lower,
  };
}

export function buildPraepositionRound(
  count: number,
  seed: number,
  difficulty: GameDifficulty,
): PraepositionQuestion[] {
  const pool = atLevel(REKTION_POOL, difficulty);
  const picked = seededShuffle(pool, seed).slice(0, count);

  return picked.map((q, i) => {
    const shape = shapeOf(q.surface);

    /**
     * Every preposition this question must not offer.
     *
     * The answer itself, obviously — but also the verb's other prepositions.
     * bestehen takes auf and aus, halten takes für and von, and while the
     * sentence almost always rules the other one out, "almost always" is not
     * good enough when the cost is marking a learner wrong for an answer they
     * could defend.
     */
    const banned = new Set([shape.base, ...q.siblings]);

    const candidates = (shape.contracted ? CONTRACTED_FORMS : REKTION_PREPS)
      .filter((form) => {
        const base = CONTRACTED[form.toLowerCase()] ?? form.toLowerCase();
        return !banned.has(base);
      });

    // A distinct seed per question, or every question would draw its wrong
    // answers in the same order.
    const distractors = seededShuffle(candidates, seed + i * 7919).slice(0, 3);

    const dress = (word: string) =>
      shape.capitalised ? word.charAt(0).toUpperCase() + word.slice(1) : word;

    return {
      gapped: q.gapped,
      verb: q.verb,
      english: q.english,
      answer: q.surface,
      options: seededShuffle([q.surface, ...distractors.map(dress)], seed + i),
      // The case is half the rule and the half a learner skips. Shown only
      // after answering, so it teaches rather than gives the answer away.
      note: `${q.verb} ${q.prep} + ${q.kase === 'AKK' ? 'Akkusativ' : 'Dativ'}`,
    };
  });
}

// ─── Letter-wise flashcard decks (A–Z) ───────────────────────────────────────
//
// Alphabetical vocabulary decks built from the DTZ Wortliste (Deutsch-Test für
// Zuwanderer). Each deck is one letter and carries verb conjugations
// (Präsens/Präteritum/Perfekt) in `forms` and noun plurals in `plural`, which
// the flashcard renders as a dedicated forms block.
//
// They reuse the topic-wise deck shape and loader — a deck's `theme` must match
// a FLASHCARD_THEMES label in `src/data/themes.ts`, and `level` is its CEFR
// level (DTZ is A2–B1; use the "Any level" option to pull the whole letter).
//
// TO ADD A NEW LETTER:
//   1. Drop `<letter>.json` here (same shape as a.json).
//   2. Import it and add it to LETTERWISE_DECKS below.
//   3. Add a matching FLASHCARD_THEMES entry whose label equals the deck's theme.

import type { TopicwiseDeck } from '../topicwise';

import letterA from './a.json';
import letterB from './b.json';
import letterC from './c.json';
import letterD from './d.json';
import letterE from './e.json';
import letterF from './f.json';
import letterG from './g.json';
import letterH from './h.json';
import letterI from './i.json';
import letterJ from './j.json';
import letterK from './k.json';
import letterL from './l.json';
import letterM from './m.json';
import letterN from './n.json';
import letterO from './o.json';
import letterP from './p.json';
import letterQ from './q.json';
import letterR from './r.json';
import letterS from './s.json';
import letterT from './t.json';
import letterU from './u.json';
import letterV from './v.json';
import letterW from './w.json';
import letterX from './x.json';
import letterY from './y.json';
import letterZ from './z.json';

export const LETTERWISE_DECKS: TopicwiseDeck[] = [
  letterA as unknown as TopicwiseDeck,
  letterB as unknown as TopicwiseDeck,
  letterC as unknown as TopicwiseDeck,
  letterD as unknown as TopicwiseDeck,
  letterE as unknown as TopicwiseDeck,
  letterF as unknown as TopicwiseDeck,
  letterG as unknown as TopicwiseDeck,
  letterH as unknown as TopicwiseDeck,
  letterI as unknown as TopicwiseDeck,
  letterJ as unknown as TopicwiseDeck,
  letterK as unknown as TopicwiseDeck,
  letterL as unknown as TopicwiseDeck,
  letterM as unknown as TopicwiseDeck,
  letterN as unknown as TopicwiseDeck,
  letterO as unknown as TopicwiseDeck,
  letterP as unknown as TopicwiseDeck,
  letterQ as unknown as TopicwiseDeck,
  letterR as unknown as TopicwiseDeck,
  letterS as unknown as TopicwiseDeck,
  letterT as unknown as TopicwiseDeck,
  letterU as unknown as TopicwiseDeck,
  letterV as unknown as TopicwiseDeck,
  letterW as unknown as TopicwiseDeck,
  letterX as unknown as TopicwiseDeck,
  letterY as unknown as TopicwiseDeck,
  letterZ as unknown as TopicwiseDeck,
];

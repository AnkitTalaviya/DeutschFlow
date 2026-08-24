/**
 * Sentences for Satzbau, the word-order game.
 *
 * The trap this file exists to avoid: German main clauses have more than one
 * correct order. "Heute gehe ich ins Kino" and "Ich gehe heute ins Kino" are
 * both right, and a game that stored a single answer string would mark good
 * German wrong — worse than not having the game at all.
 *
 * So sentences are not written as strings. They are written as roles, and the
 * valid orders are derived from the rule being taught. That makes correctness
 * a property of the constructor rather than of my typing.
 *
 * The three rules covered are the ones English speakers actually get wrong:
 *   v2          the finite verb is second, whatever comes first
 *   verbFinal   after weil/dass/wenn the verb goes to the end
 *   bracket     haben/sein second, participle last, everything else between
 */
import type { CEFRLevel } from '../../types';

export type SatzbauRule = 'v2' | 'verbFinal' | 'bracket';

export interface SatzbauItem {
  /** The chunks to arrange, in no particular order. */
  chunks: string[];
  /** Every correct arrangement, as indices into `chunks`. */
  valid: number[][];
  english: string;
  rule: SatzbauRule;
  level: CEFRLevel;
}

/** Position of each chunk after arranging, so an order can be expressed by name. */
function order(chunks: string[], ...pick: string[]): number[] {
  return pick.map((c) => {
    const i = chunks.indexOf(c);
    if (i === -1) throw new Error(`chunk not in sentence: ${c}`);
    return i;
  });
}

/**
 * Main clause. The finite verb is second; either the subject or the time
 * expression may take first position, and both are neutral, everyday German.
 *
 * Deliberately not generated for every constituent: fronting an object
 * ("Ins Kino gehe ich heute") is grammatical but marked, and a game should not
 * teach a beginner that it is interchangeable with the plain order.
 */
function v2(
  { subject, verb, time, rest, english, level }:
  { subject: string; verb: string; time?: string; rest: string[]; english: string; level: CEFRLevel },
): SatzbauItem {
  const chunks = time ? [subject, verb, time, ...rest] : [subject, verb, ...rest];
  const valid = [order(chunks, subject, verb, ...(time ? [time] : []), ...rest)];
  if (time) valid.push(order(chunks, time, verb, subject, ...rest));
  return { chunks, valid, english, rule: 'v2', level };
}

/**
 * Subordinate clause. The finite verb goes last and nothing else may follow
 * it, so there is exactly one correct order — which is what makes this the
 * cleanest thing in the game to be marked on.
 */
function verbFinal(
  { conjunction, subject, middle, verb, english, level }:
  { conjunction: string; subject: string; middle: string[]; verb: string; english: string; level: CEFRLevel },
): SatzbauItem {
  const chunks = [conjunction, subject, ...middle, verb];
  return {
    chunks,
    valid: [order(chunks, conjunction, subject, ...middle, verb)],
    english,
    rule: 'verbFinal',
    level,
  };
}

/**
 * The Satzklammer: haben or sein in second position, the participle right at
 * the end, everything else caught in between. Same fronting freedom as v2.
 */
function bracket(
  { subject, aux, time, middle, participle, english, level }:
  { subject: string; aux: string; time?: string; middle: string[]; participle: string; english: string; level: CEFRLevel },
): SatzbauItem {
  const chunks = time
    ? [subject, aux, time, ...middle, participle]
    : [subject, aux, ...middle, participle];
  const valid = [order(chunks, subject, aux, ...(time ? [time] : []), ...middle, participle)];
  if (time) valid.push(order(chunks, time, aux, subject, ...middle, participle));
  return { chunks, valid, english, rule: 'bracket', level };
}

export const SATZBAU_ITEMS: SatzbauItem[] = [
  // ── Verb second ────────────────────────────────────────────────────────────
  v2({ subject: 'ich', verb: 'gehe', time: 'heute', rest: ['ins Kino'], english: 'I am going to the cinema today', level: 'A1' }),
  v2({ subject: 'wir', verb: 'essen', time: 'am Abend', rest: ['Pizza'], english: 'We eat pizza in the evening', level: 'A1' }),
  v2({ subject: 'er', verb: 'fährt', time: 'morgen', rest: ['nach Berlin'], english: 'He is travelling to Berlin tomorrow', level: 'A1' }),
  v2({ subject: 'sie', verb: 'trinkt', time: 'jeden Morgen', rest: ['einen Kaffee'], english: 'She drinks a coffee every morning', level: 'A1' }),
  v2({ subject: 'die Kinder', verb: 'spielen', time: 'im Garten', rest: ['Fußball'], english: 'The children play football in the garden', level: 'A1' }),
  v2({ subject: 'ich', verb: 'lerne', time: 'seit zwei Jahren', rest: ['Deutsch'], english: 'I have been learning German for two years', level: 'A2' }),
  v2({ subject: 'mein Bruder', verb: 'arbeitet', time: 'seit Montag', rest: ['in einer Bank'], english: 'My brother has worked at a bank since Monday', level: 'A2' }),
  v2({ subject: 'wir', verb: 'treffen', time: 'am Samstag', rest: ['unsere Freunde'], english: 'We are meeting our friends on Saturday', level: 'A2' }),
  v2({ subject: 'der Zug', verb: 'kommt', time: 'um acht Uhr', rest: ['an'], english: 'The train arrives at eight', level: 'A2' }),
  v2({ subject: 'ich', verb: 'schreibe', time: 'heute Abend', rest: ['einen Brief'], english: 'I am writing a letter this evening', level: 'A2' }),
  v2({ subject: 'sie', verb: 'sucht', time: 'seit Wochen', rest: ['eine neue Wohnung'], english: 'She has been looking for a new flat for weeks', level: 'B1' }),
  v2({ subject: 'die Firma', verb: 'eröffnet', time: 'nächstes Jahr', rest: ['ein neues Büro'], english: 'The company is opening a new office next year', level: 'B1' }),

  // ── Verb final after a subordinating conjunction ───────────────────────────
  verbFinal({ conjunction: 'weil', subject: 'ich', middle: ['müde'], verb: 'bin', english: 'because I am tired', level: 'A1' }),
  verbFinal({ conjunction: 'weil', subject: 'es', middle: ['heute', 'kalt'], verb: 'ist', english: 'because it is cold today', level: 'A1' }),
  verbFinal({ conjunction: 'dass', subject: 'du', middle: ['recht'], verb: 'hast', english: 'that you are right', level: 'A2' }),
  verbFinal({ conjunction: 'wenn', subject: 'ich', middle: ['Zeit'], verb: 'habe', english: 'when I have time', level: 'A2' }),
  verbFinal({ conjunction: 'dass', subject: 'wir', middle: ['morgen', 'nach Hamburg'], verb: 'fahren', english: 'that we are going to Hamburg tomorrow', level: 'A2' }),
  verbFinal({ conjunction: 'obwohl', subject: 'er', middle: ['sehr', 'krank'], verb: 'war', english: 'although he was very ill', level: 'B1' }),
  verbFinal({ conjunction: 'wenn', subject: 'du', middle: ['mir', 'dabei'], verb: 'hilfst', english: 'if you help me with it', level: 'B1' }),
  verbFinal({ conjunction: 'damit', subject: 'wir', middle: ['den Zug'], verb: 'erreichen', english: 'so that we catch the train', level: 'B1' }),
  verbFinal({ conjunction: 'weil', subject: 'die Preise', middle: ['stark'], verb: 'gestiegen sind', english: 'because prices have risen sharply', level: 'B1' }),

  // ── The Perfekt bracket ────────────────────────────────────────────────────
  bracket({ subject: 'ich', aux: 'habe', time: 'gestern', middle: ['ein Buch'], participle: 'gelesen', english: 'I read a book yesterday', level: 'A1' }),
  bracket({ subject: 'wir', aux: 'sind', time: 'am Sonntag', middle: ['ins Schwimmbad'], participle: 'gegangen', english: 'We went to the pool on Sunday', level: 'A1' }),
  bracket({ subject: 'sie', aux: 'hat', time: 'letzte Woche', middle: ['ihre Eltern'], participle: 'besucht', english: 'She visited her parents last week', level: 'A2' }),
  bracket({ subject: 'er', aux: 'hat', time: 'heute Morgen', middle: ['den Bus'], participle: 'verpasst', english: 'He missed the bus this morning', level: 'A2' }),
  bracket({ subject: 'ich', aux: 'bin', time: 'im Sommer', middle: ['nach Italien'], participle: 'geflogen', english: 'I flew to Italy in the summer', level: 'A2' }),
  bracket({ subject: 'die Kollegen', aux: 'haben', time: 'am Freitag', middle: ['lange'], participle: 'diskutiert', english: 'The colleagues talked for a long time on Friday', level: 'B1' }),
  bracket({ subject: 'man', aux: 'hat', time: 'damals', middle: ['viel'], participle: 'geändert', english: 'A lot was changed back then', level: 'B1' }),
];

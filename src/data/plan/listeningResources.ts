import type { CEFRLevel } from '../../types';

/**
 * Listening practice the app does not host.
 *
 * No audio is generated or bundled here — these are links out to established,
 * free German-learning resources. That is deliberate: real listening practice
 * needs real speech at natural speed, and the good material already exists.
 *
 * Only stable landing pages are linked (channels, series and course homes)
 * rather than individual video ids, because a channel outlives any one upload
 * and a dead link in a study plan is worse than no link at all.
 */

export interface ListeningResource {
  id: string;
  title: string;
  /** What the learner actually does with it, in one line. */
  what: string;
  url: string;
  /** Roughly how long one session takes. */
  minutes: number;
  levels: CEFRLevel[];
}

export const LISTENING_RESOURCES: ListeningResource[] = [
  {
    id: 'dw-nicos-weg',
    title: 'DW — Nicos Weg',
    what: 'A free video course with a story running through it. Watch one episode, then do the exercises under it.',
    url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
    minutes: 20,
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'dw-learngerman',
    title: 'DW — Deutsch lernen',
    what: 'Deutsche Welle’s free course hub, sorted by level. Pick the listening exercises for your level.',
    url: 'https://learngerman.dw.com',
    minutes: 20,
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
  },
  {
    id: 'easy-german',
    title: 'Easy German',
    what: 'Street interviews with German and English subtitles. Watch once with subtitles, once without.',
    url: 'https://www.youtube.com/@EasyGerman',
    minutes: 15,
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'dw-langsam',
    title: 'DW — Langsam gesprochene Nachrichten',
    what: 'The news read slowly, with a transcript. Listen first, then read along and listen again.',
    url: 'https://learngerman.dw.com/en/langsam-gesprochene-nachrichten/s-64723587',
    minutes: 12,
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'slow-german',
    title: 'Slow German mit Annik Rubens',
    what: 'Short podcast episodes about life in Germany, spoken slowly and clearly.',
    url: 'https://slowgerman.com',
    minutes: 12,
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'learn-german-anja',
    title: 'Learn German with Anja',
    what: 'Beginner-friendly explanations in German with heavy repetition. Good for the first weeks.',
    url: 'https://www.youtube.com/@LearnGermanwithAnja',
    minutes: 15,
    levels: ['A1', 'A2'],
  },
  {
    id: 'deutsch-mit-marija',
    title: 'Deutsch mit Marija',
    what: 'Grammar and listening explained in clear, slow German.',
    url: 'https://www.youtube.com/@deutschmitmarija',
    minutes: 15,
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'tagesschau-100',
    title: 'tagesschau in 100 Sekunden',
    what: 'The day’s news in a hundred seconds, at full native speed. Short enough to replay three times.',
    url: 'https://www.tagesschau.de/100sekunden',
    minutes: 8,
    levels: ['B2', 'C1', 'C2'],
  },
];

export function listeningResourcesFor(level: CEFRLevel): ListeningResource[] {
  return LISTENING_RESOURCES.filter((r) => r.levels.includes(level));
}

import type { CEFRLevel } from '../../types';

/**
 * Listening practice the app deliberately does not host.
 *
 * No audio is generated or bundled. Real listening needs real speakers at real
 * speed, and that material already exists for free — so the app's job is to
 * hand the learner ONE thing to do today and get out of the way.
 *
 * Every entry carries a `task`: the specific thing to do on that site. A link on
 * its own is a bookmark, not an activity. "Watch one episode and write down five
 * new words" is an activity, and it is what makes the visit finishable.
 *
 * Only stable landing pages are linked — channels, series and course homes —
 * never individual video ids. A channel outlives any one upload, and a dead link
 * in a daily habit is worse than no link at all.
 */

export interface ListeningResource {
  id: string;
  title: string;
  /** What the site is, in one line. */
  what: string;
  /** The specific thing to do there today. */
  task: string;
  url: string;
  minutes: number;
  levels: CEFRLevel[];
}

export const LISTENING_RESOURCES: ListeningResource[] = [
  {
    id: 'dw-nicos-weg',
    title: 'DW — Nicos Weg',
    what: 'A free video course with a story running through it.',
    task: 'Watch one episode, then do the exercises underneath it before moving on.',
    url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
    minutes: 20,
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'dw-learngerman',
    title: 'DW — Deutsch lernen',
    what: 'Deutsche Welle’s free course hub, sorted by level.',
    task: 'Open your level and do one listening exercise. Replay it once before you check the answers.',
    url: 'https://learngerman.dw.com',
    minutes: 20,
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
  },
  {
    id: 'learn-german-anja',
    title: 'Learn German with Anja',
    what: 'Beginner explanations in slow German with heavy repetition.',
    task: 'Watch one video. Say every sentence out loud after her — do not just listen.',
    url: 'https://www.youtube.com/@LearnGermanwithAnja',
    minutes: 15,
    levels: ['A1', 'A2'],
  },
  {
    id: 'germanpod101',
    title: 'GermanPod101',
    what: 'Short dialogue lessons with the phrases broken down afterwards.',
    task: 'Pick one lesson. Listen to the dialogue twice before the explanation starts.',
    url: 'https://www.youtube.com/@GermanPod101',
    minutes: 15,
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'coffee-break-german',
    title: 'Coffee Break German',
    what: 'A podcast that builds up from single words to whole conversations.',
    task: 'Listen to one episode end to end without pausing, then again with pauses.',
    url: 'https://coffeebreaklanguages.com/coffeebreakgerman/',
    minutes: 20,
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'dw-deutschlandlabor',
    title: 'DW — Das Deutschlandlabor',
    what: 'Short documentary clips about everyday life in Germany, with worksheets.',
    task: 'Watch one clip, then answer the questions on the page without rewatching.',
    url: 'https://learngerman.dw.com/en/das-deutschlandlabor/s-32379',
    minutes: 15,
    levels: ['A2', 'B1'],
  },
  {
    id: 'easy-german',
    title: 'Easy German',
    what: 'Street interviews with real people, subtitled in German and English.',
    task: 'Watch once with German subtitles, then again with none. Note what you missed.',
    url: 'https://www.youtube.com/@EasyGerman',
    minutes: 15,
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'slow-german',
    title: 'Slow German mit Annik Rubens',
    what: 'Short episodes about German life, spoken slowly and clearly.',
    task: 'Listen once without the transcript, then read along on a second listen.',
    url: 'https://slowgerman.com',
    minutes: 12,
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'deutsch-mit-marija',
    title: 'Deutsch mit Marija',
    what: 'Grammar and listening explained entirely in clear German.',
    task: 'Watch one video and write down every sentence you understood completely.',
    url: 'https://www.youtube.com/@deutschmitmarija',
    minutes: 15,
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'dw-langsam',
    title: 'DW — Langsam gesprochene Nachrichten',
    what: 'The day’s news read slowly, with a full transcript.',
    task: 'Listen once with the transcript hidden. Write down the three main stories, then check.',
    url: 'https://learngerman.dw.com/en/langsam-gesprochene-nachrichten/s-64723587',
    minutes: 12,
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'dw-top-thema',
    title: 'DW — Top-Thema mit Vokabeln',
    what: 'One news topic a week with audio, text and a vocabulary list.',
    task: 'Listen first, then read. Add three words from the list to your vocabulary.',
    url: 'https://learngerman.dw.com/en/top-thema/s-8031',
    minutes: 15,
    levels: ['B1', 'B2'],
  },
  {
    id: 'ard-audiothek',
    title: 'ARD Audiothek',
    what: 'Germany’s public radio library — podcasts, documentaries and audio drama.',
    task: 'Pick any ten-minute episode on a topic you already know about. Familiar content carries you.',
    url: 'https://www.ardaudiothek.de',
    minutes: 15,
    levels: ['B2', 'C1', 'C2'],
  },
  {
    id: 'tagesschau-100',
    title: 'tagesschau in 100 Sekunden',
    what: 'The day’s news in a hundred seconds, at full native speed.',
    task: 'Watch three times: for the gist, for the details, then to shadow the speaker out loud.',
    url: 'https://www.tagesschau.de/100sekunden',
    minutes: 8,
    levels: ['B2', 'C1', 'C2'],
  },
  {
    id: 'dlf-nova',
    title: 'Deutschlandfunk Nova',
    what: 'Public radio aimed at a younger audience — fast, current, unsimplified.',
    task: 'Listen to one segment without stopping. Then summarise it aloud in three sentences.',
    url: 'https://www.deutschlandfunknova.de',
    minutes: 15,
    levels: ['C1', 'C2'],
  },
  {
    id: 'goethe-uebungen',
    title: 'Goethe-Institut — Übungen',
    what: 'Free practice material from the Goethe-Institut, including listening.',
    task: 'Do one listening exercise for your level under exam conditions — no pausing.',
    url: 'https://www.goethe.de/de/spr/ueb.html',
    minutes: 20,
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  },
];

export function listeningResourcesFor(level: CEFRLevel): ListeningResource[] {
  return LISTENING_RESOURCES.filter((r) => r.levels.includes(level));
}

import type { CEFRLevel } from '../../types';

/**
 * The listening library: where to practise, and how.
 *
 * Two lists, deliberately kept apart.
 *
 * A SITE is a place with effectively unlimited material — Easy German has
 * thousands of videos, Nicos Weg has a hundred episodes. A TECHNIQUE is what you
 * do with it: listen for gist, hunt details, shadow the speaker, transcribe
 * three sentences. A day's activity is one of each.
 *
 * That pairing is what makes a long run possible without inventing links. Nine
 * sites and a dozen techniques is over a hundred distinct sessions — enough for
 * three months of daily practice — and every URL in here is one real, stable
 * page rather than a hundred guessed ones. It is also better training: varying
 * the technique is what actually builds listening, where re-watching the same
 * kind of clip does not.
 *
 * Only landing pages are linked — channels, series and course homes. A channel
 * outlives any single upload, and a dead link in a daily habit is worse than no
 * link at all.
 */

/** What a site offers, so a technique can be matched to it. */
export type ResourceFeature = 'subtitles' | 'transcript' | 'exercises' | 'youtube';

export interface ListeningResource {
  id: string;
  title: string;
  /** What the site is, in one line. */
  what: string;
  url: string;
  features: ResourceFeature[];
  levels: CEFRLevel[];
}

export const LISTENING_RESOURCES: ListeningResource[] = [
  // ── Structured courses ────────────────────────────────────────────────────
  {
    id: 'dw-nicos-weg',
    title: 'DW — Nicos Weg',
    what: 'A free video course with a story running through it, A1 to B1.',
    url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
    features: ['subtitles', 'exercises', 'transcript'],
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'dw-learngerman',
    title: 'DW — Deutsch lernen',
    what: 'Deutsche Welle’s free course hub, sorted by level.',
    url: 'https://learngerman.dw.com',
    features: ['exercises', 'transcript'],
    levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
  },
  {
    id: 'goethe-uebungen',
    title: 'Goethe-Institut — Übungen',
    what: 'Free practice material from the Goethe-Institut, including listening.',
    url: 'https://www.goethe.de/de/spr/ueb.html',
    features: ['exercises'],
    levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'dw-deutschlandlabor',
    title: 'DW — Das Deutschlandlabor',
    what: 'Short documentary clips about everyday life in Germany, with worksheets.',
    url: 'https://learngerman.dw.com/en/das-deutschlandlabor/s-32379',
    features: ['subtitles', 'exercises', 'transcript'],
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'dw-video-thema',
    title: 'DW — Video-Thema',
    what: 'A short report each week with subtitles, transcript and exercises.',
    url: 'https://learngerman.dw.com/en/video-thema/s-12165',
    features: ['subtitles', 'exercises', 'transcript'],
    levels: ['B1', 'B2', 'C1'],
  },
  {
    id: 'dw-top-thema',
    title: 'DW — Top-Thema mit Vokabeln',
    what: 'One news topic a week with audio, text and a vocabulary list.',
    url: 'https://learngerman.dw.com/en/top-thema/s-8031',
    features: ['transcript', 'exercises'],
    levels: ['B1', 'B2'],
  },

  // ── Teaching channels ─────────────────────────────────────────────────────
  {
    id: 'learn-german-anja',
    title: 'Learn German with Anja',
    what: 'Beginner explanations in slow German with heavy repetition.',
    url: 'https://www.youtube.com/@LearnGermanwithAnja',
    features: ['youtube', 'subtitles'],
    levels: ['A1', 'A2'],
  },
  {
    id: 'hallo-deutschschule',
    title: 'Hallo Deutschschule',
    what: 'Animated beginner stories and dialogues, spoken slowly.',
    url: 'https://www.youtube.com/@HalloDeutschschule',
    features: ['youtube', 'subtitles'],
    levels: ['A1', 'A2'],
  },
  {
    id: 'germanpod101',
    title: 'GermanPod101',
    what: 'Short dialogue lessons with the phrases broken down afterwards.',
    url: 'https://www.youtube.com/@GermanPod101',
    features: ['youtube', 'subtitles'],
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: '24h-deutsch',
    title: '24h Deutsch',
    what: 'Goethe-Institut’s YouTube series on everyday German, hosted in German.',
    url: 'https://www.youtube.com/@24hDeutsch',
    features: ['youtube', 'subtitles'],
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'lingoni-german',
    title: 'lingoni GERMAN',
    what: 'Level-tagged lessons and listening clips, all in German.',
    url: 'https://www.youtube.com/@lingoniGERMAN',
    features: ['youtube', 'subtitles'],
    levels: ['A1', 'A2', 'B1', 'B2'],
  },
  {
    id: 'deutsch-mit-marija',
    title: 'Deutsch mit Marija',
    what: 'Grammar and listening explained entirely in clear German.',
    url: 'https://www.youtube.com/@deutschmitmarija',
    features: ['youtube', 'subtitles'],
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'easy-german',
    title: 'Easy German',
    what: 'Street interviews with real people, subtitled in German and English.',
    url: 'https://www.youtube.com/@EasyGerman',
    features: ['youtube', 'subtitles'],
    levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
  },

  // ── Podcasts and audio ────────────────────────────────────────────────────
  {
    id: 'coffee-break-german',
    title: 'Coffee Break German',
    what: 'A podcast that builds from single words up to whole conversations.',
    url: 'https://coffeebreaklanguages.com/coffeebreakgerman/',
    features: ['transcript'],
    levels: ['A1', 'A2', 'B1'],
  },
  {
    id: 'slow-german',
    title: 'Slow German mit Annik Rubens',
    what: 'Short episodes about German life, spoken slowly and clearly.',
    url: 'https://slowgerman.com',
    features: ['transcript'],
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'ard-audiothek',
    title: 'ARD Audiothek',
    what: 'Germany’s public radio library — podcasts, documentaries and audio drama.',
    url: 'https://www.ardaudiothek.de',
    features: [],
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'dlf-nova',
    title: 'Deutschlandfunk Nova',
    what: 'Public radio for a younger audience — fast, current, unsimplified.',
    url: 'https://www.deutschlandfunknova.de',
    features: [],
    levels: ['B2', 'C1', 'C2'],
  },

  {
    id: 'dw-doku',
    title: 'DW Doku',
    what: 'Full-length documentaries in German on science, history and society.',
    url: 'https://www.youtube.com/@dwdoku',
    features: ['youtube', 'subtitles'],
    levels: ['B2', 'C1', 'C2'],
  },

  // ── News ──────────────────────────────────────────────────────────────────
  {
    id: 'logo-nachrichten',
    title: 'logo! — Nachrichten für Kinder',
    what: 'ZDF’s daily news for children: real events, simple language, clear speech.',
    url: 'https://www.zdf.de/kinder/logo',
    features: ['subtitles'],
    levels: ['A2', 'B1'],
  },
  {
    id: 'nachrichtenleicht',
    title: 'nachrichtenleicht',
    what: 'The week’s news in deliberately simple German, with audio and text.',
    url: 'https://www.nachrichtenleicht.de',
    features: ['transcript'],
    levels: ['A2', 'B1', 'B2'],
  },
  {
    id: 'dw-langsam',
    title: 'DW — Langsam gesprochene Nachrichten',
    what: 'The day’s news read slowly, with a full transcript.',
    url: 'https://learngerman.dw.com/en/langsam-gesprochene-nachrichten/s-64723587',
    features: ['transcript'],
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
  {
    id: 'zdfheute',
    title: 'ZDFheute Nachrichten',
    what: 'Full German news bulletins at native speed, uncut.',
    url: 'https://www.youtube.com/@ZDFheute',
    features: ['youtube', 'subtitles'],
    levels: ['B2', 'C1', 'C2'],
  },
  {
    id: 'tagesschau-100',
    title: 'tagesschau in 100 Sekunden',
    what: 'The day’s news in a hundred seconds, at full native speed.',
    url: 'https://www.tagesschau.de/100sekunden',
    features: [],
    levels: ['B1', 'B2', 'C1', 'C2'],
  },
];

/**
 * How to listen. Varying the technique is what builds the skill — replaying the
 * same kind of clip in the same way mostly rehearses what you can already do.
 */
export interface ListeningTechnique {
  id: string;
  /** Short name for the badge. */
  label: string;
  /** The instruction. */
  task: string;
  minutes: number;
  /** Only offered on sites that have these. Empty means it works anywhere. */
  needs: ResourceFeature[];
}

export const LISTENING_TECHNIQUES: ListeningTechnique[] = [
  {
    id: 'gist',
    label: 'Gist first',
    task: 'Listen straight through once without stopping. Then write one sentence saying what it was about. Do not aim to understand every word — aim to survive the whole thing.',
    minutes: 12,
    needs: [],
  },
  {
    id: 'details',
    label: 'Detail hunt',
    task: 'Listen for facts only: numbers, names, places, times. Write down five. Accuracy matters more than how many.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'words',
    label: 'Five new words',
    task: 'Note five words you did not know. For nouns write the article too, and add them to your vocabulary afterwards.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'shadow',
    label: 'Shadowing',
    task: 'Pick two minutes of it and speak along about a second behind the speaker, copying the rhythm. Your mouth learns what your ear already knows.',
    minutes: 12,
    needs: [],
  },
  {
    id: 'summary',
    label: 'Say it back',
    task: 'Listen once, then summarise it out loud in German in three sentences. Out loud, not in your head.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'delta',
    label: 'Second-listen delta',
    task: 'Listen twice. After the second time, write down what you caught only on the second pass — that gap is exactly what to work on.',
    minutes: 18,
    needs: [],
  },
  {
    id: 'predict',
    label: 'Predict and check',
    task: 'Pause every thirty seconds and say what you think comes next. Being wrong is fine; predicting is what pulls you into the meaning.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'verbs',
    label: 'Grammar hunt',
    task: 'Listen for one structure only — every verb in the Perfekt, or every separable verb. Note each one you hear.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'numbers',
    label: 'Numbers and dates',
    task: 'Write down every number, date and time you hear. German says the units before the tens, so this is where that habit gets built.',
    minutes: 12,
    needs: [],
  },
  {
    id: 'connectors',
    label: 'Follow the joins',
    task: 'Listen only for the linking words — deshalb, obwohl, trotzdem, weil, aber. Write down each one and what it joined. They carry the argument.',
    minutes: 15,
    needs: [],
  },
  {
    id: 'chunking',
    label: 'One chunk, five times',
    task: 'Take a single twenty-second stretch and replay it until every word is clear. Depth on a little beats a skim of a lot.',
    minutes: 12,
    needs: [],
  },
  {
    id: 'topic-guess',
    label: 'Guess before you listen',
    task: 'Read only the title. Write five words you expect to hear, then listen and see how many came up. Predicting primes the ear.',
    minutes: 12,
    needs: [],
  },
  {
    id: 'dictation',
    label: 'Dictation',
    task: 'Choose three sentences. Play each one repeatedly and write it down word for word, then check against the transcript.',
    minutes: 20,
    needs: ['transcript'],
  },
  {
    id: 'read-along',
    label: 'Read along',
    task: 'Listen once with nothing in front of you. Then listen again reading the transcript, and mark every place the sound differed from what you expected.',
    minutes: 18,
    needs: ['transcript'],
  },
  {
    id: 'no-subs',
    label: 'Subtitles off',
    task: 'Watch once with German subtitles, then again with them off. Note what fell apart the second time.',
    minutes: 15,
    needs: ['subtitles'],
  },
  {
    id: 'speed',
    label: 'Speed ladder',
    task: 'Play it at 0.75×, then at normal speed, then at 1.25×. Coming back down makes normal speed feel slow.',
    minutes: 15,
    needs: ['youtube'],
  },
  {
    id: 'exam-mode',
    label: 'Exam conditions',
    task: 'Read the questions first, then listen twice and answer — no pausing, no rewinding. This is how the real thing works.',
    minutes: 20,
    needs: ['exercises'],
  },
];

export function listeningResourcesFor(level: CEFRLevel): ListeningResource[] {
  return LISTENING_RESOURCES.filter((r) => r.levels.includes(level));
}

export function techniquesFor(resource: ListeningResource): ListeningTechnique[] {
  return LISTENING_TECHNIQUES.filter(
    (t) => t.needs.every((need) => resource.features.includes(need)),
  );
}

import type { DailyLibrary } from '../../lib/plan/dailyActivity';

/**
 * The reading library: real German texts, and what to do with them.
 *
 * Written German for learners is a solved problem — graded news, children's
 * news, magazines with glossaries and full literary archives are all free and
 * already exist. Writing more short texts in-app adds nothing an authentic one
 * does not do better, and authentic text is the thing an exam actually puts in
 * front of you.
 *
 * Same shape as the listening library: a SITE has effectively unlimited
 * material, a TECHNIQUE is what you do with it, and a day is one of each. Only
 * stable landing pages are linked, never individual articles, because an article
 * is gone in a week and a section front is not.
 */

export const READING_LIBRARY: DailyLibrary = {
  resources: [
    // ── Graded news ─────────────────────────────────────────────────────────
    {
      id: 'nachrichtenleicht-read',
      title: 'nachrichtenleicht',
      what: 'The week’s news written in deliberately simple German, with a word list.',
      url: 'https://www.nachrichtenleicht.de',
      features: ['glossary', 'transcript'],
      levels: ['A2', 'B1', 'B2'],
    },
    {
      id: 'logo-read',
      title: 'logo! — Nachrichten für Kinder',
      what: 'ZDF’s news for children: real events, short sentences, no jargon.',
      url: 'https://www.zdf.de/kinder/logo',
      features: [],
      levels: ['A2', 'B1'],
    },
    {
      id: 'dw-top-thema-read',
      title: 'DW — Top-Thema mit Vokabeln',
      what: 'One news story a week with the hard words explained underneath.',
      url: 'https://learngerman.dw.com/en/top-thema/s-8031',
      features: ['glossary', 'exercises', 'transcript'],
      levels: ['B1', 'B2'],
    },
    {
      id: 'dw-video-thema-read',
      title: 'DW — Video-Thema (Text)',
      what: 'The transcript of each weekly report, with vocabulary and exercises.',
      url: 'https://learngerman.dw.com/en/video-thema/s-12165',
      features: ['glossary', 'exercises', 'transcript'],
      levels: ['B1', 'B2', 'C1'],
    },

    // ── Learner platforms ───────────────────────────────────────────────────
    {
      id: 'dw-learngerman-read',
      title: 'DW — Deutsch lernen',
      what: 'Free reading exercises by level, with the answers checked for you.',
      url: 'https://learngerman.dw.com',
      features: ['exercises', 'glossary'],
      levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
    },
    {
      id: 'goethe-read',
      title: 'Goethe-Institut — Übungen',
      what: 'Free practice material by level, including exam-style reading.',
      url: 'https://www.goethe.de/de/spr/ueb.html',
      features: ['exercises'],
      levels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    },
    {
      id: 'lingua-de',
      title: 'Lingua.com — Deutsch',
      what: 'Short graded texts, each with comprehension questions and a PDF.',
      url: 'https://lingua.com/de/deutsch/lesen/',
      features: ['exercises'],
      levels: ['A1', 'A2', 'B1'],
    },
    {
      id: 'deutsch-perfekt',
      title: 'Deutsch perfekt',
      what: 'A magazine written for learners, level-tagged, with words glossed in the margin.',
      url: 'https://www.deutsch-perfekt.com',
      features: ['glossary'],
      levels: ['A2', 'B1', 'B2', 'C1'],
    },

    {
      id: 'schubert-verlag',
      title: 'Schubert-Verlag — Online-Übungen',
      what: 'Free reading and grammar exercises for every level, checked instantly.',
      url: 'https://www.schubert-verlag.de/aufgaben/',
      features: ['exercises'],
      levels: ['A1', 'A2', 'B1', 'B2', 'C1'],
    },
    {
      id: 'dw-deutschtrainer',
      title: 'DW — Deutschtrainer',
      what: 'Single words and short sentences with pictures — the gentlest way in.',
      url: 'https://learngerman.dw.com/en/deutschtrainer/s-32243',
      features: ['glossary'],
      levels: ['A1', 'A2'],
    },
    {
      id: 'dw-nicos-weg-read',
      title: 'DW — Nicos Weg (Dialoge lesen)',
      what: 'The course dialogues as text, with vocabulary and exercises.',
      url: 'https://learngerman.dw.com/en/nicos-weg/c-36519789',
      features: ['glossary', 'exercises', 'transcript'],
      levels: ['A1', 'A2', 'B1'],
    },

    // ── Everyday German ─────────────────────────────────────────────────────
    {
      id: 'wikipedia-einfach',
      title: 'Wikipedia auf Deutsch',
      what: 'Any topic you already know about, in German. Familiar content carries you.',
      url: 'https://de.wikipedia.org',
      features: [],
      levels: ['A2', 'B1', 'B2', 'C1', 'C2'],
    },
    {
      id: 'blinde-kuh',
      title: 'Blinde Kuh',
      what: 'A German search engine and article site written for children.',
      url: 'https://www.blinde-kuh.de',
      features: [],
      levels: ['A1', 'A2', 'B1'],
    },
    {
      id: 'hanisauland',
      title: 'HanisauLand — Lexikon',
      what: 'Politics and society explained for children, one short entry at a time.',
      url: 'https://www.hanisauland.de/wissen/lexikon',
      features: ['glossary'],
      levels: ['A2', 'B1'],
    },

    // ── Authentic press ─────────────────────────────────────────────────────
    {
      id: 'tagesschau-read',
      title: 'tagesschau.de',
      what: 'Germany’s main news site, unsimplified.',
      url: 'https://www.tagesschau.de',
      features: [],
      levels: ['B1', 'B2', 'C1', 'C2'],
    },
    {
      id: 'zeit-online',
      title: 'ZEIT ONLINE',
      what: 'Long-form journalism and comment — dense, argued, demanding.',
      url: 'https://www.zeit.de',
      features: [],
      levels: ['B2', 'C1', 'C2'],
    },
    {
      id: 'spiegel',
      title: 'DER SPIEGEL',
      what: 'News and reporting at full native register.',
      url: 'https://www.spiegel.de',
      features: [],
      levels: ['B2', 'C1', 'C2'],
    },
    {
      id: 'projekt-gutenberg',
      title: 'Projekt Gutenberg-DE',
      what: 'Free German literature out of copyright — stories, novels, fairy tales.',
      url: 'https://www.projekt-gutenberg.org',
      features: [],
      levels: ['B1', 'B2', 'C1', 'C2'],
    },
    {
      id: 'grimm-maerchen',
      title: 'Grimms Märchen',
      what: 'Fairy tales you already know the plot of, in the original German.',
      url: 'https://www.grimmstories.com/de/grimm_maerchen/list',
      features: [],
      levels: ['A2', 'B1', 'B2'],
    },
    {
      id: 'deutschlandfunk-read',
      title: 'Deutschlandfunk',
      what: 'Public radio’s written reporting — careful, formal, demanding.',
      url: 'https://www.deutschlandfunk.de',
      features: [],
      levels: ['B2', 'C1', 'C2'],
    },
    {
      id: 'faz',
      title: 'Frankfurter Allgemeine',
      what: 'One of Germany’s heavyweight dailies. Long sentences, high register.',
      url: 'https://www.faz.net',
      features: [],
      levels: ['C1', 'C2'],
    },
  ],

  techniques: [
    {
      id: 'skim',
      label: 'Skim for the point',
      task: 'Read the headline and first paragraph only, then say in one sentence what the text is about. Then read the rest and check whether you were right.',
      minutes: 12,
      needs: [],
    },
    {
      id: 'scan',
      label: 'Scan for facts',
      task: 'Do not read it properly. Hunt for five specific facts — numbers, names, dates, places — and write them down. This is the exam skill.',
      minutes: 12,
      needs: [],
    },
    {
      id: 'no-dictionary',
      label: 'No dictionary',
      task: 'Read one text end to end without looking anything up. Underline unknown words but keep going. Guessing from context is the skill being trained.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'five-words',
      label: 'Five new words',
      task: 'Note five new words with their article and plural, then write one sentence of your own with each.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'retell',
      label: 'Retell it',
      task: 'Read it, put it away, and say the whole thing back in German in four or five sentences. Out loud.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'connectors-read',
      label: 'Follow the argument',
      task: 'Mark every connector — deshalb, obwohl, allerdings, dennoch — and note what each one joins. They carry the writer’s logic.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'verb-shapes',
      label: 'Verb hunt',
      task: 'Find every verb in the Perfekt, or every passive, or every separable verb. One structure only, all the way through.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'sentence-surgery',
      label: 'Take one sentence apart',
      task: 'Pick the longest sentence in the text. Find the main verb, the subject, and every subordinate clause. Long German sentences are assembled, not tangled.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'read-aloud',
      label: 'Read it aloud',
      task: 'Read two paragraphs out loud. Where you stumble is usually where you did not understand the structure.',
      minutes: 12,
      needs: [],
    },
    {
      id: 'predict-read',
      label: 'Headline first',
      task: 'Read only the headline. Write three things you expect the text to say, then read and see how many appeared.',
      minutes: 12,
      needs: [],
    },
    {
      id: 'chunk-read',
      label: 'One paragraph, five times',
      task: 'Take a single paragraph and reread it until it flows without effort. Depth on a little beats a skim of a lot.',
      minutes: 12,
      needs: [],
    },
    {
      id: 'self-quiz',
      label: 'Question yourself',
      task: 'Write three questions about the text as if you were setting the exam. Put it away for ten minutes, then answer them.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'summary-write',
      label: 'Thirty words',
      task: 'Write a summary of exactly thirty words in German. The constraint forces you to decide what actually matters.',
      minutes: 15,
      needs: [],
    },
    {
      id: 'glossary-first',
      label: 'Words first',
      task: 'Read the vocabulary list before the text, then read the text once without stopping. Front-loading the words changes how much you get.',
      minutes: 15,
      needs: ['glossary'],
    },
    {
      id: 'exam-read',
      label: 'Exam conditions',
      task: 'Read the questions first, then the text once, and answer without going back. Time yourself.',
      minutes: 20,
      needs: ['exercises'],
    },
    {
      id: 'translate-back',
      label: 'Translate back',
      task: 'Translate one short paragraph into English, wait an hour, then put it back into German and compare with the original.',
      minutes: 20,
      needs: ['transcript'],
    },
  ],
};

import type { LearningChapter } from '../../data/learn';
import type { PronunciationItem } from '../../data/pronunciationWords';

const PRONUNCIATION_LIBRARY: Array<{
  match: string[];
  items: PronunciationItem[];
}> = [
  {
    match: ['ich', 'ch'],
    items: [
      { word: 'ich', pronunciation: 'ikh', translation: 'I' },
      { word: 'nicht', pronunciation: 'nikht', translation: 'not' },
      { word: 'gleich', pronunciation: 'glykh', translation: 'soon / same' },
      { word: 'machen', pronunciation: 'MA-khen', translation: 'to do / make' },
    ],
  },
  {
    match: ['ei', 'ie'],
    items: [
      { word: 'mein', pronunciation: 'mine', translation: 'my' },
      { word: 'nein', pronunciation: 'nine', translation: 'no' },
      { word: 'Sie', pronunciation: 'zee', translation: 'you formal / she' },
      { word: 'Wiedersehen', pronunciation: 'VEE-der-zay-en', translation: 'seeing again' },
    ],
  },
  {
    match: ['w sound', 'question', 'w-questions'],
    items: [
      { word: 'Woher kommen Sie?', pronunciation: 'vo-HAIR KOM-en zee', translation: 'Where are you from?' },
      { word: 'Wie heissen Sie?', pronunciation: 'vee HY-sen zee', translation: 'What is your name?' },
      { word: 'Was machen Sie?', pronunciation: 'vas MA-khen zee', translation: 'What are you doing?' },
    ],
  },
  {
    match: ['sch', 'st/sp'],
    items: [
      { word: 'Schwester', pronunciation: 'SHVES-ter', translation: 'sister' },
      { word: 'sprechen', pronunciation: 'SHPRE-khen', translation: 'to speak' },
      { word: 'Strasse', pronunciation: 'SHTRA-seh', translation: 'street' },
      { word: 'Tschuess', pronunciation: 'chuess', translation: 'bye' },
    ],
  },
  {
    match: ['number', 'z', 'zw'],
    items: [
      { word: 'zwei', pronunciation: 'tsvy', translation: 'two' },
      { word: 'zehn', pronunciation: 'tsayn', translation: 'ten' },
      { word: 'zwanzig', pronunciation: 'TSVAN-tsikh', translation: 'twenty' },
      { word: 'sechs', pronunciation: 'zeks', translation: 'six' },
    ],
  },
  {
    match: ['moechte', 'oe', 'ue'],
    items: [
      { word: 'ich moechte', pronunciation: 'ikh MOEKH-teh', translation: 'I would like' },
      { word: 'fuer', pronunciation: 'fuer', translation: 'for' },
      { word: 'Buero', pronunciation: 'BUE-ro', translation: 'office' },
      { word: 'schoen', pronunciation: 'shern', translation: 'beautiful / nice' },
    ],
  },
  {
    match: ['verb endings', 'separable'],
    items: [
      { word: 'ich lerne', pronunciation: 'ikh LAIR-neh', translation: 'I learn' },
      { word: 'du lernst', pronunciation: 'doo lairnst', translation: 'you learn' },
      { word: 'ich stehe auf', pronunciation: 'ikh SHTAY-eh owf', translation: 'I get up' },
      { word: 'ich kaufe ein', pronunciation: 'ikh KOW-feh ine', translation: 'I shop' },
    ],
  },
  {
    match: ['links', 'rechts', 'direction'],
    items: [
      { word: 'links', pronunciation: 'links', translation: 'left' },
      { word: 'rechts', pronunciation: 'rekhts', translation: 'right' },
      { word: 'geradeaus', pronunciation: 'geh-RAH-deh-ows', translation: 'straight ahead' },
      { word: 'Bahnhof', pronunciation: 'BAHN-hof', translation: 'train station' },
    ],
  },
  {
    match: ['wohn', 'wohnung', 'ng'],
    items: [
      { word: 'Wohnung', pronunciation: 'VOH-noong', translation: 'apartment' },
      { word: 'wohnen', pronunciation: 'VOH-nen', translation: 'to live' },
      { word: 'Anmeldung', pronunciation: 'AN-mel-doong', translation: 'registration' },
    ],
  },
  {
    match: ['arzt', 'schmerz', 'health'],
    items: [
      { word: 'Arzt', pronunciation: 'artst', translation: 'doctor' },
      { word: 'Schmerz', pronunciation: 'shmerts', translation: 'pain' },
      { word: 'Termin', pronunciation: 'ter-MEEN', translation: 'appointment' },
      { word: 'Krankenhaus', pronunciation: 'KRAN-ken-hows', translation: 'hospital' },
    ],
  },
  {
    match: ['wollen', 'wohnen', 'office'],
    items: [
      { word: 'wollen', pronunciation: 'VOL-en', translation: 'to want' },
      { word: 'wohnen', pronunciation: 'VOH-nen', translation: 'to live' },
      { word: 'Kollege', pronunciation: 'ko-LAY-geh', translation: 'colleague' },
      { word: 'Pause', pronunciation: 'POW-zeh', translation: 'break' },
    ],
  },
  {
    match: ['official', 'compound', 'behoerde'],
    items: [
      { word: 'Auslaenderbehoerde', pronunciation: 'OWS-len-der-beh-HOER-deh', translation: 'foreigners office' },
      { word: 'Formular', pronunciation: 'for-moo-LAHR', translation: 'form' },
      { word: 'Anmeldung', pronunciation: 'AN-mel-doong', translation: 'registration' },
      { word: 'Bitte warten Sie kurz.', pronunciation: 'BIT-teh VAR-ten zee koorts', translation: 'Please wait a moment.' },
    ],
  },
];

function uniqueItems(items: PronunciationItem[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.word.toLocaleLowerCase('de-DE');
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

export function buildChapterPronunciationItems(chapter: LearningChapter): PronunciationItem[] {
  const focus = chapter.pronunciationFocus.join(' ').toLocaleLowerCase('de-DE');
  const focusItems = PRONUNCIATION_LIBRARY
    .filter((entry) => entry.match.some((term) => focus.includes(term)))
    .flatMap((entry) => entry.items);

  const themeItems = chapter.vocabThemes.map((theme) => ({
    word: theme,
    pronunciation: theme,
    translation: 'chapter vocabulary theme',
  }));

  return uniqueItems([...focusItems, ...themeItems]).slice(0, 12);
}

export function buildChapterListeningLines(chapter: LearningChapter): string[] {
  const script = chapter.listeningPrompt.script;
  if (script) {
    return script.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()).filter(Boolean) ?? [script];
  }
  return uniqueItems(
    [
      { word: chapter.listeningPrompt.task, pronunciation: '', translation: '' },
      ...chapter.vocabThemes.slice(0, 5).map((theme) => ({ word: `Thema: ${theme}`, pronunciation: '', translation: '' })),
    ],
  ).map((item) => item.word);
}

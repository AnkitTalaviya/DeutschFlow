/**
 * A deliberately crude German stemmer, used to match a word as it appears in a
 * sentence against the headword as it is stored in a deck.
 *
 * It is not trying to be linguistically right. It is trying to be *identical*
 * on both sides: the build script that writes the word index and the runtime
 * that queries it both call this, so the only property that actually matters is
 * that `stem('gefahren')` and `stem('fahren')` agree. If this file changes, the
 * index has to be rebuilt — that is why there is exactly one copy of it.
 *
 * Two keys are produced per word on purpose:
 *   · `norm` — lower-cased, umlauts intact. Exact, high precision.
 *   · `stem` — folded and clipped. Lossy, used only when `norm` misses.
 *
 * Looking up in that order keeps "der See" and "die See" apart when the exact
 * form is present, while still catching Regens → Regen and gekauft → kaufen.
 */

/** Umlauts folded, ß expanded. Loses information, so only used for the fallback key. */
export function fold(word: string): string {
  return word
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ß/g, 'ss');
}

/** Lower-cased, umlauts intact. The precise key. */
export function norm(word: string): string {
  return word.toLowerCase();
}

/**
 * Longest first, so -ungen is taken before -en. Every strip leaves at least
 * MIN_STEM characters, which is what stops "Arzt" from becoming "Arz" and
 * "Rat" from becoming "Ra".
 */
const SUFFIXES = [
  'ungen', 'heiten', 'keiten', 'schaft', 'innen', 'enden', 'ender',
  'este', 'sten', 'ung', 'ern', 'end', 'est', 'em', 'en', 'er', 'es', 'et',
  'st', 'te', 'n', 'e', 's', 't',
].sort((a, b) => b.length - a.length);

const MIN_STEM = 4;

/**
 * The lossy key. Strips a participle ge- and one inflectional ending.
 *
 * Only one ending is removed: stripping repeatedly turns half the dictionary
 * into the same three letters, and this is a matching key, not a lemma.
 */
export function stem(word: string): string {
  let w = fold(word);

  // gekauft → kauft, gefahren → fahren. Guarded on length so "gegen" and
  // "gern" survive intact.
  if (/^ge[a-z]{4,}/.test(w)) w = w.slice(2);

  for (const suffix of SUFFIXES) {
    if (w.length - suffix.length >= MIN_STEM && w.endsWith(suffix)) {
      return w.slice(0, -suffix.length);
    }
  }
  return w;
}

/** German word tokens. Drops punctuation, digits and anything under 2 letters. */
export function tokenize(text: string): string[] {
  return text.match(/[A-Za-zÄÖÜäöüßẞ]{2,}/g) ?? [];
}

/**
 * Function words carry no topical signal, so they must never suggest a deck.
 * A sentence is mostly these, and without the list every query ranks whatever
 * deck happens to be the largest.
 */
export const STOPWORDS = new Set([
  'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'man', 'mich', 'dich', 'uns', 'euch',
  'sich', 'mir', 'dir', 'ihm', 'ihnen', 'ihn', 'wer', 'was', 'wem', 'wen',
  'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner', 'nicht', 'nichts',
  'und', 'oder', 'aber', 'denn', 'sondern', 'auch', 'noch', 'schon', 'nur', 'sehr',
  'mehr', 'viel', 'viele', 'wenig', 'alle', 'alles', 'jeder', 'jede', 'jeden', 'etwas',
  'ist', 'sind', 'war', 'waren', 'bin', 'bist', 'seid', 'sein', 'gewesen',
  'hat', 'habe', 'haben', 'hast', 'habt', 'hatte', 'hatten', 'gehabt',
  'wird', 'werden', 'wirst', 'wurde', 'wurden', 'worden',
  'als', 'wie', 'dann', 'wenn', 'dass', 'weil', 'ob', 'damit', 'obwohl',
  'zu', 'von', 'mit', 'bei', 'nach', 'aus', 'vor', 'für', 'auf', 'in', 'an', 'um',
  'am', 'im', 'zum', 'zur', 'beim', 'vom', 'ins', 'ans', 'aufs', 'durch', 'ohne', 'gegen',
  'mein', 'dein', 'seine', 'ihre', 'unser', 'euer', 'meine', 'meinen', 'seinen',
  'hier', 'dort', 'da', 'so', 'ja', 'nein', 'doch', 'mal', 'schon', 'immer', 'nie',
  'heute', 'gestern', 'morgen', 'jetzt', 'gleich', 'bitte', 'danke',
  // Closed-class words the grammar rules already report. Listing them again as
  // "vocabulary to study" is noise: nobody needs a flashcard for "trotz" after
  // being told the sentence uses a genitive preposition.
  'hätte', 'hättest', 'hätten', 'hättet', 'wäre', 'wärst', 'wären', 'wärt',
  'würde', 'würdest', 'würden', 'würdet', 'könnte', 'könnten', 'müsste', 'müssten',
  'dürfte', 'dürften', 'sollte', 'sollten', 'wollte', 'wollten',
  'muss', 'musst', 'müssen', 'müsst', 'kann', 'kannst', 'können', 'könnt',
  'darf', 'darfst', 'dürfen', 'dürft', 'soll', 'sollst', 'sollen', 'sollt',
  'will', 'willst', 'wollen', 'wollt', 'mag', 'magst', 'mögen', 'möchte', 'möchten',
  'trotz', 'wegen', 'während', 'statt', 'anstatt', 'innerhalb', 'außerhalb',
  'aufgrund', 'seit', 'gegenüber', 'außer', 'entlang', 'bis', 'über', 'unter',
  'hinter', 'neben', 'zwischen', 'obwohl', 'bevor', 'nachdem', 'falls', 'sobald',
  'solange', 'seitdem', 'sodass', 'indem', 'sondern', 'damit', 'welche', 'welcher',
]);

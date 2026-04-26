import { CommonMistake } from '../../../types/grammar';

export const a1CommonMistakes: CommonMistake[] = [
  {
    id: 'cm-1', topicId: 'a1-sentence-basics',
    wrongSentence: 'Ich bin lernen Deutsch.', correctSentence: 'Ich lerne Deutsch.',
    explanation: 'German does not have a present continuous tense ("am learning"). Just use the simple present.'
  },
  {
    id: 'cm-2', topicId: 'a1-v2-rule',
    wrongSentence: 'Heute ich spiele Fußball.', correctSentence: 'Heute spiele ich Fußball.',
    explanation: 'The verb must always be in position 2. If you start with a time word, the subject must go after the verb.'
  },
  {
    id: 'cm-3', topicId: 'a1-negation-kein',
    wrongSentence: 'Ich habe nicht Zeit.', correctSentence: 'Ich habe keine Zeit.',
    explanation: 'Use "kein/keine" to negate nouns that have no article or an indefinite article. "nicht" is for verbs and adjectives.'
  },
  {
    id: 'cm-4', topicId: 'a1-personal-pronouns',
    wrongSentence: 'Das Mädchen ist nett. Sie ist klug.', correctSentence: 'Das Mädchen ist nett. Es ist klug.',
    explanation: 'Pronouns match the grammatical gender of the noun. "das Mädchen" is neuter, so the pronoun is "es".'
  },
  {
    id: 'cm-5', topicId: 'a1-formal-informal-you',
    wrongSentence: 'Wie heißen sie?', correctSentence: 'Wie heißen Sie?',
    explanation: 'The formal "You" must be capitalized. Lowercase "sie" means "they" (or "she").'
  },
  {
    id: 'cm-6', topicId: 'a1-noun-capitalization',
    wrongSentence: 'mein auto ist blau.', correctSentence: 'Mein Auto ist blau.',
    explanation: 'ALL nouns must be capitalized in German. "Auto" is a noun.'
  },
  {
    id: 'cm-7', topicId: 'a1-accusative-case',
    wrongSentence: 'Der Mann isst der Apfel.', correctSentence: 'Der Mann isst den Apfel.',
    explanation: 'The apple is the direct object receiving the action, so its masculine article changes to accusative "den".'
  },
  {
    id: 'cm-8', topicId: 'a1-dative-case-intro',
    wrongSentence: 'Ich helfe dich.', correctSentence: 'Ich helfe dir.',
    explanation: 'The verb "helfen" always requires the dative case, not the accusative.'
  },
  {
    id: 'cm-9', topicId: 'a1-sein-haben-werden',
    wrongSentence: 'Ich bin 20 Jahre.', correctSentence: 'Ich bin 20 Jahre alt.',
    explanation: 'When stating age, you must include "alt" (old) at the end, or just say "Ich bin 20".'
  },
  {
    id: 'cm-10', topicId: 'a1-sein-haben-werden',
    wrongSentence: 'Ich bin hungrig / Ich habe kalt.', correctSentence: 'Ich habe Hunger / Mir ist kalt.',
    explanation: 'German uses "to have" for hunger/thirst (Ich habe Hunger) and "to me is" for temperature (Mir ist kalt).'
  },
  {
    id: 'cm-11', topicId: 'a1-separable-verbs',
    wrongSentence: 'Ich aufstehe um 7 Uhr.', correctSentence: 'Ich stehe um 7 Uhr auf.',
    explanation: 'Separable verbs must split in a main clause, with the prefix going to the very end of the sentence.'
  },
  {
    id: 'cm-12', topicId: 'a1-verb-placement-modals',
    wrongSentence: 'Ich muss gehen nach Hause.', correctSentence: 'Ich muss nach Hause gehen.',
    explanation: 'With modal verbs, the main verb (gehen) must wait until the absolute end of the sentence.'
  },
  {
    id: 'cm-13', topicId: 'a1-verb-gern',
    wrongSentence: 'Ich mag schwimmen.', correctSentence: 'Ich schwimme gern.',
    explanation: 'To express liking an activity, use the verb + "gern" instead of the verb "mögen".'
  },
  {
    id: 'cm-14', topicId: 'a1-perfekt-intro',
    wrongSentence: 'Ich spielte gestern Fußball.', correctSentence: 'Ich habe gestern Fußball gespielt.',
    explanation: 'In spoken German, always use the Perfekt tense, not the Präteritum (unless for sein/haben/modals).'
  },
  {
    id: 'cm-15', topicId: 'a1-perfekt-sein',
    wrongSentence: 'Ich habe nach Berlin gefahren.', correctSentence: 'Ich bin nach Berlin gefahren.',
    explanation: 'Verbs of motion from A to B (like fahren, gehen) use "sein" (bin) as the helper verb, not "haben".'
  },
  {
    id: 'cm-16', topicId: 'a1-past-participle-basics',
    wrongSentence: 'Ich habe das Buch gelesst.', correctSentence: 'Ich habe das Buch gelesen.',
    explanation: 'Irregular verbs end in -en and often change their vowels in the past participle.'
  },
  {
    id: 'cm-17', topicId: 'a1-adjectives-predicate',
    wrongSentence: 'Das Auto ist schnelles.', correctSentence: 'Das Auto ist schnell.',
    explanation: 'Adjectives that come after "sein" (predicate) do not take any endings.'
  },
  {
    id: 'cm-18', topicId: 'a1-comparatives',
    wrongSentence: 'Er ist größer wie ich.', correctSentence: 'Er ist größer als ich.',
    explanation: 'Use "als" for comparisons (than), not "wie" (as).'
  },
  {
    id: 'cm-19', topicId: 'a1-prepositions-accusative',
    wrongSentence: 'Das ist für dir.', correctSentence: 'Das ist für dich.',
    explanation: '"für" is an accusative preposition, so it must be followed by "dich", not the dative "dir".'
  },
  {
    id: 'cm-20', topicId: 'a1-prepositions-dative',
    wrongSentence: 'Ich gehe zu der Arzt.', correctSentence: 'Ich gehe zum Arzt.',
    explanation: '"zu" takes Dative. der Arzt (masculine) -> dem Arzt. zu + dem contracts to zum.'
  },
  {
    id: 'cm-21', topicId: 'a1-location-vs-direction',
    wrongSentence: 'Ich bin in den Supermarkt.', correctSentence: 'Ich bin im (in dem) Supermarkt.',
    explanation: '"in" is a two-way prep. Location (Wo) takes Dative (im). Direction (Wohin) takes Accusative (in den).'
  },
  {
    id: 'cm-22', topicId: 'a1-tmp-word-order',
    wrongSentence: 'Ich fahre nach Berlin heute.', correctSentence: 'Ich fahre heute nach Berlin.',
    explanation: 'Time comes before Place in German (TMP: Time, Manner, Place).'
  },
  {
    id: 'cm-23', topicId: 'a1-address-nationality-profession',
    wrongSentence: 'Ich bin ein Lehrer.', correctSentence: 'Ich bin Lehrer.',
    explanation: 'Never use "ein" or "eine" when stating a profession or nationality.'
  },
  {
    id: 'cm-24', topicId: 'a1-asking-politely',
    wrongSentence: 'Ich will einen Kaffee.', correctSentence: 'Ich hätte gern einen Kaffee.',
    explanation: '"Ich will" is very demanding. Use "Ich hätte gern" or "Ich möchte" to be polite.'
  },
  {
    id: 'cm-25', topicId: 'a1-es-gibt',
    wrongSentence: 'Da sind viele Leute.', correctSentence: 'Es gibt viele Leute.',
    explanation: 'To say "there are" in a general sense of existence, use "Es gibt", not a direct translation of "there are".'
  }
];

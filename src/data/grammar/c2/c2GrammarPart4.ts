import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart4: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-passive-style-alternatives',
    category: 'Passive Voice',
    title: 'Advanced Passive and Stylistic Alternatives',
    shortDescription: 'Choose between passive, active, man, sich lassen, sein zu, and bekommen-passive by stylistic effect.',
    whyItMatters: 'C2 writers understand that passive is not just a form; it changes agency, tone, responsibility, and focus.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-passive-advanced'],
    tags: ['passive', 'bureaucratic', 'formal', 'style', 'agency'],
    overview: 'Advanced passive choice depends on what you want to foreground: the process, result, recipient, obligation, possibility, or actor.',
    coreRule: 'Use passive when the process or result matters more than the actor; use active or alternatives when responsibility should be clear.',
    detailedExplanation: [
      'Vorgangspassiv foregrounds the process: Der Antrag wird geprüft.',
      'Zustandspassiv foregrounds the result: Der Antrag ist geprüft.',
      'Sein + zu + infinitive sounds official and expresses necessity or possibility.',
      'Sich lassen + infinitive sounds natural for feasibility: Das lässt sich erklären.',
      'C2 style often replaces bureaucratic passive with active wording when accountability matters.'
    ],
    structurePatterns: [
      'Process: Der Vertrag wird geprüft.',
      'Result: Der Vertrag ist geprüft.',
      'Obligation: Die Frist ist einzuhalten.',
      'Possibility: Das Problem lässt sich lösen.',
      'Recipient: Sie bekam die Entscheidung zugeschickt.'
    ],
    memoryTips: [
      'Passive hides or backgrounds the actor.',
      'If responsibility matters, name the actor.',
      'Official tone is useful, but not always honest or clear.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Entscheidung wurde getroffen worden.',
        whyWrong: 'This mixes passive tenses incorrectly.',
        correctForm: 'Die Entscheidung wurde getroffen. OR: Die Entscheidung ist getroffen worden.'
      },
      {
        mistake: 'Die Frist ist zu halten.',
        whyWrong: 'The fixed formal structure uses einhalten for deadlines.',
        correctForm: 'Die Frist ist einzuhalten.'
      },
      {
        mistake: 'Using passive to avoid saying who failed.',
        whyWrong: 'In complaints or analysis, hidden agency can weaken clarity.',
        correctForm: 'Name the responsible office when responsibility matters.'
      }
    ],
    examples: [
      { german: 'Der Antrag wird derzeit geprüft.', english: 'The application is currently being reviewed.' },
      { german: 'Der Antrag ist geprüft; eine Entscheidung steht jedoch noch aus.', english: 'The application has been reviewed; however, a decision is still pending.' },
      { german: 'Die Frist ist aus rechtlichen Gründen einzuhalten.', english: 'The deadline must be observed for legal reasons.' },
      { german: 'Die Ursache lässt sich anhand der Unterlagen nachvollziehen.', english: 'The cause can be traced using the documents.' },
      { german: 'Die Kundin bekam die neuen Vertragsbedingungen schriftlich mitgeteilt.', english: 'The customer was informed of the new contractual terms in writing.' },
      { german: 'Statt zu schreiben, dass Fehler gemacht wurden, sollte benannt werden, wer verantwortlich war.', english: 'Instead of writing that mistakes were made, it should be stated who was responsible.' },
      { german: 'In offiziellen Schreiben wirkt das Passiv oft neutraler als eine direkte Schuldzuweisung.', english: 'In official letters, passive often sounds more neutral than direct blame.' },
      { german: 'Der Schaden wurde nicht durch unsachgemäße Nutzung, sondern durch einen Materialfehler verursacht.', english: 'The damage was not caused by improper use, but by a material defect.' },
      { german: 'Eine Rückerstattung kann erst nach Abschluss der Prüfung veranlasst werden.', english: 'A refund can only be initiated after the review has been completed.' },
      { german: 'Diese Formulierung verschleiert, dass die Verwaltung zu spät reagiert hat.', english: 'This wording obscures the fact that the administration reacted too late.' }
    ],
    quickSummary: [
      'Passive changes focus and agency.',
      'Zustandspassiv is result, Vorgangspassiv is process.',
      'Sein zu and sich lassen are useful alternatives.',
      'Clarity sometimes requires active voice.'
    ],
    relatedTopics: ['c2-bureaucratic-german', 'c2-nominalization-verbal-style', 'c2-error-correction-patterns']
  }),
  createC2Topic({
    id: 'c2-nominalization-verbal-style',
    category: 'Nominalization',
    title: 'Nominalization vs. Verbal Style',
    shortDescription: 'Transform clauses into formal noun phrases and rewrite heavy nominal style into clear German.',
    whyItMatters: 'C2 users can handle dense nominal German, but they also know how to simplify it without losing precision.',
    difficulty: 'hard',
    estimatedMinutes: 47,
    prerequisites: ['c1-nominal-style', 'c1-advanced-prepositions'],
    tags: ['nominalization', 'formal', 'plain German', 'editing', 'academic'],
    overview: 'Nominalization compresses information and creates formal tone. Verbal style makes actions, actors, and sequence clearer.',
    coreRule: 'Use nominalization for compression and abstraction, but use verbal clauses when action, responsibility, or readability matters.',
    detailedExplanation: [
      'German formal writing often turns verbs into nouns: prüfen -> Prüfung, durchführen -> Durchführung.',
      'Genitive chains compress relations but can become hard to read.',
      'Prepositions like aufgrund, infolge, angesichts, im Rahmen, unter Berücksichtigung work with nominal structures.',
      'Plain-language rewriting turns hidden actions back into verbs.',
      'C2 editing means balancing professional density with reader-friendly clarity.'
    ],
    structurePatterns: [
      'Clause: Weil die Kosten steigen, ...',
      'Nominal: Aufgrund steigender Kosten ...',
      'Heavy: Die Durchführung der Prüfung der Unterlagen ...',
      'Clear: Die Unterlagen werden geprüft; deshalb ...',
      'Plain rewrite: Wer macht was bis wann?'
    ],
    memoryTips: [
      'Every nominalization hides a verb.',
      'Genitive chains should not become puzzles.',
      'Use verbal style when you want accountability.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Durchführung der Prüfung der Einreichung der Nachweise erfolgt.',
        whyWrong: 'The sentence is noun-heavy and nearly unreadable.',
        correctForm: 'Die Nachweise werden geprüft, sobald sie eingereicht wurden.'
      },
      {
        mistake: 'Aufgrund dass die Kosten steigen, ...',
        whyWrong: 'Aufgrund requires a noun phrase, not a dass-clause.',
        correctForm: 'Aufgrund steigender Kosten ... OR: Weil die Kosten steigen, ...'
      },
      {
        mistake: 'Avoiding all nominalization.',
        whyWrong: 'Some formal contexts require concise abstract nouns.',
        correctForm: 'Use nominalization selectively for processes, results, and categories.'
      }
    ],
    examples: [
      { german: 'Aufgrund steigender Kosten muss die Finanzierung neu bewertet werden.', english: 'Due to rising costs, financing must be reassessed.' },
      { german: 'Weil die Kosten steigen, müssen wir die Finanzierung neu bewerten.', english: 'Because costs are rising, we must reassess financing.' },
      { german: 'Die Umsetzung der Maßnahme erfordert eine enge Abstimmung zwischen den beteiligten Stellen.', english: 'Implementing the measure requires close coordination among the offices involved.' },
      { german: 'Wenn mehrere Stellen eng zusammenarbeiten, lässt sich die Maßnahme leichter umsetzen.', english: 'If several offices work closely together, the measure can be implemented more easily.' },
      { german: 'Unter Berücksichtigung der sozialen Folgen erscheint eine schrittweise Einführung sinnvoll.', english: 'Taking the social consequences into account, gradual introduction appears sensible.' },
      { german: 'Die Prüfung der Unterlagen kann mehrere Wochen in Anspruch nehmen.', english: 'The review of the documents may take several weeks.' },
      { german: 'Sobald die Unterlagen geprüft wurden, erhalten Sie eine Rückmeldung.', english: 'Once the documents have been reviewed, you will receive a response.' },
      { german: 'Die Ablehnung des Antrags wurde nicht ausreichend begründet.', english: 'The rejection of the application was not sufficiently justified.' },
      { german: 'Warum der Antrag abgelehnt wurde, wurde nicht ausreichend erklärt.', english: 'Why the application was rejected was not sufficiently explained.' },
      { german: 'Nominalstil wirkt professionell, solange er die Verantwortung nicht verschleiert.', english: 'Nominal style sounds professional as long as it does not obscure responsibility.' }
    ],
    quickSummary: [
      'Nominal style compresses and formalizes.',
      'Verbal style clarifies action and responsibility.',
      'Prepositions often enable nominal compression.',
      'C2 editing moves both directions.'
    ],
    relatedTopics: ['c2-bureaucratic-german', 'c2-reformulation-skills', 'c2-passive-style-alternatives']
  }),
  createC2Topic({
    id: 'c2-idiomatic-collocations',
    category: 'Collocations',
    title: 'Idiomatic Collocations for C2 Precision',
    shortDescription: 'Use high-level fixed verb-noun combinations naturally in professional and academic contexts.',
    whyItMatters: 'Native-like German depends heavily on collocation: Verantwortung übernehmen, Maßnahmen ergreifen, Kritik üben, Stellung nehmen.',
    difficulty: 'medium',
    estimatedMinutes: 41,
    prerequisites: ['c1-verb-noun-collocations'],
    tags: ['collocations', 'idiomaticity', 'professional', 'academic', 'precision'],
    overview: 'C2 collocations let you express institutional action, evaluation, responsibility, and argumentation without literal translation.',
    coreRule: 'Learn collocations as units because the verb is often not predictable from English.',
    detailedExplanation: [
      'German often uses fixed noun-verb combinations where English might use a single verb.',
      'Collocations carry register: einen Antrag stellen is neutral-formal; zur Kenntnis nehmen is official; in Kauf nehmen is evaluative.',
      'Wrong collocations sound more foreign than wrong vocabulary choice alone.',
      'Professional German uses collocations for decisions, responsibility, criticism, influence, and procedure.',
      'C2 idiomaticity means selecting the collocation that fits both meaning and register.'
    ],
    structurePatterns: [
      'eine Entscheidung treffen',
      'Maßnahmen ergreifen',
      'Kritik üben an + dative',
      'Stellung nehmen zu + dative',
      'in Kauf nehmen / in Erwägung ziehen / zur Verfügung stellen'
    ],
    memoryTips: [
      'Memorize the preposition with the collocation.',
      'Do not translate make/do/take mechanically.',
      'Use collocations to sound precise, not ornamental.'
    ],
    commonMistakes: [
      {
        mistake: 'eine Entscheidung machen',
        whyWrong: 'The German collocation uses treffen, not machen.',
        correctForm: 'eine Entscheidung treffen'
      },
      {
        mistake: 'Kritik machen über die Politik',
        whyWrong: 'The idiomatic form is Kritik üben an + dative.',
        correctForm: 'Kritik an der Politik üben'
      },
      {
        mistake: 'einen Antrag machen',
        whyWrong: 'The fixed phrase is einen Antrag stellen.',
        correctForm: 'einen Antrag auf Verlängerung stellen'
      }
    ],
    examples: [
      { german: 'Die Regierung ergriff Maßnahmen, um die Auswirkungen der Krise abzufedern.', english: 'The government took measures to cushion the effects of the crisis.' },
      { german: 'Das Unternehmen übernimmt Verantwortung für die entstandenen Schäden.', english: 'The company takes responsibility for the damage caused.' },
      { german: 'Mehrere Verbände übten Kritik an der kurzfristigen Umsetzung.', english: 'Several associations criticized the short-term implementation.' },
      { german: 'Die Behörde nahm zu den Vorwürfen schriftlich Stellung.', english: 'The authority responded to the allegations in writing.' },
      { german: 'Eine außergerichtliche Lösung wird weiterhin in Erwägung gezogen.', english: 'An out-of-court solution is still being considered.' },
      { german: 'Die Maßnahme läuft letztlich auf eine stärkere Kontrolle hinaus.', english: 'The measure ultimately amounts to stronger control.' },
      { german: 'Die Universität stellt den Studierenden zusätzliche Beratungsangebote zur Verfügung.', english: 'The university provides students with additional counseling services.' },
      { german: 'Wer diese Option wählt, nimmt längere Wartezeiten in Kauf.', english: 'Whoever chooses this option accepts longer waiting times.' },
      { german: 'Die Studie zieht aus den Daten eine vorsichtige Schlussfolgerung.', english: 'The study draws a cautious conclusion from the data.' },
      { german: 'Die neue Regelung steht im Widerspruch zu den bisherigen Empfehlungen.', english: 'The new regulation contradicts the previous recommendations.' }
    ],
    quickSummary: [
      'Collocations are fixed meaning units.',
      'The verb and preposition matter.',
      'Wrong collocations sound unnatural quickly.',
      'Professional German relies on these patterns.'
    ],
    relatedTopics: ['c2-meaning-differences', 'c2-native-like-precision', 'c2-idioms-figurative-language']
  }),
  createC2Topic({
    id: 'c2-meaning-differences',
    category: 'Meaning Differences',
    title: 'Subtle Meaning Differences at C2',
    shortDescription: 'Separate near-synonyms by stance, evidence, register, and degree.',
    whyItMatters: 'At C2, small differences between offenbar/offensichtlich, lediglich/nur, verhindern/vermeiden, or behaupten/feststellen can change tone and credibility.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-meaning-differences'],
    tags: ['meaning differences', 'precision', 'style', 'academic', 'professional'],
    overview: 'C2 precision requires knowing whether a word is neutral, skeptical, formal, conversational, stronger, weaker, or evidence-based.',
    coreRule: 'Choose near-synonyms by the stance they imply, not by the first English translation.',
    detailedExplanation: [
      'Offensichtlich is stronger than offenbar; scheinbar can mean only seemingly, not really.',
      'Behaupten may imply doubt; feststellen sounds more factual; darlegen emphasizes explanation.',
      'Verhindern means prevent an event; vermeiden means avoid behavior or outcome; vorbeugen means prevent proactively.',
      'Letztlich, schließlich, and endlich serve different argumentative or emotional functions.',
      'C2 vocabulary decisions often encode how certain, formal, or evaluative you are.'
    ],
    structurePatterns: [
      'Anscheinend wurde der Termin verschoben. (evidence-based appearance)',
      'Scheinbar einfache Lösungen können problematisch sein. (only seemingly)',
      'Die Studie stellt fest / legt nahe / behauptet nicht.',
      'Maßnahmen verhindern Verzögerungen / vermeiden Kosten / beugen Risiken vor.',
      'Letztlich depends on evaluation; endlich expresses relief.'
    ],
    memoryTips: [
      'Ask what stance the word adds.',
      'Check whether the word is evidence, evaluation, or emotion.',
      'Near-synonyms are not interchangeable in formal writing.'
    ],
    commonMistakes: [
      {
        mistake: 'Scheinbar wurde der Termin verschoben. (meaning apparently)',
        whyWrong: 'Scheinbar can imply that something only seems true.',
        correctForm: 'Anscheinend wurde der Termin verschoben.'
      },
      {
        mistake: 'Die Studie behauptet, dass ...',
        whyWrong: 'Behaupten can sound skeptical or accusatory.',
        correctForm: 'Die Studie stellt fest / legt nahe / argumentiert, dass ...'
      },
      {
        mistake: 'Endlich lässt sich sagen, dass ...',
        whyWrong: 'Endlich expresses relief; it is not a summary connector.',
        correctForm: 'Letztlich / Zusammenfassend lässt sich sagen, dass ...'
      }
    ],
    examples: [
      { german: 'Offenbar gab es bei der Abstimmung organisatorische Probleme.', english: 'Apparently, there were organizational problems during the vote.' },
      { german: 'Es ist offensichtlich, dass die Frist zu kurz bemessen war.', english: 'It is obvious that the deadline was too short.' },
      { german: 'Die scheinbar einfache Lösung wirft neue rechtliche Fragen auf.', english: 'The seemingly simple solution raises new legal questions.' },
      { german: 'Die Autorin legt dar, warum die bisherigen Maßnahmen nicht ausreichen.', english: 'The author explains why the measures taken so far are insufficient.' },
      { german: 'Das Unternehmen behauptet, alle Sicherheitsstandards eingehalten zu haben.', english: 'The company claims to have complied with all safety standards.' },
      { german: 'Die Maßnahme soll Verzögerungen verhindern und zusätzliche Kosten vermeiden.', english: 'The measure is intended to prevent delays and avoid additional costs.' },
      { german: 'Regelmäßige Kontrollen sollen Missbrauch vorbeugen.', english: 'Regular checks are intended to prevent misuse proactively.' },
      { german: 'Letztlich hängt die Bewertung von den gewählten Kriterien ab.', english: 'Ultimately, the evaluation depends on the criteria chosen.' },
      { german: 'Endlich liegt der Bescheid vor.', english: 'At last, the decision has arrived.' },
      { german: 'Lediglich ein Teil der Befragten sprach sich ausdrücklich dagegen aus.', english: 'Only a portion of respondents explicitly spoke against it.' }
    ],
    quickSummary: [
      'Near-synonyms encode stance.',
      'Evidence and certainty affect word choice.',
      'Formal writing needs precise reporting verbs.',
      'Small vocabulary shifts can change credibility.'
    ],
    relatedTopics: ['c2-native-like-precision', 'c2-idiomatic-collocations', 'c2-academic-german']
  })
];

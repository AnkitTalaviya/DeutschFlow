import { GrammarTopic } from '../../../types/grammar';

export const a1Prepositions: GrammarTopic[] = [
  {
    id: 'a1-prepositions-accusative',
    level: 'A1',
    category: 'Prepositions',
    title: 'Common Prepositions with Accusative',
    shortDescription: 'durch, für, gegen, ohne, um.',
    whyItMatters: 'Always force the accusative case, so they are reliable and common.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['prepositions', 'accusative'],
    lesson: {
      overview: 'There is a group of prepositions that ALWAYS force the following noun/pronoun into the accusative case.',
      coreRule: 'Memorize the "DOGFU" prepositions: Durch, Ohne, Gegen, Für, Um. They always take Accusative.',
      detailedExplanation: [
        'Prepositions in German dictate the case of the noun that follows them.',
        'durch (through), ohne (without), gegen (against), für (for), um (around/at).',
        'No matter what the noun is doing in the sentence, if it comes right after one of these words, it MUST be in the accusative case.',
        'This means masculine articles change to "den" / "einen" / "meinen". Pronouns change to "mich", "dich", "ihn".'
      ],
      memoryTips: [
        'D.O.G.F.U. -> Durch, Ohne, Gegen, Für, Um. (Always Accusative!).'
      ],
      commonMistakes: [
        {
          mistake: 'Using dative or nominative after "für".',
          whyWrong: '"für" strictly requires accusative.',
          correctForm: 'Das ist für den Hund. (not für der Hund or für dem Hund)'
        },
        {
          mistake: 'Saying "ohne mir".',
          whyWrong: '"ohne" takes accusative. "mir" is dative.',
          correctForm: 'Kommst du ohne mich?'
        }
      ],
      examples: [
        { german: 'Das Geschenk ist für dich.', english: 'The present is for you.', breakdown: 'für + dich (acc)' },
        { german: 'Wir gehen durch den Park.', english: 'We are walking through the park.', breakdown: 'durch + den Park (masc acc)' },
        { german: 'Er kommt ohne seinen Bruder.', english: 'He is coming without his brother.', breakdown: 'ohne + seinen Bruder (masc acc)' },
        { german: 'Das Spiel beginnt um 8 Uhr.', english: 'The game begins at 8 o\'clock.', breakdown: 'um + time' }
      ],
      comparisons: [
        {
          concept: 'Prepositional Power',
          explanation: 'Prepositions are like bosses. They overrule the rest of the sentence and demand a specific case.'
        }
      ],
      quickSummary: [
        'durch = through',
        'für = for',
        'gegen = against',
        'ohne = without',
        'um = around / at (time)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case always follows "für" (for)?',
          answer: 'Accusative',
          explanation: 'für is an accusative preposition.'
        }
      ],
      multipleChoice: [
        {
          question: '"Das ist für ___." (him)',
          options: ['er', 'ihm', 'ihn'],
          correctIndex: 2,
          explanation: 'für + accusative. er -> ihn.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich gehe durch ___ Wald. (der Wald)',
          answer: 'den',
          explanation: 'durch + accusative. der -> den.'
        }
      ]
    },
    reviewCards: [
      { front: 'Accusative Prepositions (DOGFU acronym)?', back: 'Durch, Ohne, Gegen, Für, Um' },
      { front: 'for him', back: 'für ihn' }
    ]
  },
  {
    id: 'a1-prepositions-dative',
    level: 'A1',
    category: 'Prepositions',
    title: 'Common Prepositions with Dative',
    shortDescription: 'mit, nach, bei, seit, von, zu, aus.',
    whyItMatters: 'Very frequently used prepositions that always force dative.',
    difficulty: 'medium',
    estimatedMinutes: 20,
    tags: ['prepositions', 'dative'],
    lesson: {
      overview: 'Another group of prepositions ALWAYS forces the following noun/pronoun into the dative case.',
      coreRule: 'Memorize the "Blue Danube" song: aus, außer, bei, mit, nach, seit, von, zu. They always take Dative.',
      detailedExplanation: [
        'Key meanings: aus (out of / from), bei (at/with a person/company), mit (with), nach (to a city/country / after), seit (since/for a time period), von (from / of), zu (to a local place/person).',
        'After these prepositions, EVERY article changes.',
        'der/das -> dem',
        'die (fem) -> der',
        'die (pl) -> den + n'
      ],
      memoryTips: [
        'Sing "aus außer bei mit, nach seit von zu" to the tune of The Blue Danube.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "mit" with accusative.',
          whyWrong: '"mit" ALWAYS demands dative. "mit mich" is terribly wrong.',
          correctForm: 'Kommst du mit mir?'
        },
        {
          mistake: 'Confusing "nach" and "zu".',
          whyWrong: '"nach" is used for cities, countries, and "nach Hause" (to home). "zu" is used for people and specific local places.',
          correctForm: 'Ich fahre nach Berlin. Ich gehe zum Arzt.'
        }
      ],
      examples: [
        { german: 'Ich trinke Kaffee mit Milch.', english: 'I drink coffee with milk.', breakdown: 'mit + Milch (dative)' },
        { german: 'Er kommt aus der Türkei.', english: 'He comes from Turkey.', breakdown: 'aus + der Türkei (fem dative)' },
        { german: 'Wir wohnen bei den Eltern.', english: 'We live at the parents\' house.', breakdown: 'bei + den Eltern (pl dative)' },
        { german: 'Nach der Arbeit gehe ich nach Hause.', english: 'After work I go home.', breakdown: 'nach + der Arbeit (fem dative)' }
      ],
      comparisons: [
        {
          concept: 'Since vs For',
          explanation: 'English: "I have been here FOR 2 years." German uses "seit" (since) + present tense for ongoing time: "Ich bin seit 2 Jahren hier."'
        }
      ],
      quickSummary: [
        'aus, bei, mit, nach, seit, von, zu',
        'Always Dative (dem/der/den+n).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What case must always follow "mit" (with)?',
          answer: 'Dative',
          explanation: 'mit is strictly a dative preposition.'
        }
      ],
      multipleChoice: [
        {
          question: '"Kommst du mit ___?" (me)',
          options: ['ich', 'mir', 'mich'],
          correctIndex: 1,
          explanation: 'mit + dative. ich -> mir.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich fahre zu ___ Bahnhof. (der Bahnhof)',
          answer: 'dem',
          explanation: 'zu + dative. der -> dem. (Usually contracted to "zum").'
        }
      ]
    },
    reviewCards: [
      { front: 'with me', back: 'mit mir' },
      { front: 'from Germany', back: 'aus Deutschland' },
      { front: 'to the doctor (der Arzt)', back: 'zum Arzt (zu dem)' }
    ]
  },
  {
    id: 'a1-two-way-prepositions',
    level: 'A1',
    category: 'Prepositions',
    title: 'Two-Way Prepositions',
    shortDescription: 'an, auf, in, unter, über, vor, hinter, neben, zwischen.',
    whyItMatters: 'Essential for describing locations and movements.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['prepositions', 'cases'],
    lesson: {
      overview: 'Nine specific prepositions can take EITHER Accusative OR Dative, depending on the context.',
      coreRule: 'The "Two-Way" or "Wechselpräpositionen" are: an, auf, in, unter, über, vor, hinter, neben, zwischen.',
      detailedExplanation: [
        'Meanings: an (at/on the side of), auf (on top of), in (in), unter (under), über (over/above), vor (in front of), hinter (behind), neben (next to), zwischen (between).',
        'These prepositions deal with spatial relationships.',
        'They are "two-way" because they don\'t force a specific case by themselves. The case is decided by what the verb in the sentence is doing (Location vs Direction).'
      ],
      memoryTips: [
        'Visualize a box: in it, on it (auf), under it (unter), over it (über), next to it (neben), behind it (hinter), in front of it (vor), touching the side of it (an), between two boxes (zwischen).'
      ],
      commonMistakes: [
        {
          mistake: 'Thinking "in" always takes dative.',
          whyWrong: '"in" is a two-way preposition. If you are walking INTO the park, it takes accusative.',
          correctForm: 'Ich gehe in den Park.'
        }
      ],
      examples: [
        { german: 'Das Bild hängt an der Wand.', english: 'The picture hangs on the wall.', breakdown: 'an (at/on vertical surface)' },
        { german: 'Das Buch liegt auf dem Tisch.', english: 'The book lies on the table.', breakdown: 'auf (on top of horizontal surface)' },
        { german: 'Der Hund schläft unter dem Bett.', english: 'The dog sleeps under the bed.', breakdown: 'unter (under)' },
        { german: 'Ich sitze zwischen meinen Freunden.', english: 'I sit between my friends.', breakdown: 'zwischen (between)' }
      ],
      comparisons: [
        {
          concept: 'In vs Into',
          explanation: 'English differentiates "in" (location) and "into" (direction). German uses "in" for both, but changes the case to show the difference.'
        }
      ],
      quickSummary: [
        'an, auf, in',
        'unter, über',
        'vor, hinter',
        'neben, zwischen'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What does "auf" mean?',
          answer: 'On (top of a horizontal surface)',
          explanation: 'auf dem Tisch = on the table.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which preposition means "between"?',
          options: ['neben', 'zwischen', 'hinter'],
          correctIndex: 1,
          explanation: 'zwischen means between.'
        }
      ]
    },
    reviewCards: [
      { front: 'on (top of)', back: 'auf' },
      { front: 'in front of', back: 'vor' },
      { front: 'next to', back: 'neben' }
    ]
  },
  {
    id: 'a1-location-vs-direction',
    level: 'A1',
    category: 'Prepositions',
    title: 'Location vs Direction',
    shortDescription: 'Wo (Dative) vs Wohin (Accusative) with two-way prepositions.',
    whyItMatters: 'The core rule for deciding which case to use after a two-way preposition.',
    difficulty: 'hard',
    estimatedMinutes: 20,
    prerequisites: ['a1-two-way-prepositions'],
    tags: ['prepositions', 'cases', 'location'],
    lesson: {
      overview: 'With two-way prepositions, use Dative for static location and Accusative for movement towards a destination.',
      coreRule: 'Wo? (Where at?) = Dative. Wohin? (Where to?) = Accusative.',
      detailedExplanation: [
        'If the verb describes a state of rest or moving around inside a defined space (Wo?), the two-way preposition takes the Dative.',
        'Verbs that often trigger Wo/Dative: sein, bleiben, sitzen, liegen, stehen.',
        'If the verb describes moving from point A across a boundary into point B (Wohin?), the two-way preposition takes the Accusative.',
        'Verbs that often trigger Wohin/Accusative: gehen, fahren, stellen, legen, setzen.'
      ],
      memoryTips: [
        'Accusative is ACTION (movement to a new place). Dative is DEAD (staying in place).'
      ],
      commonMistakes: [
        {
          mistake: 'Using accusative just because the verb is "gehen".',
          whyWrong: 'If you are walking in circles inside a park, it is location (Wo -> Dative). If you are walking INTO the park from outside, it is direction (Wohin -> Accusative).',
          correctForm: 'Ich gehe im Park spazieren. (in the park)'
        }
      ],
      examples: [
        { german: 'Ich bin im Kino.', english: 'I am in the cinema.', breakdown: 'Wo? (Location) -> in dem Kino -> im Kino (Dative)' },
        { german: 'Ich gehe ins Kino.', english: 'I am going into the cinema.', breakdown: 'Wohin? (Direction) -> in das Kino -> ins Kino (Accusative)' },
        { german: 'Das Buch liegt auf dem Tisch.', english: 'The book is lying on the table.', breakdown: 'Wo? -> auf dem Tisch (Dative)' },
        { german: 'Ich lege das Buch auf den Tisch.', english: 'I put the book onto the table.', breakdown: 'Wohin? -> auf den Tisch (Accusative)' }
      ],
      comparisons: [
        {
          concept: 'In vs Into',
          explanation: '"in dem" (im) = in. "in das" (ins) = into.'
        }
      ],
      quickSummary: [
        'Two-way prep + Wo? (Location) = Dative',
        'Two-way prep + Wohin? (Direction) = Accusative'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'If you ask "Wohin?" (where to), do you use Dative or Accusative?',
          answer: 'Accusative',
          explanation: 'Wohin asks for a destination, which requires Accusative.'
        }
      ],
      multipleChoice: [
        {
          question: '"Der Hund schläft unter ___ Bett." (das Bett)',
          options: ['den', 'das', 'dem'],
          correctIndex: 2,
          explanation: 'Sleeping is a static location (Wo?). So "unter" takes the Dative (dem).'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Er geht in ___ Park. (der Park - direction)',
          answer: 'den',
          explanation: 'Going INTO the park is direction (Wohin?). "in" takes Accusative. der -> den.'
        }
      ]
    },
    reviewCards: [
      { front: 'Wo? (Location) triggers which case?', back: 'Dative' },
      { front: 'Wohin? (Destination) triggers which case?', back: 'Accusative' }
    ]
  },
  {
    id: 'a1-preposition-contractions',
    level: 'A1',
    category: 'Prepositions',
    title: 'Common Preposition Contractions',
    shortDescription: 'im, am, beim, zum, zur, vom, ins.',
    whyItMatters: 'Native speakers almost always use these contractions.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['prepositions', 'contractions'],
    lesson: {
      overview: 'Prepositions often merge with definite articles (dem / das / der) to form short contractions.',
      coreRule: 'When a preposition meets "dem", "das", or "der", they usually squish together.',
      detailedExplanation: [
        'You rarely hear "in dem Haus"; you hear "im Haus".',
        'Dative contractions:',
        '- an + dem = am',
        '- in + dem = im',
        '- bei + dem = beim',
        '- von + dem = vom',
        '- zu + dem = zum',
        '- zu + der = zur',
        'Accusative contractions:',
        '- in + das = ins',
        '- an + das = ans'
      ],
      memoryTips: [
        'If it ends in "m", it is Dative (dem). If it ends in "s", it is Accusative neuter (das). If it ends in "r", it is Dative feminine (der).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "zum der Arzt".',
          whyWrong: '"zum" already contains "dem". You don\'t need the article twice.',
          correctForm: 'Ich gehe zum Arzt.'
        },
        {
          mistake: 'Saying "in das Kino" instead of "ins Kino".',
          whyWrong: 'It is grammatically correct, but sounds very unnatural unless you are specifically emphasizing THAT cinema.',
          correctForm: 'Wir gehen ins Kino.'
        }
      ],
      examples: [
        { german: 'Ich bin im Haus.', english: 'I am in the house.', breakdown: 'in + dem = im' },
        { german: 'Wir gehen ins Kino.', english: 'We are going to the cinema.', breakdown: 'in + das = ins' },
        { german: 'Er arbeitet beim Bäcker.', english: 'He works at the baker\'s.', breakdown: 'bei + dem = beim' },
        { german: 'Ich fahre zur Arbeit.', english: 'I drive to work.', breakdown: 'zu + der (fem dative) = zur' }
      ],
      comparisons: [
        {
          concept: 'Contractions',
          explanation: 'Like English "do not" -> "don\'t", German contracts prepositions and articles to speak faster.'
        }
      ],
      quickSummary: [
        'in dem = im',
        'in das = ins',
        'zu dem = zum',
        'zu der = zur',
        'an dem = am'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the contraction of "in + das"?',
          answer: 'ins',
          explanation: 'in das -> ins.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ich gehe ___ Arzt." (zu + dem)',
          options: ['zum', 'zur', 'zu dem'],
          correctIndex: 0,
          explanation: 'zu + dem contracts to zum.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Wir sind ___ Supermarkt. (in + dem)',
          answer: 'im',
          explanation: 'in + dem contracts to im.'
        }
      ]
    },
    reviewCards: [
      { front: 'Contraction: in + dem', back: 'im' },
      { front: 'Contraction: zu + der', back: 'zur' },
      { front: 'Contraction: an + dem', back: 'am' }
    ]
  }
];

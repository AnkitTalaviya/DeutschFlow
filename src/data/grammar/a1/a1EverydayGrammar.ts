import { GrammarTopic } from '../../../types/grammar';

export const a1EverydayGrammar: GrammarTopic[] = [
  {
    id: 'a1-telling-time',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Telling Time',
    shortDescription: 'Official and unofficial ways to read the clock.',
    whyItMatters: 'Crucial for appointments, trains, and daily schedules.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['practical', 'time'],
    lesson: {
      overview: 'Germans use a 24-hour clock for official things and a 12-hour clock (with "past" and "to") for conversation.',
      coreRule: 'Official: Hour + "Uhr" + Minutes. Unofficial: Minutes + "vor/nach" + Hour.',
      detailedExplanation: [
        'Official (Train station, radio): "Es ist 14 Uhr 30." (14:30).',
        'Unofficial (Friends, daily life): "Es ist halb drei." (Half to three = 2:30).',
        'Key words for unofficial: nach (past), vor (to), Viertel (quarter), halb (half).',
        'CRITICAL: "halb" in German looks FORWARD to the next hour. "halb vier" is 3:30, not 4:30!'
      ],
      memoryTips: [
        'Halb 4 = Halfway to 4 = 3:30. Always subtract an hour from English "half past".'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "halb drei" for 3:30.',
          whyWrong: 'halb means "halfway TO", so halb drei is 2:30.',
          correctForm: 'halb vier'
        },
        {
          mistake: 'Using "Uhr" in unofficial time.',
          whyWrong: 'Don\'t say "Es ist Viertel nach drei Uhr." Leave "Uhr" out for unofficial time.',
          correctForm: 'Es ist Viertel nach drei.'
        }
      ],
      examples: [
        { german: 'Es ist 14 Uhr 15.', english: 'It is 14:15. (Official)', breakdown: 'Hour + Uhr + Minutes' },
        { german: 'Es ist Viertel nach zwei.', english: 'It is a quarter past two. (Unofficial)', breakdown: 'Viertel nach + 2' },
        { german: 'Es ist halb sechs.', english: 'It is 5:30. (Unofficial)', breakdown: 'Halfway to 6' },
        { german: 'Es ist zehn vor acht.', english: 'It is ten to eight. (Unofficial)', breakdown: 'Minutes + vor + Hour' }
      ],
      comparisons: [
        {
          concept: 'Half past vs Halb',
          explanation: 'English: "Half past two" (2:30). German: "Halb drei" (Halfway to three = 2:30).'
        }
      ],
      quickSummary: [
        'Official: 24h clock, "Uhr" in the middle.',
        'Unofficial: 12h clock, "vor/nach".',
        'halb 3 = 2:30.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What time is "halb neun"?',
          answer: '8:30',
          explanation: 'Halfway to 9.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say 4:15 informally?',
          options: ['Viertel vor vier', 'Viertel nach vier', 'Viertel nach fünf'],
          correctIndex: 1,
          explanation: 'Viertel (quarter) nach (past) vier (4).'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Der Zug fährt um 17 ___ 30 ab.',
          answer: 'Uhr',
          explanation: 'Official time puts "Uhr" between hours and minutes.'
        }
      ]
    },
    reviewCards: [
      { front: '2:30 (informal)', back: 'halb drei' },
      { front: 'Quarter past 4', back: 'Viertel nach vier' }
    ]
  },
  {
    id: 'a1-dates-days-months',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Dates, Days, and Months',
    shortDescription: 'Saying when things happen.',
    whyItMatters: 'For scheduling, birthdays, and travel.',
    difficulty: 'easy',
    estimatedMinutes: 15,
    tags: ['practical', 'dates'],
    lesson: {
      overview: 'Days and months are masculine. Use "am" for days and "im" for months/seasons.',
      coreRule: 'am + Day, im + Month/Season.',
      detailedExplanation: [
        'Days of the week: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.',
        'Months: Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.',
        'To say "ON Monday", use "am" (am Montag).',
        'To say "IN January", use "im" (im Januar).',
        'Dates use ordinal numbers (add -ten): am ersten (1st), am zweiten (2nd), am dritten (3rd).'
      ],
      memoryTips: [
        'AM for days (Am Montag). IM for months/seasons (Im Mai, im Sommer).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "in Montag" or "an Januar".',
          whyWrong: 'Mix-up of prepositions. Days need am, months need im.',
          correctForm: 'am Montag, im Januar'
        }
      ],
      examples: [
        { german: 'Wir sehen uns am Freitag.', english: 'We will see each other on Friday.', breakdown: 'am + day' },
        { german: 'Ich habe im Dezember Geburtstag.', english: 'I have my birthday in December.', breakdown: 'im + month' },
        { german: 'Wir fahren im Sommer nach Italien.', english: 'We are travelling to Italy in summer.', breakdown: 'im + season' },
        { german: 'Das Fest ist am dritten Mai.', english: 'The festival is on the third of May.', breakdown: 'am + [number]ten + month' }
      ],
      comparisons: [
        {
          concept: 'Prepositions of time',
          explanation: 'English: "On Monday", "In May". German uses exactly the same logic: "Am (an dem) Montag", "Im (in dem) Mai".'
        }
      ],
      quickSummary: [
        'am + Days',
        'im + Months / Seasons',
        'Dates: am + number-ten (am zweiten)'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which preposition do you use with months?',
          answer: 'im',
          explanation: 'im Januar, im Februar.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "on Sunday"?',
          options: ['im Sonntag', 'um Sonntag', 'am Sonntag'],
          correctIndex: 2,
          explanation: 'am is used for days of the week.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Mein Geburtstag ist ___ ersten Mai.',
          answer: 'am',
          explanation: 'Dates act like days, so they use "am".'
        }
      ]
    },
    reviewCards: [
      { front: 'on Tuesday', back: 'am Dienstag' },
      { front: 'in August', back: 'im August' }
    ]
  },
  {
    id: 'a1-numbers-in-sentences',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Numbers in Sentences',
    shortDescription: 'Using numbers correctly in context.',
    whyItMatters: 'Prices, ages, quantities.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'numbers'],
    lesson: {
      overview: 'Numbers in German read backwards from 21 to 99, and don\'t change endings (except for 1).',
      coreRule: 'Say the units, then "und", then the tens (e.g., 25 = fünf-und-zwanzig).',
      detailedExplanation: [
        '0-12: null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf.',
        '13-19: dreizehn, vierzehn, fünfzehn, sechzehn, siebzehn, achtzehn, neunzehn.',
        '20-90: zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig.',
        '21-99: Unit + und + Ten. 42 = zweiundvierzig.',
        '"ein" changes like "ein/eine/einen" when attached to a noun (ein Mann), but as a pure number it is "eins".'
      ],
      memoryTips: [
        'Read numbers like a pirate counting treasure backwards: "five and twenty pieces of gold!"'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "zwanzig-fünf" for 25.',
          whyWrong: 'German reads the smaller unit first.',
          correctForm: 'fünfundzwanzig'
        },
        {
          mistake: 'Pronouncing dreißig with a hard T (dreizig).',
          whyWrong: 'It is the only one with an "ß" instead of a "z".',
          correctForm: 'dreißig'
        }
      ],
      examples: [
        { german: 'Das kostet fünf Euro.', english: 'That costs five euros.' },
        { german: 'Er ist vierunddreißig Jahre alt.', english: 'He is 34 years old.', breakdown: 'vier-und-dreißig' },
        { german: 'Ich habe ein Auto und zwei Fahrräder.', english: 'I have one car and two bicycles.', breakdown: 'ein acts as an article here.' },
        { german: 'Die Nummer ist eins, null, vier.', english: 'The number is 1-0-4.', breakdown: 'eins is used when just saying the digit.' }
      ],
      comparisons: [
        {
          concept: 'Backwards counting',
          explanation: 'English: "forty-two". German: "two-and-forty" (zweiundvierzig).'
        }
      ],
      quickSummary: [
        '13-19 = number + zehn.',
        '21-99 = single digit + und + tens digit.',
        'dreißig uses ß.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'How do you say 65?',
          answer: 'fünfundsechzig',
          explanation: 'five-and-sixty.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you spell 30?',
          options: ['dreizig', 'dreißig', 'dreissig'],
          correctIndex: 1,
          explanation: 'dreißig is the only ten-number that uses an ß.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Ich bin ___undzwanzig Jahre alt. (28)',
          answer: 'acht',
          explanation: 'eight-and-twenty = 28.'
        }
      ]
    },
    reviewCards: [
      { front: '24', back: 'vierundzwanzig' },
      { front: '30', back: 'dreißig' }
    ]
  },
  {
    id: 'a1-asking-politely',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Asking for Things Politely',
    shortDescription: 'Phrases like "Ich hätte gern" or "Könnten Sie...".',
    whyItMatters: 'Essential for good manners in service situations.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'politeness'],
    lesson: {
      overview: 'Do not use direct commands when asking for favors or ordering food. Use polite formulas.',
      coreRule: 'Use "Ich hätte gern..." (I would like to have) or "Könnten Sie...?" (Could you...).',
      detailedExplanation: [
        'While "Ich will" means "I want", it sounds like a demanding child in a restaurant.',
        'Instead, use "Ich hätte gern" (I would gladly have) for ordering items.',
        'Use "Ich möchte" (I would like) as an alternative.',
        'When asking someone to do something, use "Könnten Sie bitte..." (Could you please...) instead of a direct imperative.'
      ],
      memoryTips: [
        'Never say "Ich will" in a café. Say "Ich hätte gern".'
      ],
      commonMistakes: [
        {
          mistake: 'Ordering with "Ich kriege" (I get) or "Ich will" (I want).',
          whyWrong: 'It is considered very rude.',
          correctForm: 'Ich hätte gern einen Kaffee.'
        }
      ],
      examples: [
        { german: 'Ich hätte gern die Speisekarte, bitte.', english: 'I would like the menu, please.', breakdown: 'hätte gern + noun (acc)' },
        { german: 'Könnten Sie mir bitte helfen?', english: 'Could you please help me?', breakdown: 'Könnten Sie + [verb at end]' },
        { german: 'Ich möchte bitte zahlen.', english: 'I would like to pay, please.', breakdown: 'möchte + verb' }
      ],
      comparisons: [
        {
          concept: 'I want vs I would like',
          explanation: 'English: "I want a coffee" is borderline acceptable. German: "Ich will einen Kaffee" is very impolite.'
        }
      ],
      quickSummary: [
        'Ich hätte gern = I would like (for objects).',
        'Ich möchte = I would like (objects or actions).',
        'Könnten Sie bitte = Could you please.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Is "Ich will Wasser" polite?',
          answer: 'No',
          explanation: 'It sounds demanding. Use "Ich hätte gern".'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you ask the waiter for the bill politely?',
          options: ['Ich will zahlen.', 'Ich hätte gern zahlen.', 'Ich möchte bitte zahlen.'],
          correctIndex: 2,
          explanation: '"hätte gern" is for nouns (Ich hätte gern die Rechnung). "möchte" works with verbs (zahlen).'
        }
      ]
    },
    reviewCards: [
      { front: 'I would like a coffee.', back: 'Ich hätte gern einen Kaffee.' },
      { front: 'Could you please help me?', back: 'Könnten Sie mir bitte helfen?' }
    ]
  },
  {
    id: 'a1-es-gibt',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: '"Es gibt" (There is/are)',
    shortDescription: 'How to state existence (always takes accusative).',
    whyItMatters: 'One of the most frequently used phrases in the language.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'existence'],
    lesson: {
      overview: 'To say "There is" or "There are", use "Es gibt".',
      coreRule: '"Es gibt" literally means "It gives" and it ALWAYS takes the Accusative case.',
      detailedExplanation: [
        'Unlike English, which changes between "There IS a book" (singular) and "There ARE books" (plural), German just uses "Es gibt" for both.',
        'Because "geben" is a transitive verb, whatever "exists" is grammatically the direct object. Therefore, it must be in the Accusative case.',
        'This means masculine words get the "-en" ending (Es gibt einen Tisch).'
      ],
      memoryTips: [
        'Es gibt = There is/are. It always demands Accusative.'
      ],
      commonMistakes: [
        {
          mistake: 'Translating directly to "Da ist" or "Da sind".',
          whyWrong: '"Da ist" means "over there is". To state general existence, use "Es gibt".',
          correctForm: 'Es gibt ein Problem. (not Da ist ein Problem)'
        },
        {
          mistake: 'Using nominative after "Es gibt".',
          whyWrong: 'It requires accusative.',
          correctForm: 'Es gibt einen Stuhl. (not ein Stuhl)'
        }
      ],
      examples: [
        { german: 'Es gibt hier einen guten Supermarkt.', english: 'There is a good supermarket here.', breakdown: 'einen guten Supermarkt (Accusative masc)' },
        { german: 'Gibt es heute Tomaten?', english: 'Are there tomatoes today?', breakdown: 'Question inversion: Gibt es...?' },
        { german: 'Es gibt viele Probleme.', english: 'There are many problems.', breakdown: 'Used for plural too.' }
      ],
      comparisons: [
        {
          concept: 'Is vs Are',
          explanation: 'English: There IS a dog. There ARE dogs. German: Es gibt einen Hund. Es gibt Hunde.'
        }
      ],
      quickSummary: [
        'Es gibt = There is / There are.',
        'Always takes Accusative.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does "es gibt" change if the noun is plural?',
          answer: 'No',
          explanation: 'It is always "es gibt" regardless of singular or plural.'
        }
      ],
      multipleChoice: [
        {
          question: '"Es gibt hier ___ Tisch." (der Tisch)',
          options: ['ein', 'einen', 'einem'],
          correctIndex: 1,
          explanation: 'Es gibt requires accusative, so masculine "ein" becomes "einen".'
        }
      ]
    },
    reviewCards: [
      { front: 'How to say "There is / There are"?', back: 'Es gibt' },
      { front: 'What case follows "Es gibt"?', back: 'Accusative' }
    ]
  },
  {
    id: 'a1-man-general-subject',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: '"man" as General Subject',
    shortDescription: 'Saying "one" or "you" generally.',
    whyItMatters: 'Used constantly for rules, possibilities, and general facts.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'pronouns'],
    lesson: {
      overview: 'When making general statements that apply to anyone, use the pronoun "man" (lowercase).',
      coreRule: '"man" conjugates exactly like er/sie/es.',
      detailedExplanation: [
        'In English, we say "You can\'t park here" (meaning people in general, not you specifically).',
        'In German, you use "man": "Man darf hier nicht parken."',
        'It translates roughly to "one" or "people".',
        'Always lowercase (man). Do not confuse it with the capitalized noun "der Mann" (the man)!'
      ],
      memoryTips: [
        '"man" is the universal "you/people". It acts like a 3rd person singular.'
      ],
      commonMistakes: [
        {
          mistake: 'Translating the general "you" directly as "du".',
          whyWrong: '"Du" implies the person you are talking to. "Man" implies anyone.',
          correctForm: 'Hier spricht man Deutsch. (not Hier sprichst du Deutsch)'
        },
        {
          mistake: 'Capitalizing "man".',
          whyWrong: 'Capitalized "Mann" means a male adult.',
          correctForm: 'man (general pronoun)'
        }
      ],
      examples: [
        { german: 'Hier darf man nicht rauchen.', english: 'One may not (You can\'t) smoke here.', breakdown: 'man + darf (3rd person singular)' },
        { german: 'Wie sagt man das auf Deutsch?', english: 'How do you say that in German?', breakdown: 'man + sagt' },
        { german: 'In Deutschland isst man viel Brot.', english: 'In Germany, people eat a lot of bread.', breakdown: 'man + isst' }
      ],
      comparisons: [
        {
          concept: 'General You',
          explanation: 'English: "How do YOU make this?" German: "Wie macht MAN das?"'
        }
      ],
      quickSummary: [
        'man = people in general / "you".',
        'Conjugates like er/sie/es (3rd person singular).',
        'Always lowercase.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What pronoun do you use to say "You shouldn\'t do that" (meaning anyone)?',
          answer: 'man',
          explanation: 'man is the general subject pronoun.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you conjugate the verb for "man"?',
          options: ['like "ich"', 'like "du"', 'like "er/sie/es"'],
          correctIndex: 2,
          explanation: 'man takes the 3rd person singular verb form.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Hier ___ man nicht parken. (darf/dürfen)',
          answer: 'darf',
          explanation: '3rd person singular of dürfen is darf.'
        }
      ]
    },
    reviewCards: [
      { front: 'How do you say "one" or general "you"?', back: 'man' }
    ]
  },
  {
    id: 'a1-basic-commands-requests',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Basic Commands & Polite Requests',
    shortDescription: 'Using the imperative and "bitte".',
    whyItMatters: 'Needed for instructions or asking for favors.',
    difficulty: 'medium',
    estimatedMinutes: 10,
    tags: ['practical', 'commands'],
    lesson: {
      overview: 'Combine the imperative form with "bitte" to make instructions polite but direct.',
      coreRule: 'Put "bitte" (please) in the sentence to soften commands.',
      detailedExplanation: [
        'You already learned the imperative (Komm!, Gehen Sie!).',
        'By itself, it sounds harsh. Adding "bitte" makes it a standard request.',
        '"bitte" can go at the beginning, middle, or end of the sentence without changing the meaning.',
        'For extra politeness, use questions with "Könnten Sie" instead of commands.'
      ],
      memoryTips: [
        'A command without "bitte" is an order. A command with "bitte" is a request.'
      ],
      commonMistakes: [
        {
          mistake: 'Using formal commands with friends.',
          whyWrong: 'It sounds sarcastic or weirdly distant.',
          correctForm: 'Hilf mir bitte! (to a friend)'
        }
      ],
      examples: [
        { german: 'Bitte geben Sie mir das Buch.', english: 'Please give me the book.', breakdown: 'bitte at the start' },
        { german: 'Mach bitte das Fenster zu!', english: 'Please close the window!', breakdown: 'bitte in the middle' },
        { german: 'Helfen Sie mir, bitte.', english: 'Help me, please.', breakdown: 'bitte at the end' }
      ],
      comparisons: [
        {
          concept: 'Flexibility of Bitte',
          explanation: 'Just like English "Please", you can put "bitte" almost anywhere in the request.'
        }
      ],
      quickSummary: [
        'Add "bitte" to soften an imperative.',
        'Use du-form for friends, Sie-form for strangers.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What word softens a German command?',
          answer: 'bitte',
          explanation: 'It means please.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is the most appropriate way to ask a stranger to move?',
          options: ['Geh weg, bitte!', 'Gehen Sie bitte!', 'Könnten Sie bitte Platz machen?'],
          correctIndex: 2,
          explanation: '"Könnten Sie" is much more polite than a direct imperative for strangers.'
        }
      ]
    },
    reviewCards: [
      { front: 'Please close the door! (formal)', back: 'Machen Sie bitte die Tür zu!' }
    ]
  },
  {
    id: 'a1-address-nationality-profession',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Address, Nationality, Profession',
    shortDescription: 'Core patterns for introducing yourself and others.',
    whyItMatters: 'The bread and butter of your first conversations.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'introductions'],
    lesson: {
      overview: 'Introductions rely on standard verb patterns: wohnen in, kommen aus, and sein + noun.',
      coreRule: 'Do NOT use "ein/eine" when stating a profession or nationality.',
      detailedExplanation: [
        'Address: Ich wohne in [City]. Ich komme aus [Country].',
        'Exceptions for countries with articles: aus der Schweiz, aus der Türkei, aus den USA.',
        'Profession: Ich bin [Profession]. (Notice: NO "ein/eine" before the profession!).',
        'Professions change based on gender: der Lehrer (male), die Lehrerin (female - add "-in").'
      ],
      memoryTips: [
        'Drop the "a" for jobs. "I am teacher" (Ich bin Lehrer).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "Ich bin ein Arzt".',
          whyWrong: 'German omits the indefinite article for professions and nationalities.',
          correctForm: 'Ich bin Arzt.'
        },
        {
          mistake: 'Forgetting the "-in" for female professions.',
          whyWrong: 'German strongly differentiates professions by gender.',
          correctForm: 'Sie ist Ärztin.'
        }
      ],
      examples: [
        { german: 'Ich komme aus Spanien und wohne in Berlin.', english: 'I come from Spain and live in Berlin.' },
        { german: 'Sie kommt aus der Schweiz.', english: 'She comes from Switzerland.', breakdown: 'Schweiz is an exception with an article.' },
        { german: 'Ich bin Student.', english: 'I am a student.', breakdown: 'No article used.' },
        { german: 'Meine Mutter ist Lehrerin.', english: 'My mother is a teacher.', breakdown: '-in suffix for female.' }
      ],
      comparisons: [
        {
          concept: 'No "A"',
          explanation: 'English: "I am A doctor." German: "I am doctor." (Ich bin Arzt).'
        }
      ],
      quickSummary: [
        'kommen aus = to come from',
        'wohnen in = to live in',
        'Ich bin [Job]. (No "ein"!)',
        'Female jobs add -in.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is wrong with "Er ist ein Lehrer"?',
          answer: 'You do not use "ein" for professions.',
          explanation: 'It should just be "Er ist Lehrer".'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say a woman is a doctor (Arzt)?',
          options: ['Sie ist Arzt.', 'Sie ist eine Arzt.', 'Sie ist Ärztin.'],
          correctIndex: 2,
          explanation: 'Add the -in suffix for a female profession (and umlaut for this specific word).'
        }
      ]
    },
    reviewCards: [
      { front: 'I am a student (male).', back: 'Ich bin Student.' },
      { front: 'I come from the USA.', back: 'Ich komme aus den USA.' }
    ]
  },
  {
    id: 'a1-moechten-ordering',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: '"möchten" for Ordering/Requesting',
    shortDescription: 'The polite "would like".',
    whyItMatters: 'The most important verb for cafes, restaurants, and shops.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['practical', 'ordering', 'modals'],
    lesson: {
      overview: '"möchten" acts like a modal verb and is used to politely express a wish.',
      coreRule: 'ich möchte, du möchtest, er möchte... (no ending for ich/er).',
      detailedExplanation: [
        'Technically, "möchten" is the Konjunktiv II form of "mögen" (to like), but at A1, just treat it as a polite modal verb meaning "would like".',
        'Like all modals, the "ich" and "er/sie/es" forms are identical: möchte.',
        'You can use it with a noun (Ich möchte einen Kaffee) OR with an infinitive verb at the end (Ich möchte bezahlen).'
      ],
      memoryTips: [
        'möchten is the magic word for getting what you want politely.'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ich möchtet" or "er möchtet".',
          whyWrong: 'The ich and er forms end in -e (möchte).',
          correctForm: 'Er möchte zahlen.'
        }
      ],
      examples: [
        { german: 'Ich möchte einen Apfel, bitte.', english: 'I would like an apple, please.', breakdown: 'möchte + noun' },
        { german: 'Wir möchten jetzt bestellen.', english: 'We would like to order now.', breakdown: 'möchten + verb (end)' },
        { german: 'Möchtest du Wasser oder Saft?', english: 'Would you like water or juice?', breakdown: 'Question inversion.' }
      ],
      comparisons: [
        {
          concept: 'Want vs Would Like',
          explanation: '"wollen" is strong (I want). "möchten" is polite (I would like).'
        }
      ],
      quickSummary: [
        'möchten = would like.',
        'ich möchte, er möchte.',
        'Can take a noun or a verb.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Which verb do you use to politely order food?',
          answer: 'möchten (or: hätte gern)',
          explanation: 'It means "would like".'
        }
      ],
      multipleChoice: [
        {
          question: '"___ du noch etwas trinken?"',
          options: ['Möchte', 'Möchtest', 'Willst'],
          correctIndex: 1,
          explanation: 'Möchtest is the correct du-form, and is polite.'
        }
      ]
    },
    reviewCards: [
      { front: 'I would like to pay.', back: 'Ich möchte bezahlen.' }
    ]
  },
  {
    id: 'a1-zu-infinitive-optional',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'Optional Intro: "zu + infinitive"',
    shortDescription: 'A brief look at phrases like "Es ist wichtig, Deutsch zu lernen".',
    whyItMatters: 'Good to recognize, even if mastery comes at A2.',
    difficulty: 'hard',
    estimatedMinutes: 15,
    tags: ['practical', 'advanced'],
    lesson: {
      overview: 'Sometimes you connect two verbs using "zu" (to), similar to English.',
      coreRule: 'When a phrase requires "zu", the main verb goes to the very end as "zu + infinitive".',
      detailedExplanation: [
        'Used with phrases like: "Es ist wichtig..." (It is important...), "Ich habe Zeit..." (I have time...), "Ich versuche..." (I try...).',
        'Unlike modal verbs (which don\'t use "zu"), these expressions require "zu" before the infinitive at the end of the sentence.',
        'If the verb is separable, "zu" goes IN THE MIDDLE: aufzustehen, einzukaufen.'
      ],
      memoryTips: [
        'If it is not a modal verb, you probably need "zu" to connect a second verb.'
      ],
      commonMistakes: [
        {
          mistake: 'Using "zu" with modal verbs.',
          whyWrong: 'Modals (können, müssen) take the bare infinitive.',
          correctForm: 'Ich kann schwimmen. (not Ich kann zu schwimmen)'
        },
        {
          mistake: 'Putting "zu" before the prefix of a separable verb.',
          whyWrong: 'It squeezes between the prefix and the verb.',
          correctForm: 'ein-zu-kaufen'
        }
      ],
      examples: [
        { german: 'Es ist schön, dich zu sehen.', english: 'It is nice to see you.', breakdown: 'zu + sehen' },
        { german: 'Ich habe keine Zeit, heute zu kochen.', english: 'I have no time to cook today.', breakdown: 'zu + kochen' },
        { german: 'Er versucht, früh aufzustehen.', english: 'He is trying to get up early.', breakdown: 'auf + zu + stehen' }
      ],
      comparisons: [
        {
          concept: 'To do',
          explanation: 'English: "I try TO sleep." German: "Ich versuche, ZU schlafen." Very similar logic!'
        }
      ],
      quickSummary: [
        'Used with "It is...", "I have time...", "I try...".',
        'zu + infinitive goes at the end.',
        'Separable: prefix + zu + verb (einzukaufen).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Do you use "zu" after modal verbs like "müssen"?',
          answer: 'No',
          explanation: 'Modals take the bare infinitive.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct for "to clean up" (aufräumen)?',
          options: ['zu aufräumen', 'aufzuräumen', 'aufräumen zu'],
          correctIndex: 1,
          explanation: 'zu goes between the prefix and the stem of separable verbs.'
        }
      ]
    },
    reviewCards: [
      { front: 'I have time to help.', back: 'Ich habe Zeit, zu helfen.' }
    ]
  },
  {
    id: 'a1-genitive-mention',
    level: 'A1',
    category: 'Everyday Practical Grammar',
    title: 'The Genitive Case (Brief Mention)',
    shortDescription: 'Why it exists, and why you don\'t need to worry about it much at A1.',
    whyItMatters: 'Relieves stress about the 4th case and focuses on the spoken alternative (von + dative).',
    difficulty: 'easy',
    estimatedMinutes: 5,
    tags: ['practical', 'cases'],
    lesson: {
      overview: 'German has a 4th case called the Genitive, used to show possession (like the English \'s).',
      coreRule: 'At A1 level, you can almost entirely avoid it by using "von" + Dative.',
      detailedExplanation: [
        'The Genitive shows possession: "das Auto des Mannes" (the car of the man).',
        'However, in spoken German, people frequently replace it with "von" (of) + Dative: "das Auto von dem Mann".',
        'At the A1 beginner level, stick to "von + Dative". You will learn the actual Genitive endings later in A2/B1.',
        'The only common Genitive you see at A1 is adding an "s" to proper names: "Annas Buch" (Anna\'s book).'
      ],
      memoryTips: [
        'Genitive = the fancy way. "von" + Dative = the everyday way.'
      ],
      commonMistakes: [
        {
          mistake: 'Using an apostrophe for names.',
          whyWrong: 'German does not use an apostrophe for possession.',
          correctForm: 'Marias Auto (not Maria\'s Auto)'
        }
      ],
      examples: [
        { german: 'Das ist Annas Hund.', english: 'That is Anna\'s dog.', breakdown: 'Name + s' },
        { german: 'Das Fahrrad von meinem Bruder ist kaputt.', english: 'The bicycle of my brother (my brother\'s bike) is broken.', breakdown: 'Using von + dative instead of genitive.' }
      ],
      comparisons: [
        {
          concept: 'The apostrophe',
          explanation: 'English: Tom\'s cat. German: Toms Katze.'
        }
      ],
      quickSummary: [
        'Genitive shows possession.',
        'Just add "s" to names (no apostrophe).',
        'For regular nouns, just use "von" + Dative for now.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does German use an apostrophe for possession (e.g., Peter\'s)?',
          answer: 'No',
          explanation: 'Just add the "s" directly: Peters.'
        }
      ],
      multipleChoice: [
        {
          question: 'What is the spoken alternative to the Genitive case?',
          options: ['aus + Dative', 'von + Dative', 'für + Accusative'],
          correctIndex: 1,
          explanation: '"von dem Mann" means "of the man".'
        }
      ]
    },
    reviewCards: [
      { front: 'Peter\'s car', back: 'Peters Auto' },
      { front: 'The car of the man (using von)', back: 'Das Auto von dem Mann' }
    ]
  }
];

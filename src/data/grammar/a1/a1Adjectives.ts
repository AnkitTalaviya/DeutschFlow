import { GrammarTopic } from '../../../types/grammar';

export const a1Adjectives: GrammarTopic[] = [
  {
    id: 'a1-adjectives-predicate',
    level: 'A1',
    category: 'Adjectives, Adverbs & Descriptions',
    title: 'Basic Adjective Use in Predicate Position',
    shortDescription: 'Using adjectives without endings (e.g., Das Auto ist schnell).',
    whyItMatters: 'The easiest way to describe things.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['adjectives'],
    lesson: {
      overview: 'When an adjective comes AFTER the verb "to be" (sein), it does not take any endings.',
      coreRule: 'Predicate adjectives remain in their base dictionary form, regardless of the noun\'s gender or plurality.',
      detailedExplanation: [
        'A predicate adjective describes the subject but is separated from it by a verb (usually sein, werden, or bleiben).',
        'In these cases, you do NOT need to worry about gender, case, or plural forms. The adjective stays exactly as you learned it.',
        'This is the simplest way to describe something in German.'
      ],
      memoryTips: [
        'If the adjective is alone at the end of the sentence, leave it alone.'
      ],
      commonMistakes: [
        {
          mistake: 'Adding an ending to a predicate adjective.',
          whyWrong: 'Endings are only needed when the adjective is directly in front of the noun.',
          correctForm: 'Die Blume ist schön. (not schöne)'
        }
      ],
      examples: [
        { german: 'Der Hund ist groß.', english: 'The dog is big.', breakdown: 'groß = base form.' },
        { german: 'Die Katze ist klein.', english: 'The cat is small.', breakdown: 'klein = base form.' },
        { german: 'Die Autos sind schnell.', english: 'The cars are fast.', breakdown: 'schnell = base form, even though Autos is plural.' },
        { german: 'Das Wetter wird besser.', english: 'The weather is getting better.', breakdown: 'besser = base form.' }
      ],
      comparisons: [
        {
          concept: 'No Plural Adjectives',
          explanation: 'Unlike in Spanish or French, predicate adjectives in German do not become plural when the noun is plural.'
        }
      ],
      quickSummary: [
        'Adjectives after "sein" don\'t change.',
        'No gender endings.',
        'No plural endings.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does the adjective change in "Die Häuser sind groß"?',
          answer: 'No',
          explanation: 'It is a predicate adjective, so it stays in the base form.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct?',
          options: ['Die Frauen sind netten.', 'Die Frauen sind nette.', 'Die Frauen sind nett.'],
          correctIndex: 2,
          explanation: 'nett takes no ending because it comes after the verb "sind".'
        }
      ]
    },
    reviewCards: [
      { front: 'Rule for adjectives after "ist" / "sind"?', back: 'No endings (base form)' }
    ]
  },
  {
    id: 'a1-adjectives-attributive',
    level: 'A1',
    category: 'Adjectives, Adverbs & Descriptions',
    title: 'Basic Adjective Use Before Nouns',
    shortDescription: 'A gentle intro to adjective endings.',
    whyItMatters: 'To describe specific items (e.g., the fast car, a good book).',
    difficulty: 'hard',
    estimatedMinutes: 20,
    tags: ['adjectives', 'endings'],
    lesson: {
      overview: 'When an adjective is placed DIRECTLY in front of a noun, it must take an ending.',
      coreRule: 'After a definite article (der/die/das), add -e (nominative sing.). After an indefinite article (ein), add the gender marker (-er, -e, -es).',
      detailedExplanation: [
        'This is known as Attributive Adjective Declension.',
        'Rule 1 (After der/die/das in Nominative): The article already shows the gender, so the adjective gets a lazy "-e". (der gute Mann, die schöne Frau, das kleine Kind).',
        'Rule 2 (After ein in Nominative): "ein" doesn\'t show if it\'s masculine or neuter. So the adjective must do the work! Masculine gets "-er", Neuter gets "-es". Feminine "eine" already shows the gender, so the adjective gets a lazy "-e".',
        '- ein guter Mann (m)',
        '- eine schöne Frau (f)',
        '- ein kleines Kind (n)'
      ],
      memoryTips: [
        'If the article does the heavy lifting (der/die/das/eine), the adjective is lazy and just takes "-e". If the article is lazy (ein), the adjective works hard (-er, -es).'
      ],
      commonMistakes: [
        {
          mistake: 'Saying "ein gut Mann".',
          whyWrong: '"ein" hides the masculine gender. The adjective must show it with "-er".',
          correctForm: 'ein guter Mann'
        }
      ],
      examples: [
        { german: 'der rote Apfel', english: 'the red apple', breakdown: 'der + rot + e + Apfel' },
        { german: 'ein roter Apfel', english: 'a red apple', breakdown: 'ein + rot + er + Apfel' },
        { german: 'das schnelle Auto', english: 'the fast car', breakdown: 'das + schnell + e + Auto' },
        { german: 'ein schnelles Auto', english: 'a fast car', breakdown: 'ein + schnell + es + Auto' }
      ],
      comparisons: [
        {
          concept: 'Tag Team',
          explanation: 'The article and the adjective work as a team. At least ONE of them must clearly show the gender of the noun.'
        }
      ],
      quickSummary: [
        'After der/die/das (Nom): add -e.',
        'After ein (Nom): add -er (masc), -e (fem), -es (neuter).'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What is the ending for an adjective after "das" in nominative?',
          answer: '-e',
          explanation: 'das große Haus. The article does the work.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which is correct for a neuter noun (das Buch)?',
          options: ['ein gutes Buch', 'ein gute Buch', 'ein guter Buch'],
          correctIndex: 0,
          explanation: '"ein" does not show it is neuter, so the adjective must take "-es" -> gutes.'
        }
      ]
    },
    reviewCards: [
      { front: 'a good man (der Mann)', back: 'ein guter Mann' },
      { front: 'the good man', back: 'der gute Mann' },
      { front: 'a fast car (das Auto)', back: 'ein schnelles Auto' }
    ]
  },
  {
    id: 'a1-comparatives',
    level: 'A1',
    category: 'Adjectives, Adverbs & Descriptions',
    title: 'Comparatives',
    shortDescription: 'Saying bigger, faster, better (größer, schneller, besser).',
    whyItMatters: 'Essential for making comparisons.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['adjectives', 'comparisons'],
    lesson: {
      overview: 'To say something is "more" or "-er", add "-er" to the adjective and use "als" (than).',
      coreRule: 'Adjective + er + als.',
      detailedExplanation: [
        'Just like in English (fast -> faster), add "-er" to the end of the adjective.',
        'To say "than", use "als". (schneller als = faster than).',
        'Many short adjectives with a, o, or u get an umlaut in the comparative (alt -> älter, groß -> größer, jung -> jünger).',
        'Irregular: gut -> besser (better), viel -> mehr (more), gern -> lieber (prefer).'
      ],
      memoryTips: [
        'als = than. wie = as. (Bigger THAN = größer ALS. As big AS = so groß WIE).'
      ],
      commonMistakes: [
        {
          mistake: 'Using "wie" instead of "als" for comparatives.',
          whyWrong: 'Colloquially some Germans make this mistake, but grammatically "als" is for differences, "wie" is for equality.',
          correctForm: 'Er ist älter als ich. (not älter wie ich)'
        },
        {
          mistake: 'Using "mehr" (more) + adjective.',
          whyWrong: 'English says "more beautiful". German says "schöner". Never say "mehr schön".',
          correctForm: 'Sie ist schöner.'
        }
      ],
      examples: [
        { german: 'Der Zug ist schneller als der Bus.', english: 'The train is faster than the bus.', breakdown: 'schnell + er + als' },
        { german: 'Ich bin älter als mein Bruder.', english: 'I am older than my brother.', breakdown: 'alt + umlaut + er' },
        { german: 'Pizza ist besser als Suppe.', english: 'Pizza is better than soup.', breakdown: 'gut -> besser (irregular)' },
        { german: 'Ich trinke lieber Tee als Kaffee.', english: 'I prefer drinking tea to coffee.', breakdown: 'gern -> lieber (irregular)' }
      ],
      comparisons: [
        {
          concept: 'No "more"',
          explanation: 'English uses "more" for long words (more interesting). German ALWAYS uses "-er" (interessanter).'
        }
      ],
      quickSummary: [
        'Add -er to the adjective.',
        'Use "als" for "than".',
        'Short words often get an umlaut (groß -> größer).',
        'gut -> besser, viel -> mehr, gern -> lieber.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What word means "than" in German comparatives?',
          answer: 'als',
          explanation: 'größer als = bigger than.'
        }
      ],
      multipleChoice: [
        {
          question: 'How do you say "more expensive"? (teuer = expensive)',
          options: ['mehr teuer', 'teurer', 'teuerer'],
          correctIndex: 1,
          explanation: 'Drop the e before the r, add -er: teurer.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: 'Mein Auto ist ___ als dein Auto. (smaller - klein)',
          answer: 'kleiner',
          explanation: 'klein + er = kleiner.'
        }
      ]
    },
    reviewCards: [
      { front: 'Comparative of gut', back: 'besser' },
      { front: 'Comparative of groß', back: 'größer' },
      { front: 'older than', back: 'älter als' }
    ]
  },
  {
    id: 'a1-superlatives',
    level: 'A1',
    category: 'Adjectives, Adverbs & Descriptions',
    title: 'Superlatives',
    shortDescription: 'Basic spoken patterns like "am größten", "am schnellsten".',
    whyItMatters: 'For saying what is the best, biggest, or most.',
    difficulty: 'medium',
    estimatedMinutes: 15,
    tags: ['adjectives', 'comparisons'],
    lesson: {
      overview: 'To say something is "the most" or "-est", use "am" + Adjective + "sten".',
      coreRule: 'am + [adjective]-sten.',
      detailedExplanation: [
        'When the superlative is used at the end of a sentence (predicate), it uses the "am ...-sten" formula.',
        'Just like comparatives, short adjectives with a, o, or u get an umlaut (groß -> am größten).',
        'If the word ends in -t, -d, or -s, add an extra "e" before the "sten" (alt -> am ältesten).',
        'Irregular: gut -> am besten (best), viel -> am meisten (most), gern -> am liebsten (favorite).'
      ],
      memoryTips: [
        'Always wrap it: "am" on the left, "sten" on the right.'
      ],
      commonMistakes: [
        {
          mistake: 'Forgetting the "am".',
          whyWrong: 'Without "am", it is grammatically incomplete in the predicate position.',
          correctForm: 'Er ist am schnellsten. (not Er ist schnellsten)'
        }
      ],
      examples: [
        { german: 'Der Gepard ist am schnellsten.', english: 'The cheetah is the fastest.', breakdown: 'am + schnell + sten' },
        { german: 'Dieser Kuchen ist am besten.', english: 'This cake is the best.', breakdown: 'gut -> am besten' },
        { german: 'Ich trinke am liebsten Wasser.', english: 'I prefer drinking water the most.', breakdown: 'gern -> lieber -> am liebsten' },
        { german: 'Der Mount Everest ist am höchsten.', english: 'Mount Everest is the highest.', breakdown: 'hoch -> höher -> am höchsten (irregular)' }
      ],
      comparisons: [
        {
          concept: 'The -est',
          explanation: 'English: "He is the fastest". German: "He is at-the fast-est" (Er ist am schnellsten).'
        }
      ],
      quickSummary: [
        'Formula: am + Adjective + sten.',
        'gut -> am besten',
        'gern -> am liebsten'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'What comes before the superlative adjective?',
          answer: 'am',
          explanation: 'You must use "am" (e.g., am größten).'
        }
      ],
      multipleChoice: [
        {
          question: 'What is the superlative of "gut"?',
          options: ['am gutesten', 'am bessersten', 'am besten'],
          correctIndex: 2,
          explanation: 'gut -> besser -> am besten.'
        }
      ]
    },
    reviewCards: [
      { front: 'Superlative of gut (the best)', back: 'am besten' },
      { front: 'Superlative of schnell (the fastest)', back: 'am schnellsten' }
    ]
  },
  {
    id: 'a1-colors-adjectives',
    level: 'A1',
    category: 'Adjectives, Adverbs & Descriptions',
    title: 'Colors and Descriptive Adjectives',
    shortDescription: 'Using common adjectives as grammar building blocks.',
    whyItMatters: 'Useful vocabulary wrapped in grammar practice.',
    difficulty: 'easy',
    estimatedMinutes: 10,
    tags: ['adjectives', 'vocabulary'],
    lesson: {
      overview: 'Colors are normal adjectives and follow all the rules of predicate and attributive adjectives.',
      coreRule: 'Colors don\'t change after "ist", but get endings when placed before a noun.',
      detailedExplanation: [
        'Common colors: rot (red), blau (blue), grün (green), gelb (yellow), schwarz (black), weiß (white), grau (gray), braun (brown).',
        'Predicate: "Das Auto ist rot." (No ending).',
        'Attributive: "Das rote Auto." (Gets an ending).',
        'Exceptions: Rosa (pink), lila (purple), and orange usually do NOT take endings in standard spoken German (das rosa Hemd).'
      ],
      memoryTips: [
        'Practice colors by looking around the room and saying "Das ist ein rotes Buch" or "Der Tisch ist braun".'
      ],
      commonMistakes: [
        {
          mistake: 'Adding endings to rosa, lila, or orange.',
          whyWrong: 'These borrowed color words often remain uninflected.',
          correctForm: 'das orange Auto (not oranges)'
        }
      ],
      examples: [
        { german: 'Der Himmel ist blau.', english: 'The sky is blue.', breakdown: 'Predicate: no ending.' },
        { german: 'Ich sehe einen schwarzen Hund.', english: 'I see a black dog.', breakdown: 'Attributive Accusative: schwarz + en.' },
        { german: 'Sie trägt ein weißes Kleid.', english: 'She is wearing a white dress.', breakdown: 'Attributive Nominative/Accusative Neuter: weiß + es.' }
      ],
      comparisons: [
        {
          concept: 'Colors as nouns',
          explanation: 'If you talk ABOUT the color ("Blue is my favorite"), it becomes a capitalized noun: "Blau ist meine Lieblingsfarbe".'
        }
      ],
      quickSummary: [
        'Treat colors exactly like other adjectives.',
        'rosa, lila, orange usually don\'t take endings.'
      ]
    },
    practice: {
      quickChecks: [
        {
          question: 'Does the color change in "Der Baum ist grün"?',
          answer: 'No',
          explanation: 'It is a predicate adjective.'
        }
      ],
      multipleChoice: [
        {
          question: '"Ich kaufe das ___ Auto." (red)',
          options: ['rot', 'rotes', 'rote'],
          correctIndex: 2,
          explanation: 'das Auto -> das rote Auto (lazy -e ending after a definite article).'
        }
      ]
    },
    reviewCards: [
      { front: 'the red apple (der Apfel)', back: 'der rote Apfel' },
      { front: 'The car is blue.', back: 'Das Auto ist blau.' }
    ]
  }
];

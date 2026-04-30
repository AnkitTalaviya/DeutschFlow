import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart5: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-particles-tone',
    category: 'Particles',
    title: 'Particles and Tone in Spoken German',
    shortDescription: 'Understand ja, doch, eben, halt, wohl, schon, denn, and mal as tone tools.',
    whyItMatters: 'Particles are small but powerful: they can make German sound warmer, impatient, obvious, skeptical, soft, or casual.',
    difficulty: 'hard',
    estimatedMinutes: 39,
    prerequisites: ['c2-register-control'],
    tags: ['particles', 'speaking', 'tone', 'register', 'idiomaticity'],
    overview: 'German particles rarely translate directly. They shape interpersonal meaning and are mostly inappropriate in formal academic writing.',
    coreRule: 'Use particles to manage tone in spoken or informal contexts, but avoid them in formal writing unless quoting speech.',
    detailedExplanation: [
      'Ja can signal shared knowledge: Das ist ja klar.',
      'Doch can correct or encourage: Komm doch mit.',
      'Eben and halt can present something as unavoidable, sometimes resigned.',
      'Wohl can express assumption; schon can soften or reassure depending on context.',
      'C2 use means recognizing tone without overusing particles.'
    ],
    structurePatterns: [
      'Das ist ja das Problem.',
      'Kommen Sie doch kurz vorbei.',
      'Das lässt sich eben nicht vermeiden.',
      'Er wird wohl später kommen.',
      'Das wird schon funktionieren.'
    ],
    memoryTips: [
      'Particles are tone, not information.',
      'In formal writing, replace particles with explicit stance.',
      'One particle can be natural; five can sound theatrical.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Maßnahme ist ja eben halt problematisch. (formal essay)',
        whyWrong: 'Particle stacking is informal and imprecise.',
        correctForm: 'Die Maßnahme ist aus mehreren Gründen problematisch.'
      },
      {
        mistake: 'Using doch as a simple translation of but.',
        whyWrong: 'Doch is often a particle or correction, not just a connector.',
        correctForm: 'Use aber/jedoch for contrast and doch for correction or tone.'
      },
      {
        mistake: 'Ignoring particles in listening.',
        whyWrong: 'You may miss attitude, irritation, reassurance, or shared knowledge.',
        correctForm: 'Listen for the tone function, not an English word.'
      }
    ],
    examples: [
      { german: 'Das ist ja genau der Punkt.', english: 'That is exactly the point, as we both know.' },
      { german: 'Kommen Sie doch morgen noch einmal vorbei.', english: 'Why not come by again tomorrow?' },
      { german: 'Das kann man eben nicht so einfach vergleichen.', english: 'You simply cannot compare that so easily.' },
      { german: 'Er wird wohl noch im Termin sein.', english: 'He is probably still in the meeting.' },
      { german: 'Das wird schon klappen.', english: 'It will work out, don’t worry.' },
      { german: 'Was meinen Sie denn mit dieser Formulierung?', english: 'What exactly do you mean by this wording?' },
      { german: 'Schicken Sie mir die Unterlagen mal kurz per E-Mail.', english: 'Just send me the documents by email quickly.' },
      { german: 'Das ist halt die Schwierigkeit bei solchen Verfahren.', english: 'That is just the difficulty with procedures like this.' },
      { german: 'Der Unterschied ist doch erheblich.', english: 'The difference is actually considerable.' },
      { german: 'In einem Gutachten würde man diese Partikel normalerweise vermeiden.', english: 'In an expert report, one would normally avoid these particles.' }
    ],
    quickSummary: [
      'Particles shape tone and relationship.',
      'They are mostly spoken or informal.',
      'Formal writing uses explicit stance instead.',
      'C2 learners should understand them before using them heavily.'
    ],
    relatedTopics: ['c2-register-control', 'c2-idioms-figurative-language', 'c2-meaning-differences']
  }),
  createC2Topic({
    id: 'c2-idioms-figurative-language',
    category: 'Idioms',
    title: 'Idioms and Figurative Language Safely Used',
    shortDescription: 'Understand advanced idioms, paraphrase them neutrally, and avoid register mistakes.',
    whyItMatters: 'Idioms can make German sound natural, but in essays and professional writing they can also sound too casual or imprecise.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['c2-register-control', 'c2-idiomatic-collocations'],
    tags: ['idioms', 'figurative language', 'speaking', 'style', 'register'],
    overview: 'C2 idiom control means understanding figurative language and deciding whether to use, soften, or paraphrase it.',
    coreRule: 'Use idioms when they fit the register; in formal writing, paraphrase them into precise neutral German.',
    detailedExplanation: [
      'Many idioms are common in speech and journalism but too informal for academic essays.',
      'A safe C2 skill is neutral paraphrase: den Nagel auf den Kopf treffen -> den Kern des Problems genau benennen.',
      'Figurative language can summarize attitude quickly, but it may reduce precision.',
      'Some idioms are register-safe in journalistic commentary but not in official letters.',
      'C2 learners should prefer fewer idioms used accurately over many idioms used approximately.'
    ],
    structurePatterns: [
      'Idiomatic: Das trifft den Nagel auf den Kopf.',
      'Neutral: Das benennt den Kern des Problems sehr genau.',
      'Idiomatic: Das geht nach hinten los.',
      'Formal: Die Maßnahme erzielt den gegenteiligen Effekt.',
      'Journalistic: Der Vorschlag stößt auf breite Kritik.'
    ],
    memoryTips: [
      'Ask whether the idiom belongs to speech, journalism, or formal writing.',
      'If unsure in an exam essay, paraphrase neutrally.',
      'Do not translate English idioms literally.'
    ],
    commonMistakes: [
      {
        mistake: 'Das ist nicht meine Tasse Tee.',
        whyWrong: 'This is a literal English idiom and not idiomatic German.',
        correctForm: 'Das ist nicht mein Fall.'
      },
      {
        mistake: 'Using a casual idiom in a formal complaint.',
        whyWrong: 'It can reduce seriousness and precision.',
        correctForm: 'Use neutral wording such as Die Leistung entspricht nicht den vereinbarten Bedingungen.'
      },
      {
        mistake: 'Overusing idioms to sound native.',
        whyWrong: 'Too many idioms sound forced and distract from the argument.',
        correctForm: 'Use idioms sparingly and register-consciously.'
      }
    ],
    examples: [
      { german: 'Diese Kritik trifft den Kern des Problems.', english: 'This criticism gets to the heart of the problem.' },
      { german: 'Der Vorschlag könnte nach hinten losgehen.', english: 'The proposal could backfire.' },
      { german: 'Die Debatte gerät zunehmend aus dem Ruder.', english: 'The debate is increasingly getting out of hand.' },
      { german: 'Das Thema wurde lange unter den Teppich gekehrt.', english: 'The issue was swept under the rug for a long time.' },
      { german: 'In einem Gutachten wäre die neutrale Formulierung vorzuziehen.', english: 'In an expert report, the neutral formulation would be preferable.' },
      { german: 'Der Plan steht auf wackeligen Beinen.', english: 'The plan rests on shaky foundations.' },
      { german: 'Formal: Die Tragfähigkeit des Plans ist fraglich.', english: 'Formal: The viability of the plan is questionable.' },
      { german: 'Die Reform stößt bei Verbänden auf breite Kritik.', english: 'The reform has met with broad criticism from associations.' },
      { german: 'Die Entscheidung hat eine Lawine von Beschwerden ausgelöst.', english: 'The decision triggered an avalanche of complaints.' },
      { german: 'Neutraler wäre: Die Entscheidung führte zu zahlreichen Beschwerden.', english: 'More neutral would be: The decision led to numerous complaints.' }
    ],
    quickSummary: [
      'Idioms are register-sensitive.',
      'Neutral paraphrase is a C2 skill.',
      'Avoid literal English idioms.',
      'Use figurative language sparingly in formal contexts.'
    ],
    relatedTopics: ['c2-register-control', 'c2-reformulation-skills', 'c2-idiomatic-collocations']
  }),
  createC2Topic({
    id: 'c2-reformulation-skills',
    category: 'Reformulation',
    title: 'C2 Reformulation Skills',
    shortDescription: 'Shift sentences between spoken, neutral, formal, academic, journalistic, and bureaucratic styles.',
    whyItMatters: 'Reformulation is the practical heart of C2: exams, essays, emails, and editing all require changing style without changing meaning.',
    difficulty: 'hard',
    estimatedMinutes: 50,
    prerequisites: ['c2-c1-c2-bridge', 'c2-nominalization-verbal-style', 'c2-register-control'],
    tags: ['reformulation', 'editing', 'register-shift', 'nominalization', 'verbalization'],
    overview: 'C2 reformulation includes compression, expansion, register shift, nominalization, verbalization, passive-active shift, and cohesion improvement.',
    coreRule: 'Preserve meaning while changing register, density, focus, or argument function.',
    detailedExplanation: [
      'Compression removes repetition and turns clauses into noun phrases when appropriate.',
      'Expansion makes hidden logic explicit for clarity or teaching.',
      'Register shift changes vocabulary, grammar, and politeness level together.',
      'Nominalization creates formal density; verbalization restores actions and responsibility.',
      'A good reformulation improves fit, not just wording.'
    ],
    structurePatterns: [
      'Spoken -> formal: Das klappt nicht. -> Diese Lösung erscheint nicht tragfähig.',
      'Clause -> noun phrase: weil die Kosten steigen -> aufgrund steigender Kosten',
      'Passive -> active: Es wurde entschieden -> Der Ausschuss entschied',
      'Formal -> plain: Eine Nachreichung ist erforderlich -> Bitte reichen Sie die Unterlagen nach.',
      'Neutral -> academic: Das zeigt -> Dies deutet darauf hin'
    ],
    memoryTips: [
      'Change one dimension at a time: register, density, focus, or stance.',
      'Check that no meaning was added accidentally.',
      'Read the new sentence aloud for rhythm.'
    ],
    commonMistakes: [
      {
        mistake: 'Only replacing words with longer synonyms.',
        whyWrong: 'Reformulation also changes structure, focus, and register.',
        correctForm: 'Adjust grammar and information flow, not just vocabulary.'
      },
      {
        mistake: 'Turning every sentence into nominal style.',
        whyWrong: 'It can reduce clarity and agency.',
        correctForm: 'Use nominal style selectively and verbalize when action matters.'
      },
      {
        mistake: 'Changing the strength of the claim.',
        whyWrong: 'A reformulation must preserve certainty and evidence level unless asked otherwise.',
        correctForm: 'Keep cautious claims cautious and strong claims supported.'
      }
    ],
    examples: [
      { german: 'Spoken: Das klappt so nicht.', english: 'Spoken: This won’t work like this.' },
      { german: 'Formal: Diese Vorgehensweise erscheint unter den gegebenen Umständen nicht tragfähig.', english: 'Formal: This approach does not appear viable under the given circumstances.' },
      { german: 'Plain: Bitte schicken Sie die fehlenden Unterlagen bis Freitag.', english: 'Plain: Please send the missing documents by Friday.' },
      { german: 'Bureaucratic: Die Nachreichung der fehlenden Unterlagen hat bis Freitag zu erfolgen.', english: 'Bureaucratic: Submission of the missing documents must take place by Friday.' },
      { german: 'Academic: Die Ergebnisse legen nahe, dass die Maßnahme nur begrenzt wirksam ist.', english: 'Academic: The results suggest that the measure is only effective to a limited extent.' },
      { german: 'Journalistic: Kritiker bezweifeln die Wirksamkeit der Maßnahme.', english: 'Journalistic: Critics doubt the effectiveness of the measure.' },
      { german: 'Nominal: Aufgrund der Verzögerung kam es zu zusätzlichen Kosten.', english: 'Nominal: Due to the delay, additional costs occurred.' },
      { german: 'Verbal: Weil sich das Verfahren verzögerte, entstanden zusätzliche Kosten.', english: 'Verbal: Because the procedure was delayed, additional costs arose.' },
      { german: 'Active: Die Verwaltung informierte die Betroffenen zu spät.', english: 'Active: The administration informed those affected too late.' },
      { german: 'Passive: Die Betroffenen wurden zu spät informiert.', english: 'Passive: Those affected were informed too late.' }
    ],
    quickSummary: [
      'Reformulation preserves meaning while changing style.',
      'C2 users shift register deliberately.',
      'Compression and expansion are both advanced skills.',
      'Always check claim strength and responsibility.'
    ],
    relatedTopics: ['c2-nominalization-verbal-style', 'c2-register-control', 'c2-error-correction-patterns']
  }),
  createC2Topic({
    id: 'c2-error-correction-patterns',
    category: 'Error Correction',
    title: 'C2 Error Correction and Stylistic Editing',
    shortDescription: 'Find errors that remain after grammar is technically correct: register mismatch, unclear reference, weak cohesion, and unnatural collocation.',
    whyItMatters: 'Advanced texts often fail not through basic errors but through unnatural phrasing, hidden ambiguity, or mismatched style.',
    difficulty: 'hard',
    estimatedMinutes: 48,
    prerequisites: ['c2-reformulation-skills', 'c2-native-like-precision'],
    tags: ['error correction', 'editing', 'style', 'collocations', 'exam writing'],
    overview: 'C2 editing checks more than grammar: register, collocation, information flow, reference clarity, connector nuance, and sentence rhythm.',
    coreRule: 'Edit in layers: meaning first, structure second, register third, details last.',
    detailedExplanation: [
      'A sentence can be grammatical and still sound translated, vague, or too heavy.',
      'Check collocations before rare vocabulary; a wrong verb-noun pair is highly noticeable.',
      'Reference chains must be clear: dieser, dabei, dadurch, damit, was, worauf all need a visible anchor.',
      'Connector nuance should match logic; however-style connectors cannot all replace each other.',
      'Final editing should reduce repetition and vary sentence openings.'
    ],
    structurePatterns: [
      'Layer 1: Does the sentence say the intended thing?',
      'Layer 2: Is the information order readable?',
      'Layer 3: Does the register fit the task?',
      'Layer 4: Are collocations and prepositions natural?',
      'Layer 5: Can one word be removed without loss?'
    ],
    memoryTips: [
      'Correctness is the floor; naturalness is the target.',
      'Read for reader effort, not only for grammar rules.',
      'The best edit often removes one unnecessary structure.'
    ],
    commonMistakes: [
      {
        mistake: 'The sentence is grammatically correct, so it must be good.',
        whyWrong: 'C2 assessment also values cohesion, register, and idiomaticity.',
        correctForm: 'Check whether the sentence sounds natural in its context.'
      },
      {
        mistake: 'Using rare words to replace clear ones.',
        whyWrong: 'Rare vocabulary can sound forced if the register does not require it.',
        correctForm: 'Prefer precise natural wording over impressive wording.'
      },
      {
        mistake: 'Unclear pronoun reference in long sentences.',
        whyWrong: 'The reader may not know what dies, dadurch, or damit refers to.',
        correctForm: 'Repeat or clarify the noun when reference becomes ambiguous.'
      }
    ],
    examples: [
      { german: 'Schwach: Die Politik macht viele Probleme.', english: 'Weak: The policy makes many problems.' },
      { german: 'Besser: Die Maßnahme führt zu erheblichen Umsetzungsproblemen.', english: 'Better: The measure leads to significant implementation problems.' },
      { german: 'Schwach: Dies ist schlecht für alle.', english: 'Weak: This is bad for everyone.' },
      { german: 'Besser: Davon betroffen sind vor allem Haushalte mit geringem Einkommen.', english: 'Better: This primarily affects low-income households.' },
      { german: 'Schwach: Jedoch ist es auch gut, jedoch gibt es Risiken.', english: 'Weak: However it is also good, however there are risks.' },
      { german: 'Besser: Zwar bietet die Lösung Vorteile, sie ist jedoch mit erheblichen Risiken verbunden.', english: 'Better: Although the solution offers advantages, it is associated with considerable risks.' },
      { german: 'Schwach: Ich schreibe Ihnen, weil ich mega unzufrieden bin.', english: 'Weak: I am writing because I am super dissatisfied.' },
      { german: 'Besser: Ich wende mich an Sie, weil die vereinbarte Leistung nicht erbracht wurde.', english: 'Better: I am contacting you because the agreed service was not provided.' },
      { german: 'Schwach: Die Durchführung der Umsetzung der Veränderung ist wichtig.', english: 'Weak: The carrying out of the implementation of the change is important.' },
      { german: 'Besser: Entscheidend ist, dass die Änderung konsequent umgesetzt wird.', english: 'Better: What is decisive is that the change is implemented consistently.' }
    ],
    quickSummary: [
      'C2 editing checks naturalness and register.',
      'Fix meaning before details.',
      'Collocation and reference clarity matter greatly.',
      'Remove needless density.'
    ],
    relatedTopics: ['c2-reformulation-skills', 'c2-native-like-precision', 'c2-connector-nuance']
  })
];

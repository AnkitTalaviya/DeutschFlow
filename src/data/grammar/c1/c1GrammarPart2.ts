import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart2: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-konjunktiv-i-advanced',
    category: 'Konjunktiv I',
    title: 'Konjunktiv I in Formal Reported Speech',
    shortDescription: 'Use Konjunktiv I to report claims in news, academic writing, minutes, and formal communication.',
    whyItMatters: 'C1 readers must know whether a text states a fact or merely reports what someone claims.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-reported-speech'],
    tags: ['Konjunktiv I', 'reported speech', 'news German', 'formal style'],
    lesson: {
      overview: 'Konjunktiv I marks reported speech without fully endorsing the statement. It is common in journalism, meeting minutes, academic summaries, and official reports.',
      coreRule: 'Use Konjunktiv I for reported claims; if the Konjunktiv I form is identical to the indicative and ambiguity matters, use Konjunktiv II as a replacement.',
      detailedExplanation: [
        'The most recognizable forms are sei, habe, werde, könne, müsse, solle, wolle, and dürfe.',
        'Third-person singular forms are especially common: er sei, sie habe, die Regierung werde.',
        'When plural forms look identical to indicative, formal German often uses Konjunktiv II: sie kämen instead of sie kommen.',
        'Konjunktiv I can appear with or without dass. Without dass, it sounds more compact and journalistic.',
        'Daily speech usually prefers dass + indicative. Using Konjunktiv I casually can sound distant or artificial.'
      ],
      structurePatterns: [
        'Er sagt, er sei informiert.',
        'Sie erklärte, sie habe die Unterlagen erhalten.',
        'Die Regierung teilte mit, die Lage werde geprüft.',
        'Sie sagten, sie kämen später. (replacement when Konjunktiv I is ambiguous)',
        'Er behauptet, dass er nichts gewusst habe.'
      ],
      memoryTips: [
        'Sei is the C1 signal form.',
        'Use Konjunktiv I to report, not to guarantee.',
        'If Konjunktiv I equals indicative, switch to Konjunktiv II for clarity.'
      ],
      commonMistakes: [
        {
          mistake: 'Using indicative in formal reporting when distance is needed.',
          whyWrong: 'Indicative can imply that the writer accepts the claim as fact.',
          correctForm: 'Der Zeuge erklärte, er habe nichts gesehen.'
        },
        {
          mistake: 'Using Konjunktiv I everywhere in spoken conversation.',
          whyWrong: 'It sounds journalistic and unnatural in many casual contexts.',
          correctForm: 'Er sagt, dass er morgen kommt.'
        },
        {
          mistake: 'Using ambiguous plural forms in formal reporting.',
          whyWrong: 'Sie kommen can be indicative or Konjunktiv I.',
          correctForm: 'Sie sagten, sie kämen morgen.'
        }
      ],
      examples: [
        { german: 'Der Sprecher erklärte, die Regierung sei zu weiteren Gesprächen bereit.', english: 'The spokesperson stated that the government was ready for further talks.', breakdown: 'Sei marks reported claim.' },
        { german: 'Die Behörde teilte mit, der Antrag werde derzeit geprüft.', english: 'The authority announced that the application was currently being reviewed.', breakdown: 'Werde + participle in reported passive.' },
        { german: 'Der Zeuge gab an, er habe den Vorfall nicht beobachtet.', english: 'The witness stated that he had not observed the incident.', breakdown: 'Habe + participle reports past claim.' },
        { german: 'Die Expertin betonte, die Daten ließen keine eindeutige Schlussfolgerung zu.', english: 'The expert emphasized that the data did not allow a clear conclusion.', breakdown: 'Konjunktiv II replacement/form for distance and formal style.' },
        { german: 'Der Minister sagte, man müsse die Ergebnisse sorgfältig prüfen.', english: 'The minister said that the results had to be examined carefully.', breakdown: 'Reported modal verb.' },
        { german: 'Die Firma erklärte, sie werde die Beschwerden intern untersuchen.', english: 'The company stated that it would investigate the complaints internally.', breakdown: 'Werden in Konjunktiv I for future/report.' },
        { german: 'Mehrere Beteiligte sagten, sie kämen mit der Entscheidung nicht zurecht.', english: 'Several participants said they could not cope with the decision.', breakdown: 'Kämen avoids ambiguous kommen.' },
        { german: 'Der Bericht kommt zu dem Schluss, die Maßnahme habe nur begrenzte Wirkung gezeigt.', english: 'The report concludes that the measure had shown only limited effect.', breakdown: 'Academic reported conclusion.' },
        { german: 'Die Universität gab bekannt, alle Prüfungen fänden wie geplant statt.', english: 'The university announced that all exams would take place as planned.', breakdown: 'Fänden replaces ambiguous finden.' }
      ],
      comparisons: [
        { concept: 'Er sagt, er sei krank vs Er sagt, dass er krank ist', explanation: 'The first is formal and distancing; the second is normal everyday reported speech.' },
        { concept: 'Konjunktiv I vs Konjunktiv II replacement', explanation: 'Konjunktiv II is used when Konjunktiv I is identical to indicative or when stronger distance is needed.' }
      ],
      quickSummary: [
        'Konjunktiv I reports claims without endorsing them.',
        'Sei, habe, werde and modal forms are central.',
        'Use Konjunktiv II when Konjunktiv I is ambiguous.',
        'Avoid Konjunktiv I overuse in casual speech.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Why use Konjunktiv I in news German?', answer: 'To report a claim without fully endorsing it.', explanation: 'It creates journalistic distance.' },
        { question: 'What is the Konjunktiv I of sein, 3rd person singular?', answer: 'sei', explanation: 'Sei is the most recognizable form.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Sprecher erklärte, die Lage ___ stabil.', answer: 'sei', explanation: 'Reported speech with sein uses sei.' },
        { sentence: 'Sie sagten, sie ___ später. (kommen, replacement form)', answer: 'kämen', explanation: 'Kämen avoids ambiguity with indicative kommen.' }
      ],
      multipleChoice: [
        { question: 'Which sentence is formal reported speech?', options: ['Er sagt, dass er kommt.', 'Er sagte, er komme morgen.', 'Er kommt morgen, sagt er.'], correctIndex: 1, explanation: 'Er komme is Konjunktiv I.' }
      ],
      sentenceBuild: [
        { prompt: 'Report formally: The company says it will review the complaint.', correctAnswer: 'Die Firma erklärt, sie werde die Beschwerde prüfen.', explanation: 'Use werde for reported future/intention.' }
      ]
    },
    reviewCards: [
      { front: 'Konjunktiv I of sein', back: 'er/sie/es sei' },
      { front: 'Ambiguous plural fallback', back: 'sie kommen -> sie kämen' }
    ],
    relatedTopics: ['c1-indirect-style-news-academic', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-konjunktiv-ii-advanced',
    category: 'Konjunktiv II',
    title: 'Advanced Konjunktiv II',
    shortDescription: 'Use Konjunktiv II for unreal past, regret, diplomatic criticism, cautious claims, and alternative forms.',
    whyItMatters: 'C1 German uses Konjunktiv II not only for politeness but also for nuanced evaluation, criticism, and hypothetical reasoning.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-konjunktiv2-advanced'],
    tags: ['Konjunktiv II', 'hypotheticals', 'diplomacy', 'academic hedging'],
    lesson: {
      overview: 'Advanced Konjunktiv II lets you discuss unreal scenarios, missed possibilities, polite disagreement, regret, and cautious academic claims.',
      coreRule: 'Use würde + infinitive for many present hypotheticals, hätte/wäre + Partizip II for unreal past, and modal-perfect structures for regret or criticism.',
      detailedExplanation: [
        'Unreal present: Wenn ich mehr Zeit hätte, würde ich ...',
        'Unreal past: Wenn ich das gewusst hätte, hätte ich ...',
        'Regret and criticism often use hätte ... sollen/können/müssen: Das hätte früher geprüft werden müssen.',
        'Original forms like käme, ginge, nähme, ließe, bliebe can sound elegant in formal German, but würde is safer when forms sound old-fashioned.',
        'Cautious claims use könnte, dürfte, ließe sich, wäre denkbar, and man könnte argumentieren.'
      ],
      structurePatterns: [
        'Wenn + subject + ... + hätte/wäre, hätte/wäre/würde + subject + ...',
        'hätte + infinitive + sollen/können/müssen',
        'Das hätte ... werden müssen.',
        'Man könnte argumentieren, dass ...',
        'Es wäre denkbar, dass ...'
      ],
      memoryTips: [
        'Past unreal uses hätte/wäre, not würde.',
        'Hätte ... sollen often criticizes a missed duty.',
        'Könnte is cautious; müsste is stronger.'
      ],
      commonMistakes: [
        {
          mistake: 'Using würde for unreal past.',
          whyWrong: 'Unreal past needs hätte/wäre + participle.',
          correctForm: 'Wenn ich das gewusst hätte, hätte ich anders entschieden.'
        },
        {
          mistake: 'Putting the modal participle in regret structures.',
          whyWrong: 'Modal regret uses double infinitive.',
          correctForm: 'Das hätte früher geprüft werden müssen.'
        },
        {
          mistake: 'Using too-direct criticism in formal contexts.',
          whyWrong: 'C1 diplomacy often softens criticism without removing meaning.',
          correctForm: 'Aus unserer Sicht hätte die Entscheidung transparenter begründet werden sollen.'
        }
      ],
      examples: [
        { german: 'Wenn ich die Folgen gekannt hätte, hätte ich anders entschieden.', english: 'If I had known the consequences, I would have decided differently.', breakdown: 'Unreal past condition and result.' },
        { german: 'Das hätte vor Vertragsabschluss genauer geprüft werden müssen.', english: 'That should have been checked more carefully before the contract was signed.', breakdown: 'Regret/criticism with passive modal.' },
        { german: 'Man könnte argumentieren, dass die Maßnahme sozial unausgewogen ist.', english: 'One could argue that the measure is socially unbalanced.', breakdown: 'Academic hedging.' },
        { german: 'Eine frühere Information wäre aus unserer Sicht hilfreich gewesen.', english: 'Earlier information would have been helpful from our point of view.', breakdown: 'Diplomatic criticism.' },
        { german: 'Ohne die Unterstützung der Kolleginnen wäre das Projekt kaum gelungen.', english: 'Without the support of the colleagues, the project would hardly have succeeded.', breakdown: 'Unreal condition without wenn.' },
        { german: 'Es ließe sich einwenden, dass die Stichprobe zu klein ist.', english: 'One could object that the sample is too small.', breakdown: 'Elegant formal alternative to würde sich einwenden lassen.' },
        { german: 'Würde man nur die Kosten betrachten, käme man zu einem anderen Ergebnis.', english: 'If one considered only the costs, one would arrive at a different result.', breakdown: 'Mixed würde and original form käme.' },
        { german: 'Die Entscheidung dürfte vor allem politisch motiviert gewesen sein.', english: 'The decision was probably primarily politically motivated.', breakdown: 'Dürfte expresses cautious probability.' },
        { german: 'Ich wünschte, die Diskussion wäre sachlicher geführt worden.', english: 'I wish the discussion had been conducted more objectively.', breakdown: 'Wish about unreal past passive.' }
      ],
      comparisons: [
        { concept: 'Könnte vs dürfte', explanation: 'Könnte expresses possibility; dürfte often expresses cautious probability.' },
        { concept: 'Würde vs original forms', explanation: 'Würde is neutral and safe; käme/ginge/nähme can sound elegant or formal when used naturally.' }
      ],
      quickSummary: [
        'Unreal past uses hätte/wäre + participle.',
        'Regret/criticism often uses hätte ... sollen/können/müssen.',
        'C1 diplomacy softens criticism with conditional wording.',
        'Cautious claims use könnte, dürfte, ließe sich, wäre denkbar.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'How do you form unreal past?', answer: 'hätte/wäre + Partizip II.', explanation: 'Würde is not the normal form for unreal past.' },
        { question: 'What does "Das hätte geprüft werden müssen" express?', answer: 'A missed necessity or criticism.', explanation: 'It says it should have been checked.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wenn ich das gewusst ___, hätte ich anders reagiert.', answer: 'hätte', explanation: 'Unreal past condition uses hätte.' },
        { sentence: 'Das hätte früher entschieden werden ___.', answer: 'müssen', explanation: 'Passive modal regret ends with werden müssen.' }
      ],
      multipleChoice: [
        { question: 'Which sentence expresses cautious academic possibility?', options: ['Das ist sicher falsch.', 'Man könnte argumentieren, dass die Daten begrenzt sind.', 'Du hast keine Ahnung.'], correctIndex: 1, explanation: 'Man könnte argumentieren hedges the claim.' }
      ],
      sentenceBuild: [
        { prompt: 'Say diplomatically: The decision should have been explained more clearly.', correctAnswer: 'Die Entscheidung hätte klarer erklärt werden sollen.', explanation: 'Use hätte + participle + werden + sollen.' }
      ]
    },
    reviewCards: [
      { front: 'Unreal past', back: 'Wenn ich das gewusst hätte, hätte ich...' },
      { front: 'Diplomatic criticism', back: 'Das hätte früher geprüft werden müssen.' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-passive-advanced']
  }),
  createC1Topic({
    id: 'c1-indirect-style-news-academic',
    category: 'Formal German',
    title: 'Indirect Style in News and Academic German',
    shortDescription: 'Recognize and produce indirect style in reports, minutes, research summaries, and formal statements.',
    whyItMatters: 'C1 texts often summarize positions without saying whether the writer agrees. This is a core reading skill for news and academic German.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['c1-konjunktiv-i-advanced'],
    tags: ['reported speech', 'news', 'academic German', 'indirect style'],
    lesson: {
      overview: 'Indirect style combines reporting verbs, Konjunktiv I, nominal phrases, passive, and cautious connectors to summarize claims precisely.',
      coreRule: 'Use indirect style to attribute claims clearly: name the source, mark reported information, and avoid mixing your evaluation with the reported position.',
      detailedExplanation: [
        'Reporting verbs include erklären, betonen, angeben, mitteilen, behaupten, einräumen, fordern, warnen, and darauf hinweisen.',
        'The choice of reporting verb adds stance. Behaupten is more skeptical than erklären; einräumen signals concession.',
        'Indirect questions use ob/w-words and can combine with Konjunktiv I in formal writing.',
        'Reported commands or recommendations often use sollen.',
        'Academic summaries often use formulas like Die Studie kommt zu dem Schluss, dass ... or Die Autorin weist darauf hin, dass ...'
      ],
      structurePatterns: [
        'Quelle + erklärt/betont/gibt an, + Konjunktiv I',
        'Quelle + weist darauf hin, dass ...',
        'Quelle + fordert, + subject + solle/sollten ...',
        'Die Studie kommt zu dem Ergebnis, dass ...',
        'Dem Bericht zufolge + V2'
      ],
      memoryTips: [
        'Reporting verbs carry attitude.',
        'Behaupten creates more distance than sagen.',
        'Sollen is the workhorse for reported demands.'
      ],
      commonMistakes: [
        {
          mistake: 'Using one reporting verb for every source.',
          whyWrong: 'Sagen is often too vague for C1 writing.',
          correctForm: 'Use betonen, einräumen, fordern, warnen, angeben, darlegen, darauf hinweisen.'
        },
        {
          mistake: 'Blending your own opinion with reported claims.',
          whyWrong: 'Academic summaries must separate source position and evaluation.',
          correctForm: 'Die Autorin argumentiert, dass ...; kritisch bleibt jedoch ...'
        },
        {
          mistake: 'Forgetting sollen in reported commands.',
          whyWrong: 'Reported demands often use sollen.',
          correctForm: 'Die Behörde forderte, die Unterlagen sollten nachgereicht werden.'
        }
      ],
      examples: [
        { german: 'Die Studie kommt zu dem Ergebnis, flexible Arbeitszeiten erhöhten die Zufriedenheit.', english: 'The study concludes that flexible working hours increase satisfaction.', breakdown: 'Academic summary with Konjunktiv I replacement-style form.' },
        { german: 'Der Autor weist darauf hin, dass die Daten nur begrenzt aussagekräftig seien.', english: 'The author points out that the data is only of limited significance.', breakdown: 'Reporting formula plus reported evaluation.' },
        { german: 'Die Ministerin räumte ein, es habe Fehler in der Kommunikation gegeben.', english: 'The minister conceded that there had been errors in communication.', breakdown: 'Einräumen signals concession.' },
        { german: 'Der Verband fordert, die Kosten sollten gerechter verteilt werden.', english: 'The association demands that the costs should be distributed more fairly.', breakdown: 'Reported demand with sollen and passive.' },
        { german: 'Dem Bericht zufolge ist die Zahl der Beschwerden deutlich gestiegen.', english: 'According to the report, the number of complaints has increased significantly.', breakdown: 'Source phrase without Konjunktiv I, still attributed.' },
        { german: 'Mehrere Expertinnen warnten, die Maßnahme könne unbeabsichtigte Folgen haben.', english: 'Several experts warned that the measure could have unintended consequences.', breakdown: 'Reported warning with modal Konjunktiv.' },
        { german: 'Die Verwaltung teilte mit, ob weitere Nachweise erforderlich seien, werde im Einzelfall geprüft.', english: 'The administration announced that whether further evidence was required would be checked case by case.', breakdown: 'Reported indirect question with Konjunktiv I.' },
        { german: 'Der Zeuge behauptete, er sei zum Zeitpunkt des Vorfalls nicht vor Ort gewesen.', english: 'The witness claimed he had not been on site at the time of the incident.', breakdown: 'Behauptete creates distance.' },
        { german: 'Die Autorin argumentiert, der Begriff müsse enger definiert werden.', english: 'The author argues that the term must be defined more narrowly.', breakdown: 'Reported academic argument with modal passive.' }
      ],
      comparisons: [
        { concept: 'Betonen vs einräumen', explanation: 'Betonen highlights what the source stresses; einräumen reports a concession or admission.' },
        { concept: 'Dem Bericht zufolge vs Der Bericht sagt', explanation: 'Dem Bericht zufolge is more concise and formal.' }
      ],
      quickSummary: [
        'Indirect style attributes claims to sources.',
        'Reporting verbs express stance and function.',
        'Konjunktiv I marks distance in formal reports.',
        'Academic summaries separate source claim from your evaluation.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Which verb is more skeptical: erklären or behaupten?', answer: 'Behaupten.', explanation: 'It suggests the claim may be disputed.' },
        { question: 'What modal is common in reported demands?', answer: 'Sollen.', explanation: 'Reported commands/recommendations often use sollen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Verband forderte, die Kosten ___ gerechter verteilt werden.', answer: 'sollten', explanation: 'Reported demand with sollen.' },
        { sentence: 'Die Ministerin räumte ein, es ___ Fehler gegeben.', answer: 'habe', explanation: 'Konjunktiv I perfect with habe.' }
      ],
      multipleChoice: [
        { question: 'Which source phrase is most formal?', options: ['Der Bericht sagt', 'Dem Bericht zufolge', 'Der Bericht redet davon'], correctIndex: 1, explanation: 'Dem Bericht zufolge is a formal source phrase.' }
      ],
      sentenceBuild: [
        { prompt: 'Report formally: The expert warns that the measure could have consequences.', correctAnswer: 'Die Expertin warnt, die Maßnahme könne Folgen haben.', explanation: 'Use könne for reported modal possibility.' }
      ]
    },
    reviewCards: [
      { front: 'Reported demand', back: 'fordern, ... solle/sollten ...' },
      { front: 'Formal source phrase', back: 'Dem Bericht zufolge ...' }
    ],
    relatedTopics: ['c1-konjunktiv-i-advanced', 'c1-formal-written-german']
  })
];

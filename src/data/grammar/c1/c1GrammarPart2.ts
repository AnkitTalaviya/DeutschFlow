import { GrammarTopic } from '../../../types/grammar';
import { createC1Topic } from './c1GrammarHelpers';

export const c1GrammarPart2: GrammarTopic[] = [
  createC1Topic({
    id: 'c1-konjunktiv-i-advanced',
    category: 'Konjunktiv I',
    title: 'Konjunktiv I in der formellen indirekten Rede',
    shortDescription: 'Mit dem Konjunktiv I Aussagen in Nachrichten, wissenschaftlichen Texten, Protokollen und offiziellen Mitteilungen wiedergeben.',
    whyItMatters: 'Auf C1 musst du erkennen, ob ein Text eine Tatsache nennt oder nur wiedergibt, was jemand behauptet.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['b2-reported-speech'],
    tags: ['Konjunktiv I', 'reported speech', 'news German', 'formal style'],
    lesson: {
      overview: 'Der Konjunktiv I kennzeichnet die indirekte Rede, ohne die Aussage voll zu übernehmen. Er ist häufig im Journalismus, in Protokollen, in wissenschaftlichen Zusammenfassungen und in offiziellen Berichten.',
      coreRule: 'Nimm den Konjunktiv I für weitergegebene Aussagen; ist die Form gleich wie der Indikativ und ist die Eindeutigkeit wichtig, nimm den Konjunktiv II als Ersatz.',
      detailedExplanation: [
        'Die deutlichsten Formen sind sei, habe, werde, könne, müsse, solle, wolle und dürfe.',
        'Besonders häufig sind die Formen der 3. Person Singular: er sei, sie habe, die Regierung werde.',
        'Wenn die Plural-Formen gleich wie der Indikativ aussehen, nimmt formelles Deutsch oft den Konjunktiv II: „sie kämen“ statt „sie kommen“.',
        'Der Konjunktiv I steht mit oder ohne „dass“. Ohne „dass“ klingt er kompakter und journalistischer.',
        'Im Alltag nimmt man meistens „dass“ + Indikativ. Ein lockerer Konjunktiv I klingt distanziert oder künstlich.'
      ],
      structurePatterns: [
        'Er sagt, er sei informiert.',
        'Sie erklärte, sie habe die Unterlagen erhalten.',
        'Die Regierung teilte mit, die Lage werde geprüft.',
        'Sie sagten, sie kämen später. (Ersatz, wenn der Konjunktiv I mehrdeutig ist)',
        'Er behauptet, dass er nichts gewusst habe.'
      ],
      memoryTips: [
        '„sei“ ist die deutlichste C1-Signalform.',
        'Nimm den Konjunktiv I zum Wiedergeben, nicht zum Garantieren.',
        'Ist der Konjunktiv I gleich wie der Indikativ, wechsle zum Konjunktiv II.'
      ],
      commonMistakes: [
        {
          mistake: 'In formellen Berichten den Indikativ benutzen, obwohl Distanz nötig ist.',
          whyWrong: 'Der Indikativ kann bedeuten, dass der Schreiber die Aussage als Tatsache akzeptiert.',
          correctForm: 'Der Zeuge erklärte, er habe nichts gesehen.'
        },
        {
          mistake: 'Den Konjunktiv I überall im Gespräch benutzen.',
          whyWrong: 'Er klingt journalistisch und in vielen lockeren Situationen unnatürlich.',
          correctForm: 'Er sagt, dass er morgen kommt.'
        },
        {
          mistake: 'In formellen Berichten mehrdeutige Plural-Formen benutzen.',
          whyWrong: '„sie kommen“ kann Indikativ oder Konjunktiv I sein.',
          correctForm: 'Sie sagten, sie kämen morgen.'
        }
      ],
      examples: [
        { german: 'Der Sprecher erklärte, die Regierung sei zu weiteren Gesprächen bereit.', english: '„sei“ kennzeichnet die weitergegebene Aussage.', breakdown: 'sei (indirekte Rede).' },
        { german: 'Die Behörde teilte mit, der Antrag werde derzeit geprüft.', english: '„werde“ + Partizip im weitergegebenen Passiv.', breakdown: 'werde + Partizip.' },
        { german: 'Der Zeuge gab an, er habe den Vorfall nicht beobachtet.', english: '„habe“ + Partizip gibt eine Aussage über die Vergangenheit wieder.', breakdown: 'habe + Partizip.' },
        { german: 'Die Expertin betonte, die Daten ließen keine eindeutige Schlussfolgerung zu.', english: 'Der Konjunktiv II als Ersatzform — für Distanz und formellen Stil.', breakdown: 'ließen (Ersatzform).' },
        { german: 'Der Minister sagte, man müsse die Ergebnisse sorgfältig prüfen.', english: 'Ein weitergegebenes Modalverb.', breakdown: 'müsse (Modalverb).' },
        { german: 'Die Firma erklärte, sie werde die Beschwerden intern untersuchen.', english: '„werde“ im Konjunktiv I für Zukunft/Bericht.', breakdown: 'werde (Zukunft).' },
        { german: 'Mehrere Beteiligte sagten, sie kämen mit der Entscheidung nicht zurecht.', english: '„kämen“ vermeidet das mehrdeutige „kommen“.', breakdown: 'kämen (Ersatzform).' },
        { german: 'Der Bericht kommt zu dem Schluss, die Maßnahme habe nur begrenzte Wirkung gezeigt.', english: 'Eine wissenschaftliche, weitergegebene Schlussfolgerung.', breakdown: 'habe … gezeigt.' },
        { german: 'Die Universität gab bekannt, alle Prüfungen fänden wie geplant statt.', english: '„fänden“ ersetzt das mehrdeutige „finden“.', breakdown: 'fänden (Ersatzform).' }
      ],
      comparisons: [
        { concept: '„Er sagt, er sei krank“ oder „Er sagt, dass er krank ist“?', explanation: 'Das Erste ist formell und distanziert; das Zweite ist normale, alltägliche indirekte Rede.' },
        { concept: 'Konjunktiv I oder Konjunktiv II als Ersatz?', explanation: 'Den Konjunktiv II nimmt man, wenn der Konjunktiv I gleich wie der Indikativ ist oder mehr Distanz nötig ist.' }
      ],
      quickSummary: [
        'Der Konjunktiv I gibt Aussagen wieder, ohne sie zu übernehmen.',
        'sei, habe, werde und die Modalformen sind zentral.',
        'Nimm den Konjunktiv II, wenn der Konjunktiv I mehrdeutig ist.',
        'Benutze den Konjunktiv I im Gespräch nicht zu viel.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Warum nimmt man den Konjunktiv I im Nachrichtendeutsch?', answer: 'Um eine Aussage wiederzugeben, ohne sie voll zu übernehmen.', explanation: 'Er schafft journalistische Distanz.' },
        { question: 'Wie heißt der Konjunktiv I von „sein“ in der 3. Person Singular?', answer: 'sei', explanation: '„sei“ ist die deutlichste Form.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Sprecher erklärte, die Lage ___ stabil.', answer: 'sei', explanation: 'Indirekte Rede mit „sein“ nimmt „sei“.' },
        { sentence: 'Sie sagten, sie ___ später. (kommen, Ersatzform)', answer: 'kämen', explanation: '„kämen“ vermeidet die Mehrdeutigkeit mit dem Indikativ „kommen“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz ist formelle indirekte Rede?', options: ['Er sagt, dass er kommt.', 'Er sagte, er komme morgen.', 'Er kommt morgen, sagt er.'], correctIndex: 1, explanation: '„er komme“ ist Konjunktiv I.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib formell wieder: Die Firma sagt: „Wir werden die Beschwerde prüfen.“', correctAnswer: 'Die Firma erklärt, sie werde die Beschwerde prüfen.', explanation: '„werde“ für die weitergegebene Absicht/Zukunft.' }
      ]
    },
    reviewCards: [
      { front: 'Konjunktiv I von „sein“', back: 'er/sie/es sei' },
      { front: 'Ersatz bei mehrdeutigem Plural', back: 'sie kommen → sie kämen' }
    ],
    relatedTopics: ['c1-indirect-style-news-academic', 'c1-formal-written-german']
  }),
  createC1Topic({
    id: 'c1-konjunktiv-ii-advanced',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II auf hohem Niveau',
    shortDescription: 'Konjunktiv II für die irreale Vergangenheit, Bedauern, diplomatische Kritik, vorsichtige Aussagen und elegante Formen.',
    whyItMatters: 'Auf C1 dient der Konjunktiv II nicht nur der Höflichkeit, sondern auch der feinen Bewertung, der Kritik und dem hypothetischen Denken.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['b2-konjunktiv2-advanced'],
    tags: ['Konjunktiv II', 'hypotheticals', 'diplomacy', 'academic hedging'],
    lesson: {
      overview: 'Der anspruchsvolle Konjunktiv II lässt dich über irreale Situationen, verpasste Möglichkeiten, höflichen Widerspruch, Bedauern und vorsichtige wissenschaftliche Aussagen sprechen.',
      coreRule: '„würde“ + Infinitiv für viele Hypothesen der Gegenwart, hätte/wäre + Partizip II für die irreale Vergangenheit, und Modal-Perfekt-Formen für Bedauern oder Kritik.',
      detailedExplanation: [
        'Irreale Gegenwart: Wenn ich mehr Zeit hätte, würde ich …',
        'Irreale Vergangenheit: Wenn ich das gewusst hätte, hätte ich …',
        'Bedauern und Kritik stehen oft mit „hätte … sollen/können/müssen“: Das hätte früher geprüft werden müssen.',
        'Ursprüngliche Formen wie käme, ginge, nähme, ließe, bliebe klingen im formellen Deutsch elegant; „würde“ ist sicherer, wenn die Form altmodisch klingt.',
        'Vorsichtige Aussagen nehmen könnte, dürfte, „ließe sich“, „wäre denkbar“ und „man könnte argumentieren“.'
      ],
      structurePatterns: [
        'Wenn + Subjekt + … + hätte/wäre, hätte/wäre/würde + Subjekt + …',
        'hätte + Infinitiv + sollen/können/müssen',
        'Das hätte … werden müssen.',
        'Man könnte argumentieren, dass …',
        'Es wäre denkbar, dass …'
      ],
      memoryTips: [
        'Die irreale Vergangenheit nimmt hätte/wäre, nicht „würde“.',
        '„hätte … sollen“ kritisiert oft eine verpasste Pflicht.',
        '„könnte“ ist vorsichtig; „müsste“ ist stärker.'
      ],
      commonMistakes: [
        {
          mistake: '„würde“ für die irreale Vergangenheit benutzen.',
          whyWrong: 'Die irreale Vergangenheit braucht hätte/wäre + Partizip.',
          correctForm: 'Wenn ich das gewusst hätte, hätte ich anders entschieden.'
        },
        {
          mistake: 'In Bedauern-Formen das Modalverb als Partizip setzen.',
          whyWrong: 'Modales Bedauern nimmt den doppelten Infinitiv.',
          correctForm: 'Das hätte früher geprüft werden müssen.'
        },
        {
          mistake: 'In formellen Situationen zu direkte Kritik benutzen.',
          whyWrong: 'C1-Diplomatie mildert die Kritik ab, ohne die Bedeutung zu verlieren.',
          correctForm: 'Aus unserer Sicht hätte die Entscheidung transparenter begründet werden sollen.'
        }
      ],
      examples: [
        { german: 'Wenn ich die Folgen gekannt hätte, hätte ich anders entschieden.', english: 'Irreale Bedingung und Folge in der Vergangenheit.', breakdown: 'hätte … + hätte …' },
        { german: 'Das hätte vor Vertragsabschluss genauer geprüft werden müssen.', english: 'Bedauern/Kritik mit Passiv und Modalverb.', breakdown: 'hätte … werden müssen.' },
        { german: 'Man könnte argumentieren, dass die Maßnahme sozial unausgewogen ist.', english: 'Eine vorsichtige wissenschaftliche Aussage.', breakdown: 'man könnte argumentieren.' },
        { german: 'Eine frühere Information wäre aus unserer Sicht hilfreich gewesen.', english: 'Diplomatische Kritik.', breakdown: 'wäre … gewesen (diplomatisch).' },
        { german: 'Ohne die Unterstützung der Kolleginnen wäre das Projekt kaum gelungen.', english: 'Eine irreale Bedingung ohne „wenn“.', breakdown: 'irreale Bedingung ohne „wenn“.' },
        { german: 'Es ließe sich einwenden, dass die Stichprobe zu klein ist.', english: 'Eine elegante formelle Alternative zu „würde sich einwenden lassen“.', breakdown: 'ließe sich (elegant).' },
        { german: 'Würde man nur die Kosten betrachten, käme man zu einem anderen Ergebnis.', english: '„würde“ und die ursprüngliche Form „käme“ gemischt.', breakdown: 'würde + käme.' },
        { german: 'Die Entscheidung dürfte vor allem politisch motiviert gewesen sein.', english: '„dürfte“ drückt eine vorsichtige Wahrscheinlichkeit aus.', breakdown: 'dürfte (Wahrscheinlichkeit).' },
        { german: 'Ich wünschte, die Diskussion wäre sachlicher geführt worden.', english: 'Ein Wunsch über die irreale Vergangenheit im Passiv.', breakdown: 'wäre … worden.' }
      ],
      comparisons: [
        { concept: '„könnte“ oder „dürfte“?', explanation: '„könnte“ drückt eine Möglichkeit aus; „dürfte“ oft eine vorsichtige Wahrscheinlichkeit.' },
        { concept: '„würde“ oder ursprüngliche Formen?', explanation: '„würde“ ist neutral und sicher; käme/ginge/nähme klingen elegant und formell, wenn man sie natürlich benutzt.' }
      ],
      quickSummary: [
        'Die irreale Vergangenheit nimmt hätte/wäre + Partizip.',
        'Bedauern/Kritik nimmt oft „hätte … sollen/können/müssen“.',
        'C1-Diplomatie mildert Kritik durch konditionale Formulierung ab.',
        'Vorsichtige Aussagen nehmen könnte, dürfte, „ließe sich“, „wäre denkbar“.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Wie bildest du die irreale Vergangenheit?', answer: 'hätte/wäre + Partizip II.', explanation: '„würde“ ist nicht die übliche Form für die irreale Vergangenheit.' },
        { question: 'Was drückt „Das hätte geprüft werden müssen“ aus?', answer: 'Eine verpasste Notwendigkeit oder Kritik.', explanation: 'Es sagt: Es hätte geprüft werden sollen.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wenn ich das gewusst ___, hätte ich anders reagiert.', answer: 'hätte', explanation: 'Die irreale Bedingung in der Vergangenheit nimmt „hätte“.' },
        { sentence: 'Das hätte früher entschieden werden ___.', answer: 'müssen', explanation: 'Das Passiv mit Bedauern endet auf „werden müssen“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Satz drückt eine vorsichtige wissenschaftliche Möglichkeit aus?', options: ['Das ist sicher falsch.', 'Man könnte argumentieren, dass die Daten begrenzt sind.', 'Du hast keine Ahnung.'], correctIndex: 1, explanation: '„man könnte argumentieren“ mildert die Aussage ab.' }
      ],
      sentenceBuild: [
        { prompt: 'Sag diplomatisch: Man hätte die Entscheidung klarer erklären sollen.', correctAnswer: 'Die Entscheidung hätte klarer erklärt werden sollen.', explanation: 'hätte + Partizip + werden + sollen.' }
      ]
    },
    reviewCards: [
      { front: 'Irreale Vergangenheit', back: 'Wenn ich das gewusst hätte, hätte ich …' },
      { front: 'Diplomatische Kritik', back: 'Das hätte früher geprüft werden müssen.' }
    ],
    relatedTopics: ['c1-register-style-control', 'c1-passive-advanced']
  }),
  createC1Topic({
    id: 'c1-indirect-style-news-academic',
    category: 'Formal German',
    title: 'Der indirekte Stil in Nachrichten und wissenschaftlichen Texten',
    shortDescription: 'Den indirekten Stil in Berichten, Protokollen, Forschungszusammenfassungen und offiziellen Aussagen erkennen und bilden.',
    whyItMatters: 'C1-Texte fassen oft Positionen zusammen, ohne zu sagen, ob der Schreiber zustimmt. Das ist eine zentrale Lesefähigkeit für Nachrichten und wissenschaftliches Deutsch.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['c1-konjunktiv-i-advanced'],
    tags: ['reported speech', 'news', 'academic German', 'indirect style'],
    lesson: {
      overview: 'Der indirekte Stil verbindet Redeverben, Konjunktiv I, Nominalphrasen, Passiv und vorsichtige Konnektoren, um Aussagen genau zusammenzufassen.',
      coreRule: 'Nutze den indirekten Stil, um Aussagen klar zuzuordnen: Nenne die Quelle, kennzeichne die weitergegebene Information und vermische deine Bewertung nicht mit der wiedergegebenen Position.',
      detailedExplanation: [
        'Redeverben: erklären, betonen, angeben, mitteilen, behaupten, einräumen, fordern, warnen und darauf hinweisen.',
        'Die Wahl des Redeverbs zeigt eine Haltung. „behaupten“ ist skeptischer als „erklären“; „einräumen“ zeigt ein Zugeständnis.',
        'Indirekte Fragen nehmen „ob“ oder ein W-Wort und lassen sich im formellen Schreiben mit dem Konjunktiv I verbinden.',
        'Weitergegebene Aufforderungen oder Empfehlungen stehen oft mit „sollen“.',
        'Wissenschaftliche Zusammenfassungen nehmen oft Formeln wie „Die Studie kommt zu dem Schluss, dass …“ oder „Die Autorin weist darauf hin, dass …“.'
      ],
      structurePatterns: [
        'Quelle + erklärt/betont/gibt an, + Konjunktiv I',
        'Quelle + weist darauf hin, dass …',
        'Quelle + fordert, + Subjekt + solle/sollten …',
        'Die Studie kommt zu dem Ergebnis, dass …',
        'Dem Bericht zufolge + Verb auf Position 2'
      ],
      memoryTips: [
        'Redeverben tragen eine Haltung.',
        '„behaupten“ schafft mehr Distanz als „sagen“.',
        '„sollen“ ist das Standardverb für weitergegebene Forderungen.'
      ],
      commonMistakes: [
        {
          mistake: 'Für jede Quelle nur ein Redeverb benutzen.',
          whyWrong: '„sagen“ ist für C1-Texte oft zu vage.',
          correctForm: 'Nimm betonen, einräumen, fordern, warnen, angeben, darlegen, darauf hinweisen.'
        },
        {
          mistake: 'Die eigene Meinung mit den wiedergegebenen Aussagen vermischen.',
          whyWrong: 'Wissenschaftliche Zusammenfassungen müssen Position und Bewertung trennen.',
          correctForm: 'Die Autorin argumentiert, dass …; kritisch bleibt jedoch …'
        },
        {
          mistake: 'In weitergegebenen Forderungen „sollen“ vergessen.',
          whyWrong: 'Weitergegebene Forderungen stehen oft mit „sollen“.',
          correctForm: 'Die Behörde forderte, die Unterlagen sollten nachgereicht werden.'
        }
      ],
      examples: [
        { german: 'Die Studie kommt zu dem Ergebnis, flexible Arbeitszeiten erhöhten die Zufriedenheit.', english: 'Eine wissenschaftliche Zusammenfassung mit einer Konjunktiv-I-Ersatzform.', breakdown: 'erhöhten (Ersatzform).' },
        { german: 'Der Autor weist darauf hin, dass die Daten nur begrenzt aussagekräftig seien.', english: 'Eine Redeformel plus eine wiedergegebene Bewertung.', breakdown: 'weist darauf hin + seien.' },
        { german: 'Die Ministerin räumte ein, es habe Fehler in der Kommunikation gegeben.', english: '„einräumen“ zeigt ein Zugeständnis.', breakdown: 'einräumen (Zugeständnis).' },
        { german: 'Der Verband fordert, die Kosten sollten gerechter verteilt werden.', english: 'Eine weitergegebene Forderung mit „sollen“ und Passiv.', breakdown: 'fordern + sollten.' },
        { german: 'Dem Bericht zufolge ist die Zahl der Beschwerden deutlich gestiegen.', english: 'Ein Quellen-Ausdruck ohne Konjunktiv I, aber trotzdem zugeordnet.', breakdown: 'Dem Bericht zufolge.' },
        { german: 'Mehrere Expertinnen warnten, die Maßnahme könne unbeabsichtigte Folgen haben.', english: 'Eine weitergegebene Warnung mit modalem Konjunktiv.', breakdown: 'warnen + könne.' },
        { german: 'Die Verwaltung teilte mit, ob weitere Nachweise erforderlich seien, werde im Einzelfall geprüft.', english: 'Eine weitergegebene indirekte Frage mit Konjunktiv I.', breakdown: 'ob … seien, werde geprüft.' },
        { german: 'Der Zeuge behauptete, er sei zum Zeitpunkt des Vorfalls nicht vor Ort gewesen.', english: '„behaupten“ schafft Distanz.', breakdown: 'behaupten (Distanz).' },
        { german: 'Die Autorin argumentiert, der Begriff müsse enger definiert werden.', english: 'Ein weitergegebenes wissenschaftliches Argument mit modalem Passiv.', breakdown: 'argumentieren + müsse.' }
      ],
      comparisons: [
        { concept: '„betonen“ oder „einräumen“?', explanation: '„betonen“ hebt hervor, was die Quelle betont; „einräumen“ gibt ein Zugeständnis wieder.' },
        { concept: '„Dem Bericht zufolge“ oder „Der Bericht sagt“?', explanation: '„Dem Bericht zufolge“ ist knapper und formeller.' }
      ],
      quickSummary: [
        'Der indirekte Stil ordnet Aussagen einer Quelle zu.',
        'Redeverben drücken Haltung und Funktion aus.',
        'Der Konjunktiv I schafft Distanz in formellen Berichten.',
        'Wissenschaftliche Zusammenfassungen trennen die Quelle von der eigenen Bewertung.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'Welches Verb ist skeptischer: erklären oder behaupten?', answer: 'behaupten', explanation: 'Es deutet an, dass die Aussage strittig sein könnte.' },
        { question: 'Welches Modalverb ist in weitergegebenen Forderungen üblich?', answer: 'sollen', explanation: 'Weitergegebene Forderungen und Empfehlungen stehen oft mit „sollen“.' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Verband forderte, die Kosten ___ gerechter verteilt werden.', answer: 'sollten', explanation: 'Weitergegebene Forderung mit „sollen“.' },
        { sentence: 'Die Ministerin räumte ein, es ___ Fehler gegeben.', answer: 'habe', explanation: 'Konjunktiv I der Vergangenheit mit „habe“.' }
      ],
      multipleChoice: [
        { question: 'Welcher Quellen-Ausdruck ist am formellsten?', options: ['Der Bericht sagt', 'Dem Bericht zufolge', 'Der Bericht redet davon'], correctIndex: 1, explanation: '„Dem Bericht zufolge“ ist ein formeller Quellen-Ausdruck.' }
      ],
      sentenceBuild: [
        { prompt: 'Gib formell wieder: Die Expertin warnt: „Die Maßnahme kann Folgen haben.“', correctAnswer: 'Die Expertin warnt, die Maßnahme könne Folgen haben.', explanation: '„könne“ für die weitergegebene modale Möglichkeit.' }
      ]
    },
    reviewCards: [
      { front: 'Weitergegebene Forderung', back: 'fordern, … solle/sollten …' },
      { front: 'Formeller Quellen-Ausdruck', back: 'Dem Bericht zufolge …' }
    ],
    relatedTopics: ['c1-konjunktiv-i-advanced', 'c1-formal-written-german']
  })
];

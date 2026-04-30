export interface C2ReformulationDrill {
  id: string;
  skill:
    | 'compression'
    | 'expansion'
    | 'register-shift'
    | 'nominalization'
    | 'verbalization'
    | 'argumentation'
    | 'idiomaticity';
  prompt: string;
  sourceSentence: string;
  targetStyle: 'spoken' | 'neutral' | 'formal' | 'academic' | 'journalistic' | 'bureaucratic';
  modelAnswer: string;
  explanation: string;
}

export interface C2WritingTemplate {
  id: string;
  title: string;
  useCase: string;
  register: 'formal' | 'academic' | 'exam' | 'professional';
  structure: string[];
  usefulPhrases: string[];
  exampleParagraph: {
    german: string;
    english: string;
  };
}

export const c2GrammarLearningOrder = [
  'c2-c1-c2-bridge',
  'c2-native-sentence-architecture',
  'c2-word-order-emphasis',
  'c2-native-like-precision',
  'c2-register-control',
  'c2-academic-german',
  'c2-journalistic-german',
  'c2-bureaucratic-german',
  'c2-connector-nuance',
  'c2-argumentation-templates',
  'c2-exam-writing-patterns',
  'c2-konjunktiv-nuance',
  'c2-passive-style-alternatives',
  'c2-nominalization-verbal-style',
  'c2-idiomatic-collocations',
  'c2-meaning-differences',
  'c2-particles-tone',
  'c2-idioms-figurative-language',
  'c2-reformulation-skills',
  'c2-error-correction-patterns'
];

const c2FocusAreas = [
  {
    topicId: 'c2-c1-c2-bridge',
    title: 'Grammar as style choice',
    rule: 'Complex grammar is valuable only when it improves precision, cohesion, or register fit.',
    example: 'Die Formulierung ist korrekt, wirkt in diesem Kontext jedoch unnötig schwerfällig.',
    dangerZone: 'Do not equate C2 with maximum complexity.',
    wrong: 'Aufgrund der Durchführung der Prüfung der Unterlagen erfolgt eine Bearbeitung.',
    correct: 'Da die Unterlagen geprüft werden müssen, dauert die Bearbeitung länger.',
    explanation: 'The corrected version restores the hidden action and is easier to read.',
    registerWrong: 'Ich nehme Bezug auf deine Party.',
    registerCorrect: 'Ich habe von deiner Party gehört.',
    literalWrong: 'Das ist nicht meine Tasse Tee.',
    literalCorrect: 'Das ist nicht mein Fall.',
    overuseWrong: 'Every sentence uses passive and nominalization.',
    overuseCorrect: 'Alternate active, passive, nominal, and verbal style according to purpose.'
  },
  {
    topicId: 'c2-native-sentence-architecture',
    title: 'Sentence architecture',
    rule: 'Frame early, keep the middle field readable, and reserve final position for heavy or new information.',
    example: 'Vor dem Hintergrund steigender Mieten gewinnt die Frage nach sozialverträglichen Lösungen an Bedeutung.',
    dangerZone: 'Do not overload the middle field with every modifier.',
    wrong: 'Die Behörde hat aufgrund der seit Monaten kritisierten unklaren Regelung gestern den Antrag zurückgestellt.',
    correct: 'Aufgrund der unklaren Regelung hat die Behörde den Antrag zurückgestellt. Diese Regelung wird seit Monaten kritisiert.',
    explanation: 'Splitting the sentence protects readability.',
    registerWrong: 'Heute die Universität hat die Regeln vorgestellt.',
    registerCorrect: 'Heute hat die Universität die Regeln vorgestellt.',
    literalWrong: 'The reason is because the costs are high translated as Der Grund ist, weil die Kosten hoch sind.',
    literalCorrect: 'Der Grund liegt darin, dass die Kosten hoch sind.',
    overuseWrong: 'Every sentence begins with es.',
    overuseCorrect: 'Vary the prefield with time, cause, contrast, or topic.'
  },
  {
    topicId: 'c2-word-order-emphasis',
    title: 'Word order for emphasis',
    rule: 'Marked word order should answer an implied question or create contrast.',
    example: 'Nicht die Digitalisierung an sich ist problematisch, sondern ihre ungleiche Verteilung.',
    dangerZone: 'Topicalization without discourse reason sounds theatrical.',
    wrong: 'Den Antrag ich habe gestern eingereicht.',
    correct: 'Den Antrag habe ich gestern eingereicht.',
    explanation: 'After a fronted object, the finite verb stays in second position.',
    registerWrong: 'Genau das ist in a formal report repeated at every paragraph opening.',
    registerCorrect: 'Use exact topic phrases such as Entscheidend ist hier or Problematisch bleibt.',
    literalWrong: 'I want to highlight that translated as Ich will highlighten, dass ...',
    literalCorrect: 'Hervorzuheben ist, dass ...',
    overuseWrong: 'Every object is moved to position 1.',
    overuseCorrect: 'Use fronting only for cohesion, correction, or contrast.'
  },
  {
    topicId: 'c2-native-like-precision',
    title: 'Precise verbs',
    rule: 'Choose verbs that state the relationship: nahelegen, beruhen auf, führen zu, verhindern, bewerten.',
    example: 'Die Ergebnisse legen nahe, dass finanzielle Unsicherheit die Wohnortwahl beeinflusst.',
    dangerZone: 'Avoid vague machen, tun, sagen when the relation is specific.',
    wrong: 'Die Statistik sagt, dass die Politik schlecht ist.',
    correct: 'Die Daten deuten darauf hin, dass die Maßnahme nur begrenzt wirksam ist.',
    explanation: 'Data do not speak or judge; they indicate, suggest, or support.',
    registerWrong: 'Die Reform macht viele Effekte.',
    registerCorrect: 'Die Reform hat weitreichende Auswirkungen.',
    literalWrong: 'Die Studie beweist vielleicht einen Trend.',
    literalCorrect: 'Die Studie deutet möglicherweise auf einen Trend hin.',
    overuseWrong: 'Every source behauptet something.',
    overuseCorrect: 'Use feststellen, darlegen, argumentieren, einräumen, or behaupten according to stance.'
  },
  {
    topicId: 'c2-register-control',
    title: 'Register control',
    rule: 'Spoken, neutral, formal, academic, journalistic, and bureaucratic German use different structures.',
    example: 'Diese Lösung erscheint unter den gegebenen Umständen wenig tragfähig.',
    dangerZone: 'Over-formality can sound less native, not more advanced.',
    wrong: 'Hiermit möchte ich dich fragen, ob du heute kommst.',
    correct: 'Kommst du heute?',
    explanation: 'The first sentence is too formal for a friend.',
    registerWrong: 'Hallo Leute, hiermit beantrage ich eine Fristverlängerung.',
    registerCorrect: 'Sehr geehrte Damen und Herren, hiermit beantrage ich eine Verlängerung der Frist.',
    literalWrong: 'Ich bin sehr exciting über die Stelle.',
    literalCorrect: 'Ich freue mich sehr über die Möglichkeit, mich auf die Stelle zu bewerben.',
    overuseWrong: 'Every professional email sounds like a legal notice.',
    overuseCorrect: 'Use clear professional German unless legal precision is required.'
  },
  {
    topicId: 'c2-academic-german',
    title: 'Academic hedging',
    rule: 'State claims only as strongly as the evidence allows.',
    example: 'Die Ergebnisse deuten darauf hin, dass der Einfluss sozialer Faktoren bislang unterschätzt wurde.',
    dangerZone: 'Do not use beweisen for weak or limited evidence.',
    wrong: 'Die Studie beweist, dass Homeoffice immer besser ist.',
    correct: 'Die Studie legt nahe, dass Homeoffice unter bestimmten Bedingungen Vorteile bietet.',
    explanation: 'The corrected version limits claim strength.',
    registerWrong: 'Ich finde das total schlecht.',
    registerCorrect: 'Die Maßnahme erscheint aus sozialpolitischer Perspektive problematisch.',
    literalWrong: 'Die Daten supporten meine Meinung.',
    literalCorrect: 'Die Daten stützen diese Einschätzung.',
    overuseWrong: 'Every claim is introduced with vielleicht.',
    overuseCorrect: 'Use precise hedges such as dürfte, könnte, legt nahe, or spricht dafür.'
  },
  {
    topicId: 'c2-journalistic-german',
    title: 'Journalistic distance',
    rule: 'Separate facts from reported claims with reporting verbs and Konjunktiv I.',
    example: 'Die Regierung erklärte, die neuen Regeln seien ein notwendiger Schritt.',
    dangerZone: 'Indicative can sound like the writer confirms the claim.',
    wrong: 'Die Zeitung sagt, der Politiker lügt.',
    correct: 'Die Zeitung berichtet, der Politiker habe widersprüchliche Angaben gemacht.',
    explanation: 'The corrected version avoids unproven accusation and marks report distance.',
    registerWrong: 'Der Minister meint so, alles sei easy.',
    registerCorrect: 'Der Minister erklärte, die Lage sei unter Kontrolle.',
    literalWrong: 'Nach der Polizei, es gab Verzögerungen.',
    literalCorrect: 'Nach Angaben der Polizei kam es zu Verzögerungen.',
    overuseWrong: 'Every reported sentence uses behaupten.',
    overuseCorrect: 'Choose berichten, erklären, mitteilen, einräumen, kritisieren, or behaupten by stance.'
  },
  {
    topicId: 'c2-bureaucratic-german',
    title: 'Official wording',
    rule: 'Official German uses passive and nominalization for procedure, but your own requests should remain clear.',
    example: 'Eine Entscheidung kann erst nach vollständiger Prüfung der Unterlagen getroffen werden.',
    dangerZone: 'Do not hide a simple request behind needless bureaucracy.',
    wrong: 'Ich will, dass Sie meinen Antrag sofort machen.',
    correct: 'Ich bitte um eine zeitnahe Bearbeitung meines Antrags.',
    explanation: 'The corrected sentence is polite, precise, and official.',
    registerWrong: 'Hallo Amt, macht mal schneller.',
    registerCorrect: 'Sehr geehrte Damen und Herren, ich bitte um Mitteilung des aktuellen Bearbeitungsstands.',
    literalWrong: 'Die Dokumente müssen nachgereichtung werden.',
    literalCorrect: 'Die Dokumente müssen nachgereicht werden.',
    overuseWrong: 'Copying official passive into everyday conversation.',
    overuseCorrect: 'Use official style only where the context demands it.'
  },
  {
    topicId: 'c2-connector-nuance',
    title: 'Connector nuance',
    rule: 'Connectors differ by function, register, and sentence grammar.',
    example: 'Die Daten sind begrenzt, gleichwohl lassen sie eine vorsichtige Einschätzung zu.',
    dangerZone: 'Jedoch, dennoch, hingegen, and folglich are not interchangeable.',
    wrong: 'Die Maßnahme ist teuer, demgegenüber sie hilft vielen Menschen.',
    correct: 'Die Maßnahme ist teuer; demgegenüber hilft sie vielen Menschen.',
    explanation: 'Demgegenüber is adverbial and triggers V2.',
    registerWrong: 'Mithin ist das im Chat echt blöd.',
    registerCorrect: 'Das ist im Chat ziemlich unpraktisch.',
    literalWrong: 'However although the solution is expensive, it helps.',
    literalCorrect: 'Obwohl die Lösung teuer ist, hilft sie vielen Menschen.',
    overuseWrong: 'Every paragraph starts with darüber hinaus.',
    overuseCorrect: 'Use reference words and varied syntax for cohesion.'
  },
  {
    topicId: 'c2-argumentation-templates',
    title: 'Argumentation structure',
    rule: 'Move from claim to evidence to interpretation, then address a counterargument.',
    example: 'Entscheidend ist nicht die Digitalisierung an sich, sondern ihre sozialverträgliche Ausgestaltung.',
    dangerZone: 'Do not replace reasoning with emotional labels.',
    wrong: 'Ich finde das schlecht, weil es schlecht ist.',
    correct: 'Die Maßnahme ist problematisch, weil sie soziale Ungleichheiten verstärken könnte.',
    explanation: 'The corrected argument gives a criterion and a consequence.',
    registerWrong: 'Alle Gegner liegen komplett falsch.',
    registerCorrect: 'Gegen diese Position lässt sich einwenden, dass sie zentrale Kostenfaktoren unterschätzt.',
    literalWrong: 'On the other hand side translated as auf der anderen Handseite.',
    literalCorrect: 'Andererseits ist zu berücksichtigen, dass ...',
    overuseWrong: 'Only weak counterarguments are mentioned.',
    overuseCorrect: 'Address the strongest reasonable objection.'
  },
  {
    topicId: 'c2-exam-writing-patterns',
    title: 'Exam writing structure',
    rule: 'Use flexible task-specific patterns, not generic openings that fit every topic.',
    example: 'Vor dem Hintergrund steigender Lebenshaltungskosten stellt sich die Frage, wie soziale Entlastung zielgerichtet gestaltet werden kann.',
    dangerZone: 'A memorized sentence can sound empty if it ignores the task.',
    wrong: 'Seit vielen Jahren ist dieses Thema sehr wichtig.',
    correct: 'Vor dem Hintergrund steigender Lebenshaltungskosten stellt sich die Frage nach gezielter Entlastung.',
    explanation: 'The corrected opening names the concrete issue.',
    registerWrong: 'In conclusion I want to say translated as In Konklusion will ich sagen.',
    registerCorrect: 'Zusammenfassend lässt sich sagen, dass ...',
    literalWrong: 'The graphic goes up and down.',
    literalCorrect: 'Die Werte schwanken im dargestellten Zeitraum deutlich.',
    overuseWrong: 'Adding a new argument in the conclusion.',
    overuseCorrect: 'The conclusion synthesizes the body paragraphs.'
  },
  {
    topicId: 'c2-konjunktiv-nuance',
    title: 'Konjunktiv nuance',
    rule: 'Konjunktiv I marks reported distance; Konjunktiv II marks hypothetical, diplomatic, or counterfactual distance.',
    example: 'Der Sprecher betonte, die Sicherheit der Nutzer habe oberste Priorität.',
    dangerZone: 'Do not use Konjunktiv I as a general marker of formality.',
    wrong: 'Die Ministerin sagte, die Reform ist nötig.',
    correct: 'Die Ministerin sagte, die Reform sei nötig.',
    explanation: 'Konjunktiv I marks reported speech.',
    registerWrong: 'Wenn ich das gewusst würde, hätte ich reagiert.',
    registerCorrect: 'Wenn ich das gewusst hätte, hätte ich reagiert.',
    literalWrong: 'It would be to check translated as Es würde zu prüfen sein.',
    literalCorrect: 'Es wäre zu prüfen, ob ...',
    overuseWrong: 'Every formal sentence uses Konjunktiv.',
    overuseCorrect: 'Use Konjunktiv when stance or report distance matters.'
  },
  {
    topicId: 'c2-passive-style-alternatives',
    title: 'Passive alternatives',
    rule: 'Choose passive, active, man, sich lassen, sein zu, or bekommen-passive by focus and agency.',
    example: 'Die Ursache lässt sich anhand der Unterlagen nachvollziehen.',
    dangerZone: 'Passive can hide responsibility.',
    wrong: 'Die Entscheidung wurde getroffen worden.',
    correct: 'Die Entscheidung wurde getroffen.',
    explanation: 'This is Präteritum passive, not Perfekt passive.',
    registerWrong: 'Die Frist ist zu halten.',
    registerCorrect: 'Die Frist ist einzuhalten.',
    literalWrong: 'The problem can solve itself translated as Das Problem kann sich lösen.',
    literalCorrect: 'Das Problem lässt sich lösen.',
    overuseWrong: 'Mistakes were made.',
    overuseCorrect: 'Die zuständige Stelle hat zu spät reagiert.'
  },
  {
    topicId: 'c2-nominalization-verbal-style',
    title: 'Nominal versus verbal style',
    rule: 'Use nominalization for compression and verbal style for action, responsibility, and clarity.',
    example: 'Aufgrund steigender Kosten muss die Finanzierung neu bewertet werden.',
    dangerZone: 'Too many nouns can hide the point.',
    wrong: 'Aufgrund dass die Kosten steigen, müssen wir reagieren.',
    correct: 'Aufgrund steigender Kosten müssen wir reagieren.',
    explanation: 'Aufgrund requires a noun phrase.',
    registerWrong: 'Die Durchführung der Umsetzung der Veränderung ist wichtig.',
    registerCorrect: 'Entscheidend ist, dass die Änderung konsequent umgesetzt wird.',
    literalWrong: 'Because of he was sick translated as wegen er krank war.',
    literalCorrect: 'Wegen seiner Erkrankung / Weil er krank war ...',
    overuseWrong: 'Every verb becomes an -ung noun.',
    overuseCorrect: 'Keep action verbs where they improve readability.'
  },
  {
    topicId: 'c2-idiomatic-collocations',
    title: 'Collocations',
    rule: 'Learn verb-noun-preposition combinations as fixed units.',
    example: 'Das Unternehmen übernimmt Verantwortung für die entstandenen Schäden.',
    dangerZone: 'Wrong collocations are highly noticeable.',
    wrong: 'eine Entscheidung machen',
    correct: 'eine Entscheidung treffen',
    explanation: 'The idiomatic verb is treffen.',
    registerWrong: 'Kritik machen über die Politik.',
    registerCorrect: 'Kritik an der Politik üben.',
    literalWrong: 'einen Antrag machen',
    literalCorrect: 'einen Antrag stellen',
    overuseWrong: 'Every formal action is machen.',
    overuseCorrect: 'Use treffen, ergreifen, stellen, übernehmen, üben, nehmen, ziehen.'
  },
  {
    topicId: 'c2-meaning-differences',
    title: 'Near-synonym precision',
    rule: 'Choose near-synonyms by stance, certainty, register, and implication.',
    example: 'Die scheinbar einfache Lösung wirft neue rechtliche Fragen auf.',
    dangerZone: 'Near-synonyms often differ in hidden attitude.',
    wrong: 'Scheinbar wurde der Termin verschoben.',
    correct: 'Anscheinend wurde der Termin verschoben.',
    explanation: 'Scheinbar may mean only seemingly, not actually.',
    registerWrong: 'Die Studie behauptet neutral, dass ...',
    registerCorrect: 'Die Studie stellt fest / legt nahe, dass ...',
    literalWrong: 'Endlich lässt sich sagen, dass ...',
    literalCorrect: 'Zusammenfassend lässt sich sagen, dass ...',
    overuseWrong: 'Every uncertainty is vielleicht.',
    overuseCorrect: 'Use offenbar, anscheinend, mutmaßlich, vermutlich, wohl by evidence and register.'
  },
  {
    topicId: 'c2-particles-tone',
    title: 'Particles and tone',
    rule: 'Particles shape spoken tone but rarely belong in formal writing.',
    example: 'Das ist ja genau der Punkt.',
    dangerZone: 'Particle overuse sounds theatrical and informal.',
    wrong: 'Die Maßnahme ist ja eben halt problematisch.',
    correct: 'Die Maßnahme ist aus mehreren Gründen problematisch.',
    explanation: 'Formal writing needs explicit reasoning rather than stacked particles.',
    registerWrong: 'Kommen Sie in einem Gutachten doch mal zum Punkt.',
    registerCorrect: 'Die Darstellung sollte präziser auf die zentrale Frage eingehen.',
    literalWrong: 'Doch translated automatically as however.',
    literalCorrect: 'Use doch as tone/correction, and jedoch for formal contrast.',
    overuseWrong: 'Every spoken sentence has halt or ja.',
    overuseCorrect: 'Use particles sparingly and listen for tone first.'
  },
  {
    topicId: 'c2-idioms-figurative-language',
    title: 'Idioms and figurative language',
    rule: 'Use idioms only when the register allows them; otherwise paraphrase neutrally.',
    example: 'Der Vorschlag könnte nach hinten losgehen.',
    dangerZone: 'Literal English idioms usually fail.',
    wrong: 'Das ist nicht meine Tasse Tee.',
    correct: 'Das ist nicht mein Fall.',
    explanation: 'The German idiom differs from English.',
    registerWrong: 'Der Bescheid ging voll nach hinten los.',
    registerCorrect: 'Der Bescheid hatte unerwünschte Folgen.',
    literalWrong: 'den Ball rollen lassen',
    literalCorrect: 'den Prozess in Gang setzen',
    overuseWrong: 'Every paragraph includes a figurative phrase.',
    overuseCorrect: 'Use figurative language sparingly, especially in formal writing.'
  },
  {
    topicId: 'c2-reformulation-skills',
    title: 'Reformulation',
    rule: 'Preserve meaning while changing register, density, focus, or stance.',
    example: 'Diese Vorgehensweise erscheint unter den gegebenen Umständen nicht tragfähig.',
    dangerZone: 'Do not change claim strength accidentally.',
    wrong: 'Formal means replacing every word with a longer word.',
    correct: 'Formal style changes vocabulary, grammar, tone, and information flow together.',
    explanation: 'Reformulation is structural, not cosmetic.',
    registerWrong: 'Das klappt nicht -> Die Sache ist schlecht.',
    registerCorrect: 'Das klappt nicht -> Diese Vorgehensweise erscheint nicht tragfähig.',
    literalWrong: 'I am writing you because translated as Ich schreibe Sie weil.',
    literalCorrect: 'Ich wende mich an Sie, weil ...',
    overuseWrong: 'Every reformulation becomes passive.',
    overuseCorrect: 'Choose passive only when focus or register requires it.'
  },
  {
    topicId: 'c2-error-correction-patterns',
    title: 'C2 editing',
    rule: 'Edit meaning first, structure second, register third, and detail last.',
    example: 'Entscheidend ist, dass die Änderung konsequent umgesetzt wird.',
    dangerZone: 'A grammatical sentence can still sound translated or unclear.',
    wrong: 'Die Politik macht viele Probleme.',
    correct: 'Die Maßnahme führt zu erheblichen Umsetzungsproblemen.',
    explanation: 'The corrected version is more precise and idiomatic.',
    registerWrong: 'Ich schreibe, weil ich mega unzufrieden bin.',
    registerCorrect: 'Ich wende mich an Sie, weil die vereinbarte Leistung nicht erbracht wurde.',
    literalWrong: 'This affects on everyone.',
    literalCorrect: 'Dies betrifft alle Beteiligten.',
    overuseWrong: 'Rare words are inserted even when simple words fit better.',
    overuseCorrect: 'Prefer natural precision over display vocabulary.'
  }
] as const;

const pad = (index: number) => String(index + 1).padStart(2, '0');

export const c2GrammarQuickRevision = c2FocusAreas.flatMap((area, index) => [
  {
    id: `c2-qr-${pad(index)}-principle`,
    title: area.title,
    rule: area.rule,
    example: area.example,
    dangerZone: area.dangerZone
  },
  {
    id: `c2-qr-${pad(index)}-register`,
    title: `${area.title}: register check`,
    rule: 'Before choosing an advanced form, decide whether the context is spoken, neutral, formal, academic, journalistic, or bureaucratic.',
    example: area.registerCorrect,
    dangerZone: area.registerWrong
  },
  {
    id: `c2-qr-${pad(index)}-editing`,
    title: `${area.title}: editing move`,
    rule: 'If a sentence is correct but unnatural, revise collocation, information order, and claim strength.',
    example: area.correct,
    dangerZone: area.wrong
  },
  {
    id: `c2-qr-${pad(index)}-translation`,
    title: `${area.title}: avoid literal transfer`,
    rule: 'Translate the function of the phrase, not the English words one by one.',
    example: area.literalCorrect,
    dangerZone: area.literalWrong
  }
]);

export const c2CommonMistakes = c2FocusAreas.flatMap((area, index) => [
  {
    id: `c2-cm-${pad(index)}-core`,
    wrong: area.wrong,
    correct: area.correct,
    explanation: area.explanation,
    topicId: area.topicId
  },
  {
    id: `c2-cm-${pad(index)}-register`,
    wrong: area.registerWrong,
    correct: area.registerCorrect,
    explanation: 'The corrected version fits the register and communicative situation better.',
    topicId: area.topicId
  },
  {
    id: `c2-cm-${pad(index)}-literal`,
    wrong: area.literalWrong,
    correct: area.literalCorrect,
    explanation: 'This correction avoids literal English transfer and uses idiomatic German.',
    topicId: area.topicId
  },
  {
    id: `c2-cm-${pad(index)}-overuse`,
    wrong: area.overuseWrong,
    correct: area.overuseCorrect,
    explanation: 'C2 style depends on controlled variation, not repeating one advanced-looking structure.',
    topicId: area.topicId
  }
]);

export const c2SurvivalGrammar = c2FocusAreas.flatMap((area, index) => [
  {
    id: `c2-sg-${pad(index)}-model`,
    title: `${area.title}: reliable model`,
    usage: `Use this pattern when you need a safe C2 formulation for ${area.title.toLowerCase()}.`,
    examples: [
      {
        german: area.example,
        english: 'Model sentence for this C2 style point.'
      }
    ]
  },
  {
    id: `c2-sg-${pad(index)}-repair`,
    title: `${area.title}: repair pattern`,
    usage: 'Use the corrected sentence as a repair model when editing advanced learner German.',
    examples: [
      {
        german: area.correct,
        english: 'Edited version with clearer register, grammar, or idiomaticity.'
      }
    ]
  }
]);

export const c2WritingTemplates: C2WritingTemplate[] = [
  {
    id: 'c2-wt-01-problem-solution-essay',
    title: 'Problem-solution essay',
    useCase: 'C2 opinion essay about social, political, environmental, or technical problems.',
    register: 'exam',
    structure: ['Define the problem precisely', 'Explain causes', 'Evaluate possible measures', 'State a conditional conclusion'],
    usefulPhrases: ['Vor dem Hintergrund ... stellt sich die Frage ...', 'Eine mögliche Ursache liegt in ...', 'Zu prüfen wäre daher ...', 'Unter diesen Voraussetzungen erscheint ...'],
    exampleParagraph: {
      german: 'Vor dem Hintergrund steigender Mieten stellt sich die Frage, welche Maßnahmen kurzfristig entlasten, ohne langfristig neue Fehlanreize zu schaffen.',
      english: 'Against the background of rising rents, the question arises which measures provide short-term relief without creating new long-term disincentives.'
    }
  },
  {
    id: 'c2-wt-02-balanced-argument',
    title: 'Balanced argument paragraph',
    useCase: 'Weighing advantages and disadvantages in essays or presentations.',
    register: 'exam',
    structure: ['State the advantage', 'Concede limitation', 'Explain weighting', 'Return to thesis'],
    usefulPhrases: ['Zwar ist einzuräumen, dass ...', 'Demgegenüber steht jedoch ...', 'Entscheidend ist letztlich ...', 'Daher überwiegt ...'],
    exampleParagraph: {
      german: 'Zwar ist einzuräumen, dass die Maßnahme kurzfristig Kosten verursacht. Demgegenüber steht jedoch ihr langfristiges Potenzial, Verwaltungsabläufe deutlich zu vereinfachen.',
      english: 'It must be conceded that the measure causes costs in the short term. By contrast, however, there is its long-term potential to significantly simplify administrative processes.'
    }
  },
  {
    id: 'c2-wt-03-data-description',
    title: 'Data description',
    useCase: 'Explaining graphs, tables, surveys, and statistics.',
    register: 'academic',
    structure: ['Name the data source/topic', 'Describe trend', 'Mention contrast or exception', 'Interpret cautiously'],
    usefulPhrases: ['Auffällig ist vor allem ...', 'Im Vergleich dazu ...', 'Die Werte schwanken ...', 'Dies könnte darauf hindeuten, dass ...'],
    exampleParagraph: {
      german: 'Auffällig ist vor allem der deutliche Anstieg in der Altersgruppe der 18- bis 29-Jährigen, während die Werte in den übrigen Gruppen weitgehend stabil bleiben.',
      english: 'What is particularly striking is the clear increase in the 18 to 29 age group, while the values in the other groups remain largely stable.'
    }
  },
  {
    id: 'c2-wt-04-formal-complaint',
    title: 'Formal complaint',
    useCase: 'Complaint to company, landlord, bank, insurance, or public office.',
    register: 'formal',
    structure: ['Reference contract/service', 'Describe issue factually', 'State requested action', 'Set reasonable deadline'],
    usefulPhrases: ['Ich wende mich an Sie, weil ...', 'Die vereinbarte Leistung wurde bislang nicht erbracht.', 'Ich bitte Sie daher ...', 'Bitte bestätigen Sie mir ...'],
    exampleParagraph: {
      german: 'Ich wende mich an Sie, weil die vereinbarte Leistung trotz mehrfacher Nachfrage bislang nicht erbracht wurde. Ich bitte Sie daher um schriftliche Rückmeldung bis spätestens zum 15. Mai.',
      english: 'I am contacting you because the agreed service has still not been provided despite repeated inquiries. I therefore ask for a written response by May 15 at the latest.'
    }
  },
  {
    id: 'c2-wt-05-appeal-letter',
    title: 'Appeal or objection',
    useCase: 'Widerspruch, appeal, or request for reconsideration.',
    register: 'formal',
    structure: ['Identify decision', 'State objection', 'Give evidence/reason', 'Request reconsideration'],
    usefulPhrases: ['Gegen den Bescheid vom ... lege ich Widerspruch ein.', 'Zur Begründung führe ich an ...', 'Aus meiner Sicht wurde nicht berücksichtigt, dass ...', 'Ich bitte um erneute Prüfung.'],
    exampleParagraph: {
      german: 'Gegen den Bescheid vom 3. April lege ich hiermit Widerspruch ein. Aus meiner Sicht wurde nicht berücksichtigt, dass die erforderlichen Nachweise fristgerecht eingereicht wurden.',
      english: 'I hereby lodge an objection against the decision dated April 3. In my view, it was not taken into account that the required evidence was submitted on time.'
    }
  },
  {
    id: 'c2-wt-06-research-summary',
    title: 'Research summary',
    useCase: 'University seminar, academic report, or presentation handout.',
    register: 'academic',
    structure: ['Topic and method', 'Main finding', 'Limitation', 'Relevance'],
    usefulPhrases: ['Die Untersuchung geht der Frage nach ...', 'Die Ergebnisse legen nahe ...', 'Einschränkend ist zu erwähnen ...', 'Für die weitere Forschung ergibt sich ...'],
    exampleParagraph: {
      german: 'Die Untersuchung geht der Frage nach, wie digitale Beratung den Zugang zu Verwaltungsleistungen beeinflusst. Die Ergebnisse legen nahe, dass der Effekt stark vom Bildungsgrad der Nutzer abhängt.',
      english: 'The study investigates how digital counseling influences access to administrative services. The results suggest that the effect strongly depends on users’ level of education.'
    }
  },
  {
    id: 'c2-wt-07-professional-email',
    title: 'Professional clarification email',
    useCase: 'Clarifying expectations, responsibilities, or deadlines at work.',
    register: 'professional',
    structure: ['Refer to shared context', 'Name unclear point', 'Ask precise question', 'Suggest next step'],
    usefulPhrases: ['Bezugnehmend auf unser Gespräch ...', 'Unklar ist aus meiner Sicht noch ...', 'Könnten Sie bitte bestätigen, ob ...', 'Als nächsten Schritt schlage ich vor ...'],
    exampleParagraph: {
      german: 'Bezugnehmend auf unser Gespräch vom Montag ist aus meiner Sicht noch unklar, wer die finale Freigabe übernimmt. Könnten Sie dies bitte kurz bestätigen?',
      english: 'With reference to our conversation on Monday, it is still unclear to me who will take over final approval. Could you please briefly confirm this?'
    }
  },
  {
    id: 'c2-wt-08-policy-comment',
    title: 'Policy evaluation',
    useCase: 'Evaluating laws, reforms, public measures, or institutional decisions.',
    register: 'academic',
    structure: ['State policy aim', 'Assess mechanism', 'Discuss unintended effects', 'Offer qualified judgment'],
    usefulPhrases: ['Das erklärte Ziel besteht darin ...', 'Fraglich ist jedoch, ob ...', 'Nicht zu unterschätzen ist ...', 'Unter Abwägung dieser Aspekte ...'],
    exampleParagraph: {
      german: 'Das erklärte Ziel besteht darin, Verfahren zu beschleunigen. Fraglich ist jedoch, ob dies gelingt, solange die personelle Ausstattung unverändert bleibt.',
      english: 'The stated aim is to accelerate procedures. It is questionable, however, whether this will succeed as long as staffing remains unchanged.'
    }
  },
  {
    id: 'c2-wt-09-presentation-transition',
    title: 'Presentation transition',
    useCase: 'Moving between complex points in an oral presentation.',
    register: 'professional',
    structure: ['Close previous point', 'Signal next focus', 'Explain relevance', 'Pose guiding question'],
    usefulPhrases: ['Damit komme ich zum nächsten Punkt.', 'Entscheidend ist nun die Frage ...', 'Dies ist insofern relevant, als ...', 'Im Folgenden möchte ich zeigen ...'],
    exampleParagraph: {
      german: 'Damit komme ich zum nächsten Punkt: der praktischen Umsetzbarkeit. Sie ist insofern entscheidend, als selbst überzeugende Konzepte an administrativen Hürden scheitern können.',
      english: 'This brings me to the next point: practical feasibility. It is decisive insofar as even convincing concepts can fail because of administrative obstacles.'
    }
  },
  {
    id: 'c2-wt-10-literature-review',
    title: 'Literature review paragraph',
    useCase: 'Comparing sources in university writing.',
    register: 'academic',
    structure: ['Group positions', 'Compare emphasis', 'Identify gap', 'Lead to your focus'],
    usefulPhrases: ['Während X den Schwerpunkt auf ... legt, betont Y ...', 'Gemeinsam ist den Ansätzen ...', 'Offen bleibt jedoch ...', 'Hier setzt die vorliegende Arbeit an.'],
    exampleParagraph: {
      german: 'Während Müller den Schwerpunkt auf institutionelle Faktoren legt, betont Schneider die Rolle individueller Ressourcen. Offen bleibt jedoch, wie beide Ebenen zusammenwirken.',
      english: 'While Müller focuses on institutional factors, Schneider emphasizes the role of individual resources. It remains open, however, how both levels interact.'
    }
  },
  {
    id: 'c2-wt-11-exam-conclusion',
    title: 'Nuanced conclusion',
    useCase: 'Ending an essay without repeating mechanically.',
    register: 'exam',
    structure: ['Return to central question', 'Weigh decisive criterion', 'State qualified result', 'Mention condition'],
    usefulPhrases: ['Insgesamt zeigt sich ...', 'Ausschlaggebend ist letztlich ...', 'Unter der Voraussetzung, dass ...', 'erscheint ... am überzeugendsten.'],
    exampleParagraph: {
      german: 'Insgesamt zeigt sich, dass die Vorteile einer stärkeren Digitalisierung nur dann überwiegen, wenn der Zugang für weniger technikaffine Gruppen gesichert bleibt.',
      english: 'Overall, it becomes clear that the advantages of stronger digitalization only outweigh the disadvantages if access remains secured for less tech-savvy groups.'
    }
  },
  {
    id: 'c2-wt-12-journalistic-summary',
    title: 'Journalistic summary',
    useCase: 'Concise report of a public debate or decision.',
    register: 'professional',
    structure: ['Event or decision', 'Reported stance', 'Opposition or criticism', 'Open question'],
    usefulPhrases: ['Nach Angaben ...', 'Die Verantwortlichen erklärten ...', 'Kritiker bemängeln ...', 'Offen bleibt ...'],
    exampleParagraph: {
      german: 'Nach Angaben der Stadt soll das neue Verfahren Wartezeiten verkürzen. Kritiker bemängeln jedoch, dass bislang keine unabhängige Evaluation vorliegt.',
      english: 'According to the city, the new procedure is intended to shorten waiting times. Critics complain, however, that no independent evaluation is available so far.'
    }
  },
  {
    id: 'c2-wt-13-plain-language-rewrite',
    title: 'Plain German rewrite',
    useCase: 'Making official or academic text understandable.',
    register: 'professional',
    structure: ['Identify hidden action', 'Name actor', 'Use active verb', 'Keep necessary legal detail'],
    usefulPhrases: ['Das bedeutet konkret ...', 'Bitte ...', 'Sie müssen ...', 'Die Frist endet am ...'],
    exampleParagraph: {
      german: 'Das bedeutet konkret: Bitte reichen Sie die fehlenden Nachweise bis zum 15. Mai ein. Danach kann Ihr Antrag weiterbearbeitet werden.',
      english: 'Concretely, this means: Please submit the missing evidence by May 15. After that, your application can continue to be processed.'
    }
  },
  {
    id: 'c2-wt-14-counterargument',
    title: 'Counterargument and refutation',
    useCase: 'Responding fairly to an opposing view.',
    register: 'exam',
    structure: ['Present objection fairly', 'Accept valid part', 'Limit its scope', 'Return to your position'],
    usefulPhrases: ['Ein berechtigter Einwand lautet ...', 'Zuzugeben ist ...', 'Dies ändert jedoch nichts daran, dass ...', 'Ausschlaggebend bleibt ...'],
    exampleParagraph: {
      german: 'Ein berechtigter Einwand lautet, dass die Umstellung kurzfristig Kosten verursacht. Dies ändert jedoch nichts daran, dass langfristig erhebliche Effizienzgewinne möglich sind.',
      english: 'A legitimate objection is that the transition causes costs in the short term. However, this does not change the fact that significant efficiency gains are possible in the long term.'
    }
  },
  {
    id: 'c2-wt-15-application-motivation',
    title: 'Application motivation paragraph',
    useCase: 'Job application or scholarship application.',
    register: 'formal',
    structure: ['Connect experience to role', 'Name contribution', 'Show fit', 'Avoid empty enthusiasm'],
    usefulPhrases: ['Aufgrund meiner Erfahrung in ...', 'besonders reizt mich ...', 'Ich kann dazu beitragen ...', 'Die ausgeschriebene Position entspricht ...'],
    exampleParagraph: {
      german: 'Aufgrund meiner Erfahrung in der Projektkoordination kann ich dazu beitragen, komplexe Abläufe transparent zu strukturieren und zuverlässig umzusetzen.',
      english: 'Based on my experience in project coordination, I can contribute to structuring complex processes transparently and implementing them reliably.'
    }
  },
  {
    id: 'c2-wt-16-workplace-feedback',
    title: 'Diplomatic workplace feedback',
    useCase: 'Giving criticism without damaging cooperation.',
    register: 'professional',
    structure: ['Acknowledge effort', 'Name issue objectively', 'Explain effect', 'Suggest improvement'],
    usefulPhrases: ['Ich schätze ...', 'Aus meiner Sicht wäre es hilfreich ...', 'Derzeit entsteht dadurch ...', 'Für die nächste Runde schlage ich vor ...'],
    exampleParagraph: {
      german: 'Ich schätze die schnelle Umsetzung sehr. Aus meiner Sicht wäre es jedoch hilfreich, die Zuständigkeiten vor dem nächsten Schritt noch klarer zu definieren.',
      english: 'I very much appreciate the quick implementation. From my point of view, however, it would be helpful to define responsibilities more clearly before the next step.'
    }
  },
  {
    id: 'c2-wt-17-contract-issue',
    title: 'Contract or insurance issue',
    useCase: 'Writing about unclear conditions, fees, or claims.',
    register: 'formal',
    structure: ['Refer to document', 'Quote unclear point', 'Explain consequence', 'Ask for clarification'],
    usefulPhrases: ['In den Vertragsunterlagen heißt es ...', 'Unklar bleibt für mich ...', 'Dies hat zur Folge, dass ...', 'Ich bitte um eine nachvollziehbare Erläuterung.'],
    exampleParagraph: {
      german: 'In den Vertragsunterlagen bleibt für mich unklar, unter welchen Voraussetzungen zusätzliche Gebühren erhoben werden. Ich bitte daher um eine nachvollziehbare Erläuterung.',
      english: 'In the contract documents, it remains unclear to me under what conditions additional fees are charged. I therefore ask for a comprehensible explanation.'
    }
  },
  {
    id: 'c2-wt-18-ethical-evaluation',
    title: 'Ethical evaluation',
    useCase: 'Discussing AI, environment, medicine, surveillance, or social policy.',
    register: 'academic',
    structure: ['State conflict of values', 'Define criteria', 'Discuss trade-off', 'Conclude conditionally'],
    usefulPhrases: ['Im Kern geht es um den Konflikt zwischen ...', 'Aus ethischer Sicht ist entscheidend ...', 'Problematisch wird es, wenn ...', 'Vertretbar erscheint dies nur, sofern ...'],
    exampleParagraph: {
      german: 'Im Kern geht es um den Konflikt zwischen Effizienz und informationeller Selbstbestimmung. Vertretbar erscheint der Einsatz nur, sofern Transparenz und Kontrolle gewährleistet sind.',
      english: 'At its core, this is a conflict between efficiency and informational self-determination. Its use appears justifiable only if transparency and control are guaranteed.'
    }
  },
  {
    id: 'c2-wt-19-comparison-paragraph',
    title: 'Perspective comparison',
    useCase: 'Comparing two positions, models, countries, studies, or policies.',
    register: 'exam',
    structure: ['Name comparison axis', 'Present side A', 'Present side B', 'Evaluate difference'],
    usefulPhrases: ['Im Vergleich dazu ...', 'Während ... legt ... den Schwerpunkt auf ...', 'Der wesentliche Unterschied besteht darin ...', 'Daraus ergibt sich ...'],
    exampleParagraph: {
      german: 'Während das erste Modell den Schwerpunkt auf individuelle Verantwortung legt, betont das zweite stärker die Rolle institutioneller Rahmenbedingungen.',
      english: 'While the first model focuses on individual responsibility, the second places greater emphasis on the role of institutional conditions.'
    }
  },
  {
    id: 'c2-wt-20-final-recommendation',
    title: 'Final recommendation',
    useCase: 'Professional report, policy memo, or exam conclusion.',
    register: 'professional',
    structure: ['Summarize decisive finding', 'Recommend action', 'State condition', 'Mention next step'],
    usefulPhrases: ['Auf Grundlage der genannten Aspekte empfehle ich ...', 'Voraussetzung dafür ist ...', 'Als nächster Schritt sollte ...', 'Eine regelmäßige Evaluation wäre sinnvoll.'],
    exampleParagraph: {
      german: 'Auf Grundlage der genannten Aspekte empfehle ich eine schrittweise Einführung. Voraussetzung dafür ist, dass die Wirkung regelmäßig überprüft und bei Bedarf nachgesteuert wird.',
      english: 'Based on the aspects mentioned, I recommend gradual introduction. A prerequisite is that the effect is regularly reviewed and adjusted if necessary.'
    }
  }
];

const reformulationSeeds = c2FocusAreas.map((area) => ({
  topicId: area.topicId,
  title: area.title,
  spoken: area.wrong,
  formal: area.correct,
  academic: area.example,
  plain: area.registerCorrect,
  journalistic: area.literalCorrect
}));

export const c2ReformulationDrills: C2ReformulationDrill[] = reformulationSeeds.flatMap((seed, index) => [
  {
    id: `c2-rd-${pad(index)}-register`,
    skill: 'register-shift',
    prompt: `Shift the sentence into a more appropriate formal register for ${seed.title}.`,
    sourceSentence: seed.spoken,
    targetStyle: 'formal',
    modelAnswer: seed.formal,
    explanation: 'The model keeps the meaning but improves register, precision, and naturalness.'
  },
  {
    id: `c2-rd-${pad(index)}-nominal`,
    skill: 'nominalization',
    prompt: `Create a denser academic or formal version connected to ${seed.title}.`,
    sourceSentence: seed.plain,
    targetStyle: 'academic',
    modelAnswer: seed.academic,
    explanation: 'The model uses more abstract or structured wording while preserving the core idea.'
  },
  {
    id: `c2-rd-${pad(index)}-plain`,
    skill: 'verbalization',
    prompt: `Rewrite the sentence in clearer plain German without losing the core meaning.`,
    sourceSentence: seed.academic,
    targetStyle: 'neutral',
    modelAnswer: seed.plain,
    explanation: 'The model makes the sentence easier to process and often restores a clearer actor or action.'
  },
  {
    id: `c2-rd-${pad(index)}-compact`,
    skill: index % 2 === 0 ? 'compression' : 'argumentation',
    prompt: `Produce a concise C2 formulation that could fit a report, exam text, or news-style summary.`,
    sourceSentence: seed.formal,
    targetStyle: index % 2 === 0 ? 'journalistic' : 'formal',
    modelAnswer: seed.journalistic,
    explanation: 'The model compresses the idea and keeps the register controlled.'
  }
]);

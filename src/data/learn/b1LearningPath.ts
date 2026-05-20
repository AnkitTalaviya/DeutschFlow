import type { LearningActivity, LearningChapter } from './learningPathTypes';

function activities(
  chapterId: string,
  labels: {
    grammar: string;
    flashcards: string;
    pronunciation: string;
    story: string;
    quiz: string;
    listening: string;
    writing: string;
    speaking: string;
  },
): LearningActivity[] {
  return [
    {
      id: `${chapterId}-grammar`,
      type: 'grammar',
      title: labels.grammar,
      description: 'Open the static grammar lessons for this chapter only when you are ready.',
      buttonLabel: 'Start Grammar',
      estimatedMinutes: 15,
      required: true,
    },
    {
      id: `${chapterId}-flashcards`,
      type: 'flashcards',
      title: labels.flashcards,
      description: 'Load a focused vocabulary deck for this chapter. Nothing is generated until you tap.',
      buttonLabel: 'Load Flashcards',
      estimatedMinutes: 12,
      required: true,
    },
    {
      id: `${chapterId}-pronunciation`,
      type: 'pronunciation',
      title: labels.pronunciation,
      description: 'Practice the sounds and phrases that make this chapter usable in real speech.',
      buttonLabel: 'Start Pronunciation',
      estimatedMinutes: 8,
      required: false,
    },
    {
      id: `${chapterId}-story`,
      type: 'story',
      title: labels.story,
      description: 'Read a short sample text, or generate a personalized story if AI is configured.',
      buttonLabel: 'Load Story',
      estimatedMinutes: 12,
      required: false,
    },
    {
      id: `${chapterId}-quiz`,
      type: 'quiz',
      title: labels.quiz,
      description: 'Check the core grammar and vocabulary ideas from this chapter.',
      buttonLabel: 'Start Quiz',
      estimatedMinutes: 10,
      required: true,
    },
    {
      id: `${chapterId}-listening`,
      type: 'listening',
      title: labels.listening,
      description: 'Load a listening task with short German prompts and a practical comprehension goal.',
      buttonLabel: 'Start Listening',
      estimatedMinutes: 8,
      required: false,
    },
    {
      id: `${chapterId}-writing`,
      type: 'writing',
      title: labels.writing,
      description: 'Write a short answer. AI correction is optional; the prompt works offline.',
      buttonLabel: 'Start Writing',
      estimatedMinutes: 12,
      required: true,
    },
    {
      id: `${chapterId}-speaking`,
      type: 'speaking',
      title: labels.speaking,
      description: 'Use the prompt as a self-speaking drill. AI roleplay can be added later.',
      buttonLabel: 'Practice Speaking',
      estimatedMinutes: 8,
      required: false,
    },
  ];
}

export const B1_STATIC_READINGS: Record<string, { title: string; content: string; translation: string }> = {
  'b1-reading-bridge': {
    title: 'Ein neues Kapitel',
    content:
      'Ich lebe jetzt seit zwei Jahren in Deutschland. Am Anfang habe ich fast gar kein Deutsch gesprochen. Heute kann ich mich in den meisten Situationen verständigen — auf der Arbeit, beim Arzt, auch bei schwierigen Gesprächen. Mein Deutsch ist noch nicht perfekt, aber ich lerne jeden Tag. Das Wichtigste ist, dass ich nicht aufgebe.',
    translation:
      'I have been living in Germany for two years now. At the beginning I spoke almost no German at all. Today I can communicate in most situations — at work, at the doctor\'s, even in difficult conversations. My German is not yet perfect, but I learn every day. The most important thing is that I do not give up.',
  },
  'b1-reading-past': {
    title: 'Ein schwieriger Tag in Deutschland',
    content:
      'Letzten Montag hatte ich einen anstrengenden Tag. Zuerst bin ich zur Ausländerbehörde gefahren, aber das Büro war geschlossen. Ich hatte meinen Termin falsch eingetragen. Also musste ich nach Hause fahren und einen neuen Termin beantragen. Abends war ich so müde, dass ich früh ins Bett gegangen bin. Manchmal ist das Leben hier nicht einfach.',
    translation:
      'Last Monday I had an exhausting day. First I went to the immigration office, but the office was closed. I had entered my appointment incorrectly. So I had to go home and apply for a new appointment. In the evening I was so tired that I went to bed early. Sometimes life here is not easy.',
  },
  'b1-reading-future': {
    title: 'Meine Pläne für das nächste Jahr',
    content:
      'Im nächsten Jahr möchte ich meinen B2-Kurs anfangen. Außerdem suche ich eine bessere Wohnung, weil meine jetzt zu klein ist. Ich habe vor, mehr Sport zu machen und gesünder zu essen. Mein größter Wunsch ist, eine Festanstellung zu finden. Wenn alles klappt, werde ich hier in Deutschland bleiben.',
    translation:
      'Next year I would like to start my B2 course. I am also looking for a better flat because mine is too small now. I plan to do more sport and eat more healthily. My biggest wish is to find a permanent job. If everything works out, I will stay here in Germany.',
  },
  'b1-reading-opinions': {
    title: 'Homeoffice — Fluch oder Segen?',
    content:
      'Viele Menschen arbeiten heute von zu Hause aus. Einerseits spart man Zeit, weil man nicht pendeln muss. Andererseits vermisst man den Kontakt zu Kollegen. Ich persönlich finde Homeoffice gut, weil ich konzentrierter arbeite. Trotzdem treffe ich mich einmal pro Woche im Büro, damit ich nicht den Anschluss verliere.',
    translation:
      'Many people work from home today. On the one hand, you save time because you do not have to commute. On the other hand, you miss contact with colleagues. Personally, I find working from home good because I work more focused. Nevertheless, I meet at the office once a week so that I do not lose touch.',
  },
  'b1-reading-work': {
    title: 'Der erste Tag im Praktikum',
    content:
      'Gestern war mein erster Tag im Praktikum. Meine Betreuerin hat mir zuerst das Büro gezeigt und mir erklärt, wie die Systeme funktionieren. Dann durfte ich gleich an einem kleinen Projekt mitarbeiten. Alle waren freundlich und geduldig. Am Ende des Tages habe ich eine E-Mail an meine Betreuerin geschrieben, um mich für die Einführung zu bedanken.',
    translation:
      'Yesterday was my first day at the internship. My supervisor first showed me the office and explained how the systems work. Then I was allowed to immediately participate in a small project. Everyone was friendly and patient. At the end of the day I wrote an email to my supervisor to thank her for the introduction.',
  },
  'b1-reading-university': {
    title: 'Prüfungszeit',
    content:
      'In zwei Wochen beginnen meine Prüfungen. Ich lerne jeden Tag vier bis fünf Stunden. Das Fach, das mich am meisten stresst, ist Statistik. Ich habe meinen Professor gefragt, ob es eine Sprechstunde gibt. Er hat geantwortet, dass er mittwochs von 14 bis 16 Uhr Zeit hat. Ich werde hingehen und meine Fragen stellen.',
    translation:
      'My exams begin in two weeks. I study four to five hours every day. The subject that stresses me the most is statistics. I asked my professor whether there is office hours. He answered that he has time on Wednesdays from 2 to 4 pm. I will go and ask my questions.',
  },
  'b1-reading-housing': {
    title: 'Ärger mit dem Vermieter',
    content:
      'Seit drei Wochen funktioniert die Heizung in meiner Wohnung nicht richtig. Ich habe meinen Vermieter zweimal angerufen, aber er hat sich nicht gemeldet. Deshalb habe ich ihm eine schriftliche Nachricht geschickt. Darin habe ich erklärt, dass das Problem dringend gelöst werden muss. Ich hoffe, dass er bald reagiert.',
    translation:
      'For three weeks the heating in my flat has not been working properly. I called my landlord twice, but he did not get back to me. That is why I sent him a written message. In it I explained that the problem must be solved urgently. I hope that he will respond soon.',
  },
  'b1-reading-health': {
    title: 'Beim Hausarzt',
    content:
      'Letzte Woche war ich beim Arzt, weil ich seit Tagen Halsschmerzen hatte und mich sehr schlapp gefühlt habe. Der Arzt hat mir erklärt, dass ich eine leichte Infektion habe. Er hat mir geraten, viel zu trinken und mich auszuruhen. Er hat mir auch ein Antibiotikum verschrieben, falls es nicht besser wird. Nach ein paar Tagen ging es mir schon besser.',
    translation:
      'Last week I went to the doctor because I had had a sore throat for days and felt very weak. The doctor explained to me that I have a mild infection. He advised me to drink a lot and rest. He also prescribed an antibiotic in case it does not get better. After a few days I was already feeling better.',
  },
  'b1-reading-complaints': {
    title: 'Zugverspätung und Ärger',
    content:
      'Mein Zug hatte heute 45 Minuten Verspätung. Ich habe meinen Anschlusszug verpasst und musste eine Stunde warten. Am Schalter habe ich höflich gefragt, ob ich eine Entschädigung beantragen kann. Die Mitarbeiterin hat mir ein Formular gegeben und erklärt, wie ich es ausfüllen soll. Es ist ärgerlich, aber ich bleibe ruhig.',
    translation:
      'My train was 45 minutes late today. I missed my connecting train and had to wait an hour. At the counter I politely asked whether I could apply for compensation. The employee gave me a form and explained how I should fill it in. It is annoying, but I remain calm.',
  },
  'b1-reading-relative': {
    title: 'Die Wohnung, die ich gefunden habe',
    content:
      'Ich habe endlich eine Wohnung gefunden, die zu mir passt. Sie liegt in einem Viertel, das ruhig und gut angebunden ist. Der Vermieter, dem ich gestern geschrieben habe, hat schnell geantwortet. Die Wohnung, deren Miete ich mir leisten kann, ist ab dem ersten möbliert verfügbar. Ich bin sehr erleichtert.',
    translation:
      'I have finally found a flat that suits me. It is in a neighbourhood that is quiet and well connected. The landlord, to whom I wrote yesterday, replied quickly. The flat, whose rent I can afford, is available furnished from the first. I am very relieved.',
  },
  'b1-reading-konjunktiv': {
    title: 'Was würdest du tun?',
    content:
      'Wenn ich mehr Zeit hätte, würde ich jeden Tag eine Stunde Deutsch lernen. Wenn das Wetter besser wäre, könnten wir ein Picknick machen. Mein Freund sagt, er würde gerne in Berlin wohnen, wenn er dort eine Stelle fände. Manchmal stellt man sich vor, wie das Leben anders sein könnte. Aber man muss mit dem anfangen, was man hat.',
    translation:
      'If I had more time, I would learn German for an hour every day. If the weather were better, we could have a picnic. My friend says he would like to live in Berlin if he found a job there. Sometimes you imagine how life could be different. But you have to start with what you have.',
  },
  'b1-reading-passive': {
    title: 'Wie wird ein Antrag bearbeitet?',
    content:
      'Zuerst wird das Formular vom Antragsteller ausgefüllt. Dann werden alle Unterlagen geprüft. Falls etwas fehlt, wird eine Nachricht verschickt. Der Antrag wird normalerweise innerhalb von vier Wochen bearbeitet. Am Ende wird eine Bestätigung per E-Mail gesendet. Es empfiehlt sich, alle Dokumente vorher zu kopieren.',
    translation:
      'First the form is filled in by the applicant. Then all documents are checked. If something is missing, a message is sent. The application is usually processed within four weeks. At the end a confirmation is sent by email. It is advisable to copy all documents beforehand.',
  },
  'b1-reading-emails': {
    title: 'Eine formelle E-Mail schreiben',
    content:
      'Sehr geehrte Damen und Herren, ich schreibe Ihnen bezüglich meiner Bewerbung um den Praktikumsplatz in Ihrer Abteilung. Ich würde mich sehr freuen, wenn Sie mir mitteilen könnten, ob meine Unterlagen vollständig sind. Falls Sie weitere Informationen benötigen, stehe ich Ihnen gerne zur Verfügung. Mit freundlichen Grüßen, Mia Schmidt.',
    translation:
      'Dear Sir or Madam, I am writing to you regarding my application for the internship position in your department. I would be very pleased if you could let me know whether my documents are complete. Should you require any further information, I am happy to be of assistance. Yours sincerely, Mia Schmidt.',
  },
  'b1-reading-discussion': {
    title: 'Sollte man soziale Medien begrenzen?',
    content:
      'In unserer Klasse haben wir darüber diskutiert, ob man die Zeit auf sozialen Medien begrenzen sollte. Einige Kursteilnehmer waren dafür, weil es die Konzentration verbessert. Andere haben dagegen argumentiert, dass soziale Medien für Kommunikation und Information wichtig sind. Am Ende waren wir uns einig, dass ein gesundes Gleichgewicht am besten ist.',
    translation:
      'In our class we discussed whether one should limit time on social media. Some course participants were in favour because it improves concentration. Others argued against it saying that social media is important for communication and information. In the end we agreed that a healthy balance is best.',
  },
  'b1-reading-technology': {
    title: 'Deutsch lernen mit Apps',
    content:
      'Immer mehr Menschen lernen Sprachen mit Apps auf ihrem Smartphone. Es wird diskutiert, ob diese Methode genauso effektiv ist wie ein Sprachkurs. Einerseits kann man überall und jederzeit üben. Andererseits fehlt die Interaktion mit echten Menschen. Ich nutze eine App täglich, aber ich gehe auch zum Kurs — weil beides zusammen am besten funktioniert.',
    translation:
      'More and more people are learning languages with apps on their smartphones. It is being discussed whether this method is just as effective as a language course. On the one hand you can practise anywhere and at any time. On the other hand, interaction with real people is missing. I use an app every day, but I also attend a course — because both together work best.',
  },
  'b1-reading-final': {
    title: 'Bereit für B2',
    content:
      'Ich habe den B1-Kurs abgeschlossen. Es war nicht immer einfach, aber ich habe viel gelernt. Ich kann jetzt über vergangene Ereignisse erzählen, Meinungen begründen, formelle E-Mails schreiben und Passiv-Sätze verstehen. Mein nächstes Ziel ist B2. Ich weiß, dass es schwieriger wird — aber ich bin bereit, weiterzumachen.',
    translation:
      'I have completed the B1 course. It was not always easy, but I have learned a lot. I can now talk about past events, justify opinions, write formal emails, and understand passive sentences. My next goal is B2. I know it will be more difficult — but I am ready to continue.',
  },
};

export const B1_LEARNING_CHAPTERS: LearningChapter[] = [
  // ── Chapter 1 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-01-bridge-real-conversations',
    level: 'B1',
    order: 1,
    title: 'B1 Bridge: From Simple Sentences to Real Conversations',
    subtitle: 'Upgrade your A2 foundations and start speaking at B1 level.',
    realLifeGoal: 'Connect ideas into longer, more natural sentences and hold conversations beyond simple Q&A.',
    estimatedMinutes: 75,
    difficulty: 'easy',
    outcomes: [
      'Use subordinate clauses (weil, dass, obwohl) confidently.',
      'Place verbs correctly in complex sentences.',
      'Use key B1 connectors to link ideas smoothly.',
      'Write a short self-introduction at B1 level.',
    ],
    grammarTopicIds: [
      'b1-a2-cases-longer-sentences',
      'b1-a2-subordinate-clause-review',
      'b1-a2-adjectives-prepositions-bridge',
      'b1-connector-effects',
    ],
    vocabThemes: ['b1-chapter-01-bridge-real-conversations'],
    pronunciationFocus: ['compound sentence rhythm', 'verb-end intonation', 'connector stress'],
    storyPrompt: {
      title: 'Ein neues Kapitel',
      topic: 'daily life and progress in German at B1 level',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-bridge',
    },
    listeningPrompt: {
      title: 'Connected everyday speech',
      task: 'Listen for weil, deshalb, trotzdem, and obwohl as spoken connectors in context.',
    },
    writingPrompt: {
      title: 'B1 self-introduction',
      prompt: 'Write a short paragraph (40–60 words) introducing yourself at B1 level: who you are, where you live, what you do, and one goal for this year.',
      minWords: 40,
    },
    activities: activities('b1-chapter-01-bridge-real-conversations', {
      grammar: 'Subordinate clauses, word order, and B1 connectors',
      flashcards: 'Opinions and everyday B1 conversation',
      pronunciation: 'Compound sentence rhythm and connector stress',
      story: 'Ein neues Kapitel',
      quiz: 'Subordinate clauses and connector quiz',
      listening: 'Connected everyday speech with B1 connectors',
      writing: 'B1 self-introduction paragraph',
      speaking: 'Tell your story in three connected sentences',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-01-bridge-real-conversations-grammar',
        'b1-chapter-01-bridge-real-conversations-flashcards',
        'b1-chapter-01-bridge-real-conversations-quiz',
        'b1-chapter-01-bridge-real-conversations-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 2 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-02-past-experiences',
    level: 'B1',
    order: 2,
    title: 'Talking About Past Experiences',
    subtitle: 'Tell stories about what happened — with Perfekt, Präteritum, and time connectors.',
    realLifeGoal: 'Narrate a personal story or explain what happened in the past without stopping to think about tense.',
    estimatedMinutes: 80,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-01-bridge-real-conversations',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use Präteritum of sein, haben, and all modal verbs.',
      'Distinguish Perfekt (spoken) vs Präteritum (written/sein/haben/modal).',
      'Use time connectors: als, nachdem, bevor, während, seitdem.',
      'Tell a short past story clearly.',
    ],
    grammarTopicIds: [
      'b1-a2-past-tense-bridge',
      'b1-perfekt-vs-praeteritum',
      'b1-modal-praeteritum',
      'b1-narration-time-connectors',
      'b1-als-vs-wenn',
      'b1-nachdem-bevor-waehrend-seitdem',
    ],
    vocabThemes: ['b1-chapter-02-past-experiences'],
    pronunciationFocus: ['war/hatte stress', 'narrative pacing', '-te ending in Präteritum'],
    storyPrompt: {
      title: 'Ein schwieriger Tag in Deutschland',
      topic: 'a difficult day navigating German bureaucracy',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-past',
    },
    listeningPrompt: {
      title: 'A personal story',
      task: 'Listen for Präteritum forms and time connectors that structure the narrative.',
    },
    writingPrompt: {
      title: 'A memorable experience',
      prompt: 'Write about a memorable day or experience in 50–70 words. Use at least two time connectors (als, nachdem, bevor) and Präteritum for sein and haben.',
      minWords: 50,
    },
    activities: activities('b1-chapter-02-past-experiences', {
      grammar: 'Perfekt vs Präteritum, modal past, and time connectors',
      flashcards: 'Weekend, travel, and personal experience vocabulary',
      pronunciation: 'Narrative pacing and Präteritum endings',
      story: 'Ein schwieriger Tag in Deutschland',
      quiz: 'Past tense and time connector quiz',
      listening: 'Short personal story in past tense',
      writing: 'Write about a memorable experience',
      speaking: 'Tell what happened last week in 5 sentences',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-02-past-experiences-grammar',
        'b1-chapter-02-past-experiences-flashcards',
        'b1-chapter-02-past-experiences-quiz',
        'b1-chapter-02-past-experiences-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 3 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-03-plans-goals-future',
    level: 'B1',
    order: 3,
    title: 'Plans, Goals & Future Intentions',
    subtitle: 'Talk about what you will do, want to do, and hope for.',
    realLifeGoal: 'Explain your near and longer-term plans clearly — for work, studies, or personal goals.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-02-past-experiences',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Express future plans using present tense with time markers.',
      'Use werden + infinitive for predictions and formal future.',
      'Use damit and um...zu to express purpose.',
      'Describe your goals and plans in structured speech.',
    ],
    grammarTopicIds: [
      'b1-obwohl-damit-sodass',
      'b1-damit-vs-umzu-advanced',
      'b1-zu-infinitive-expanded',
      'b1-experiences-plans-problems',
    ],
    vocabThemes: ['b1-chapter-03-plans-goals-future'],
    pronunciationFocus: ['werden pronunciation', 'purpose clause intonation', 'infinitive stress'],
    storyPrompt: {
      title: 'Meine Pläne für das nächste Jahr',
      topic: 'future plans for work, studies, and personal goals',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-future',
    },
    listeningPrompt: {
      title: 'Plans and intentions',
      task: 'Listen for purpose expressions (damit, um...zu) and future markers.',
    },
    writingPrompt: {
      title: 'My next six months',
      prompt: 'Write 50–70 words about your plans for the next six months. Include at least one damit-sentence and one um...zu-sentence.',
      minWords: 50,
    },
    activities: activities('b1-chapter-03-plans-goals-future', {
      grammar: 'Future with werden, damit, um...zu, and zu-infinitive',
      flashcards: 'Goals, plans, studies, and career vocabulary',
      pronunciation: 'Future and purpose clause intonation',
      story: 'Meine Pläne für das nächste Jahr',
      quiz: 'Future forms and purpose clauses quiz',
      listening: 'Plans and intentions dialogue',
      writing: 'Write about your next six months',
      speaking: 'Explain your plans for next year in one minute',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-03-plans-goals-future-grammar',
        'b1-chapter-03-plans-goals-future-flashcards',
        'b1-chapter-03-plans-goals-future-quiz',
        'b1-chapter-03-plans-goals-future-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 4 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-04-opinions-reasons',
    level: 'B1',
    order: 4,
    title: 'Giving Opinions and Reasons',
    subtitle: 'Express what you think and why — and back it up.',
    realLifeGoal: 'State opinions clearly, support them with reasons, and compare advantages and disadvantages.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-03-plans-goals-future',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use weil, denn, deshalb, trotzdem correctly.',
      'Introduce and support opinions with B1-level phrases.',
      'Compare two options using einerseits...andererseits.',
      'Write a short opinion paragraph with supporting reasons.',
    ],
    grammarTopicIds: [
      'b1-connectors-consequence-contrast',
      'b1-connectors-addition-limitation',
      'b1-einerseits-text-flow',
      'b1-everyday-opinions-agreement',
    ],
    vocabThemes: ['b1-chapter-04-opinions-reasons'],
    pronunciationFocus: ['opinion phrase stress', 'denn vs weil intonation', 'contrast emphasis'],
    storyPrompt: {
      title: 'Homeoffice — Fluch oder Segen?',
      topic: 'pros and cons of working from home',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-opinions',
    },
    listeningPrompt: {
      title: 'Opinions in conversation',
      task: 'Listen for how speakers introduce and support opinions with connectors.',
    },
    writingPrompt: {
      title: 'Your opinion on a daily topic',
      prompt: 'Write a 50–70 word opinion paragraph on: Is learning German worth the effort? Use at least three different connectors (weil, deshalb, trotzdem or obwohl).',
      minWords: 50,
    },
    activities: activities('b1-chapter-04-opinions-reasons', {
      grammar: 'Connectors: weil, denn, deshalb, trotzdem, einerseits',
      flashcards: 'Opinions, preferences, and society vocabulary',
      pronunciation: 'Opinion phrasing and contrast stress',
      story: 'Homeoffice — Fluch oder Segen?',
      quiz: 'Connector usage and opinion phrase quiz',
      listening: 'Opinion exchange dialogue',
      writing: 'Opinion paragraph with reasons',
      speaking: 'Give your opinion on one topic for 60 seconds',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-04-opinions-reasons-grammar',
        'b1-chapter-04-opinions-reasons-flashcards',
        'b1-chapter-04-opinions-reasons-quiz',
        'b1-chapter-04-opinions-reasons-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 5 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-05-work-professional',
    level: 'B1',
    order: 5,
    title: 'Work, Internship & Professional Communication',
    subtitle: 'Communicate professionally in German at work and in emails.',
    realLifeGoal: 'Speak and write politely in a German-speaking workplace or internship from day one.',
    estimatedMinutes: 80,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-04-opinions-reasons',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use formal Sie in professional contexts.',
      'Make polite requests using Konjunktiv II.',
      'Use verbs with prepositions in work contexts.',
      'Write a professional email to a supervisor.',
    ],
    grammarTopicIds: [
      'b1-konjunktiv-ii-polite',
      'b1-wuerde-infinitive-fixed-forms',
      'b1-verbs-with-prepositions-depth',
      'b1-formal-emails-complaints',
    ],
    vocabThemes: ['b1-chapter-05-work-professional'],
    pronunciationFocus: ['formal address stress', 'polite request intonation', 'Sie vs sie pronunciation context'],
    storyPrompt: {
      title: 'Der erste Tag im Praktikum',
      topic: 'first day at a German internship',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-work',
    },
    listeningPrompt: {
      title: 'Professional conversation at work',
      task: 'Listen for polite requests, Konjunktiv II forms, and formal address in workplace dialogue.',
    },
    writingPrompt: {
      title: 'Email to your supervisor',
      prompt: 'Write a formal email (50–70 words) to your supervisor asking for feedback on a task. Use formal Sie, Konjunktiv II for the request, and a proper email greeting and sign-off.',
      minWords: 50,
    },
    activities: activities('b1-chapter-05-work-professional', {
      grammar: 'Konjunktiv II polite forms, verbs with prepositions',
      flashcards: 'Workplace, internship, tasks, and meetings vocabulary',
      pronunciation: 'Formal address and polite request intonation',
      story: 'Der erste Tag im Praktikum',
      quiz: 'Professional communication and Konjunktiv II quiz',
      listening: 'Workplace dialogue with polite requests',
      writing: 'Email to supervisor',
      speaking: 'Ask your boss for clarification using Sie and Konjunktiv II',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-05-work-professional-grammar',
        'b1-chapter-05-work-professional-flashcards',
        'b1-chapter-05-work-professional-quiz',
        'b1-chapter-05-work-professional-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 6 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-06-university-study',
    level: 'B1',
    order: 6,
    title: 'University, Exams & Study Life',
    subtitle: 'Navigate academic life in Germany with confidence.',
    realLifeGoal: 'Talk about study problems, exams, and deadlines, and write to a professor professionally.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-05-work-professional',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use modal verbs for obligations and permissions in academic contexts.',
      'Form indirect questions correctly.',
      'Use subordinate clauses in written and spoken requests.',
      'Ask a professor for help in formal German.',
    ],
    grammarTopicIds: [
      'b1-a2-subordinate-clause-review',
      'b1-indirect-questions-review',
      'b1-reported-speech-dass',
      'b1-reported-questions',
    ],
    vocabThemes: ['b1-chapter-06-university-study'],
    pronunciationFocus: ['indirect question intonation', 'ob pronunciation', 'university term stress'],
    storyPrompt: {
      title: 'Prüfungszeit',
      topic: 'exam stress and asking a professor for help',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-university',
    },
    listeningPrompt: {
      title: 'Student conversation about exams',
      task: 'Listen for indirect questions, dass-clauses, and modal verbs expressing obligation.',
    },
    writingPrompt: {
      title: 'Email to professor',
      prompt: 'Write a formal email (50–70 words) to your professor asking about exam dates. Use an indirect question (ob/wann) and Konjunktiv II for politeness.',
      minWords: 50,
    },
    activities: activities('b1-chapter-06-university-study', {
      grammar: 'Indirect questions, dass-clauses, modal verbs for obligations',
      flashcards: 'University, exams, deadlines, and presentations',
      pronunciation: 'Question and subordinate clause intonation',
      story: 'Prüfungszeit',
      quiz: 'Indirect questions and reported speech quiz',
      listening: 'Student conversation about exams',
      writing: 'Email to professor about exam dates',
      speaking: 'Ask for help from a professor — roleplay',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-06-university-study-grammar',
        'b1-chapter-06-university-study-flashcards',
        'b1-chapter-06-university-study-quiz',
        'b1-chapter-06-university-study-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 7 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-07-housing-contracts',
    level: 'B1',
    order: 7,
    title: 'Housing, Contracts & Neighbour Problems',
    subtitle: 'Explain apartment issues, understand rental contracts, and contact your landlord.',
    realLifeGoal: 'Handle real-life housing situations in German — repairs, noise, contracts, and complaints.',
    estimatedMinutes: 80,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-06-university-study',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Understand dative and accusative prepositions in housing contexts.',
      'Use relative clauses to describe apartments and conditions.',
      'Use passive voice to describe repairs (intro).',
      'Write a message to a landlord about a problem.',
    ],
    grammarTopicIds: [
      'b1-relative-clauses-core',
      'b1-relative-dative-plural',
      'b1-passive-present-praeteritum',
      'b1-da-wo-compounds',
    ],
    vocabThemes: ['b1-chapter-07-housing-contracts'],
    pronunciationFocus: ['relative clause pause', 'passive construction rhythm', 'complaint tone'],
    storyPrompt: {
      title: 'Ärger mit dem Vermieter',
      topic: 'dealing with a broken heating and a slow landlord',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-housing',
    },
    listeningPrompt: {
      title: 'Tenant-landlord conversation',
      task: 'Listen for passive constructions and relative clauses used to describe the problem.',
    },
    writingPrompt: {
      title: 'Message to landlord',
      prompt: 'Write a formal message (50–70 words) to your landlord about a broken heater. Describe the problem, when it started, and request a repair. Use at least one passive sentence.',
      minWords: 50,
    },
    activities: activities('b1-chapter-07-housing-contracts', {
      grammar: 'Relative clauses, passive intro, da-compounds',
      flashcards: 'Rent, contract, repairs, and neighbours vocabulary',
      pronunciation: 'Relative clause pausing and complaint intonation',
      story: 'Ärger mit dem Vermieter',
      quiz: 'Relative clauses and passive voice quiz',
      listening: 'Tenant and landlord conversation',
      writing: 'Message to landlord about repair',
      speaking: 'Describe your apartment and one problem',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-07-housing-contracts-grammar',
        'b1-chapter-07-housing-contracts-flashcards',
        'b1-chapter-07-housing-contracts-quiz',
        'b1-chapter-07-housing-contracts-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 8 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-08-health-insurance',
    level: 'B1',
    order: 8,
    title: 'Health, Insurance & Appointments',
    subtitle: 'Describe symptoms, make appointments, and understand medical advice.',
    realLifeGoal: 'Handle any health-related interaction in German — doctor, pharmacy, insurance — with confidence.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-07-housing-contracts',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use reflexive verbs in health contexts.',
      'Use dative verbs: helfen, empfehlen, verschreiben.',
      'Give and receive advice using sollen/sollte.',
      'Describe symptoms clearly and make a doctor appointment.',
    ],
    grammarTopicIds: [
      'b1-reflexive-verbs-with-prepositions',
      'b1-everyday-advice',
      'b1-appointments-symptoms-bureaucracy',
      'b1-scheinen-anfangen-aufhoeren-versuchen',
    ],
    vocabThemes: ['b1-chapter-08-health-insurance'],
    pronunciationFocus: ['symptom description pace', 'empfehlen/verschreiben stress', 'wh-question at appointment'],
    storyPrompt: {
      title: 'Beim Hausarzt',
      topic: 'a doctor visit with symptoms and advice',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-health',
    },
    listeningPrompt: {
      title: 'Appointment at the doctor',
      task: 'Listen for symptom descriptions, dative verbs, and advice phrases in a medical dialogue.',
    },
    writingPrompt: {
      title: 'Describe how you feel',
      prompt: 'Write 50–70 words about a time you were sick. Include symptoms, what the doctor said, and what you were advised to do. Use at least one sollte-sentence.',
      minWords: 50,
    },
    activities: activities('b1-chapter-08-health-insurance', {
      grammar: 'Reflexive verbs, dative verbs, and sollte for advice',
      flashcards: 'Health, symptoms, insurance, and doctor vocabulary',
      pronunciation: 'Medical vocabulary and appointment phrasing',
      story: 'Beim Hausarzt',
      quiz: 'Health vocabulary and advice grammar quiz',
      listening: 'Doctor appointment dialogue',
      writing: 'Describe a time you were sick',
      speaking: 'Call and make a doctor appointment — roleplay',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-08-health-insurance-grammar',
        'b1-chapter-08-health-insurance-flashcards',
        'b1-chapter-08-health-insurance-quiz',
        'b1-chapter-08-health-insurance-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 9 ──────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-09-travel-complaints',
    level: 'B1',
    order: 9,
    title: 'Travel Problems, Complaints & Customer Service',
    subtitle: 'Handle delays, cancellations, and complaints politely in German.',
    realLifeGoal: 'Stay calm and communicate clearly when things go wrong while travelling or using services.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-08-health-insurance',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Make polite complaints using Konjunktiv II.',
      'Use passive in official announcements.',
      'Explain a problem with connectors and logical structure.',
      'Write a polite complaint email.',
    ],
    grammarTopicIds: [
      'b1-konjunktiv-ii-polite',
      'b1-hypothetical-wenn',
      'b1-passive-present-praeteritum',
      'b1-connectors-consequence-contrast',
    ],
    vocabThemes: ['b1-chapter-09-travel-complaints'],
    pronunciationFocus: ['complaint intonation', 'polite vs frustrated tone', 'delay announcement style'],
    storyPrompt: {
      title: 'Zugverspätung und Ärger',
      topic: 'dealing with a delayed train and requesting compensation',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-complaints',
    },
    listeningPrompt: {
      title: 'Station announcement and complaint',
      task: 'Listen for passive constructions in official announcements and Konjunktiv II in polite complaints.',
    },
    writingPrompt: {
      title: 'Complaint email to Deutsche Bahn',
      prompt: 'Write a formal complaint email (60–80 words) about a train delay. Explain what happened, the impact it had, and request compensation. Use Konjunktiv II and at least one passive sentence.',
      minWords: 60,
    },
    activities: activities('b1-chapter-09-travel-complaints', {
      grammar: 'Polite Konjunktiv II, passive for announcements, connectors',
      flashcards: 'Delays, tickets, hotel, and complaint vocabulary',
      pronunciation: 'Complaint tone and polite firmness',
      story: 'Zugverspätung und Ärger',
      quiz: 'Complaint grammar and passive quiz',
      listening: 'Station announcement and customer service dialogue',
      writing: 'Formal complaint email',
      speaking: 'Complain politely at a service counter — roleplay',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-09-travel-complaints-grammar',
        'b1-chapter-09-travel-complaints-flashcards',
        'b1-chapter-09-travel-complaints-quiz',
        'b1-chapter-09-travel-complaints-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 10 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-10-relative-clauses',
    level: 'B1',
    order: 10,
    title: 'Relative Clauses for Better Descriptions',
    subtitle: 'Describe people, places, and objects more precisely and naturally.',
    realLifeGoal: 'Add detail and texture to your German by connecting descriptions using relative clauses.',
    estimatedMinutes: 80,
    difficulty: 'hard',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-09-travel-complaints',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Form relative clauses with correct gender and case agreement.',
      'Use accusative and dative relative pronouns accurately.',
      'Use relative pronouns with prepositions.',
      'Describe a person, place, or situation using a relative clause.',
    ],
    grammarTopicIds: [
      'b1-relative-clauses-core',
      'b1-relative-dative-plural',
      'b1-relative-pronouns-overview',
      'b1-pronoun-reference-clarity',
    ],
    vocabThemes: ['b1-chapter-10-relative-clauses'],
    pronunciationFocus: ['relative clause pause pattern', 'den/dem/denen distinction', 'whose-clause flow'],
    storyPrompt: {
      title: 'Die Wohnung, die ich gefunden habe',
      topic: 'finding the perfect flat described with relative clauses',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-relative',
    },
    listeningPrompt: {
      title: 'Describing people and places',
      task: 'Listen for relative pronouns and pay attention to the gender and case used in each clause.',
    },
    writingPrompt: {
      title: 'Describe your ideal apartment',
      prompt: 'Write 50–70 words describing your ideal apartment using at least two relative clauses. Include one dative relative pronoun.',
      minWords: 50,
    },
    activities: activities('b1-chapter-10-relative-clauses', {
      grammar: 'Relative pronouns — nominative, accusative, dative, plural',
      flashcards: 'Descriptions, places, and people vocabulary',
      pronunciation: 'Pause patterns before relative clauses',
      story: 'Die Wohnung, die ich gefunden habe',
      quiz: 'Relative clause case and agreement quiz',
      listening: 'Descriptions using relative clauses',
      writing: 'Describe your ideal apartment',
      speaking: 'Describe a person you know using two relative clauses',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-10-relative-clauses-grammar',
        'b1-chapter-10-relative-clauses-flashcards',
        'b1-chapter-10-relative-clauses-quiz',
        'b1-chapter-10-relative-clauses-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 11 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-11-konjunktiv-ii',
    level: 'B1',
    order: 11,
    title: 'Konjunktiv II for Polite Requests and Advice',
    subtitle: 'Make polite requests, give advice, and talk about hypothetical situations.',
    realLifeGoal: 'Sound naturally polite in German — at work, with strangers, and in formal situations.',
    estimatedMinutes: 80,
    difficulty: 'hard',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-10-relative-clauses',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use könnte, würde, hätte, wäre for polite requests and hypotheticals.',
      'Form wenn-sentences with Konjunktiv II.',
      'Give advice using sollte.',
      'Ask for help politely in work and everyday situations.',
    ],
    grammarTopicIds: [
      'b1-konjunktiv-ii-polite',
      'b1-hypothetical-wenn',
      'b1-wishes-advice-unreal',
      'b1-wuerde-infinitive-fixed-forms',
    ],
    vocabThemes: ['b1-chapter-11-konjunktiv-ii'],
    pronunciationFocus: ['Konjunktiv II softening', 'wenn-clause pausing', 'advice tone'],
    storyPrompt: {
      title: 'Was würdest du tun?',
      topic: 'hypothetical situations and giving advice',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-konjunktiv',
    },
    listeningPrompt: {
      title: 'Polite requests and hypotheticals',
      task: 'Listen for könnte, würde, hätte, and wäre and notice how they change the tone.',
    },
    writingPrompt: {
      title: 'Advice to a friend',
      prompt: 'Write 50–70 words giving advice to a friend who is stressed about their German level. Use at least two sollte-sentences and one wenn-clause.',
      minWords: 50,
    },
    activities: activities('b1-chapter-11-konjunktiv-ii', {
      grammar: 'könnte, würde, hätte, wäre — forms and usage',
      flashcards: 'Advice, problems, and polite communication vocabulary',
      pronunciation: 'Konjunktiv II softening and polite tone',
      story: 'Was würdest du tun?',
      quiz: 'Konjunktiv II and hypothetical wenn quiz',
      listening: 'Polite requests and suggestions dialogue',
      writing: 'Advice letter to a friend',
      speaking: 'Ask for help politely — Konjunktiv II roleplay',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-11-konjunktiv-ii-grammar',
        'b1-chapter-11-konjunktiv-ii-flashcards',
        'b1-chapter-11-konjunktiv-ii-quiz',
        'b1-chapter-11-konjunktiv-ii-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 12 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-12-passive-voice',
    level: 'B1',
    order: 12,
    title: 'Passive Voice in Everyday and Official German',
    subtitle: 'Understand official texts, signs, and announcements — and write like they do.',
    realLifeGoal: 'Read and understand official German documents, signs, and instructions without confusion.',
    estimatedMinutes: 80,
    difficulty: 'hard',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-11-konjunktiv-ii',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Form and use Vorgangspassiv: werden + Partizip II.',
      'Use Passiv Perfekt: ist/sind + Partizip II + worden.',
      'Combine passive with modal verbs.',
      'Distinguish passive from man-sentences.',
    ],
    grammarTopicIds: [
      'b1-passive-present-praeteritum',
      'b1-passive-perfect',
      'b1-passive-with-modals',
      'b1-man-vs-passive',
    ],
    vocabThemes: ['b1-chapter-12-passive-voice'],
    pronunciationFocus: ['worden vs geworden', 'passive announcement tone', 'müssen + werden rhythm'],
    storyPrompt: {
      title: 'Wie wird ein Antrag bearbeitet?',
      topic: 'official German processes described in passive voice',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-passive',
    },
    listeningPrompt: {
      title: 'Official announcement with passive',
      task: 'Listen for passive constructions in announcements and identify what is being done and to whom.',
    },
    writingPrompt: {
      title: 'Describe a process',
      prompt: 'Write 50–70 words describing how something is processed or organized (e.g. how a visa application works) using passive voice. Include at least one passive with a modal verb.',
      minWords: 50,
    },
    activities: activities('b1-chapter-12-passive-voice', {
      grammar: 'Passive present, Präteritum, Perfekt, and with modals',
      flashcards: 'Bureaucracy, rules, forms, and office vocabulary',
      pronunciation: 'Passive announcement rhythm',
      story: 'Wie wird ein Antrag bearbeitet?',
      quiz: 'Passive voice forms and man vs passive quiz',
      listening: 'Official announcement in passive voice',
      writing: 'Describe a process using passive',
      speaking: 'Explain how something works using man or passive',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-12-passive-voice-grammar',
        'b1-chapter-12-passive-voice-flashcards',
        'b1-chapter-12-passive-voice-quiz',
        'b1-chapter-12-passive-voice-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 13 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-13-formal-emails',
    level: 'B1',
    order: 13,
    title: 'Formal Emails and Written Requests',
    subtitle: 'Write polished, professional German emails for any formal situation.',
    realLifeGoal: 'Write formal emails to German universities, employers, landlords, and government offices without errors.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-12-passive-voice',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use correct formal email structure (Betreff, Anrede, Hauptteil, Grußformel).',
      'Use indirect questions in formal writing.',
      'Use Konjunktiv II for polite requests in writing.',
      'Adapt tone and language to the recipient.',
    ],
    grammarTopicIds: [
      'b1-formal-emails-complaints',
      'b1-indirect-questions-review',
      'b1-konjunktiv-ii-polite',
      'b1-reported-speech-dass',
    ],
    vocabThemes: ['b1-chapter-13-formal-emails'],
    pronunciationFocus: ['reading emails aloud', 'formal phrase rhythm', 'greeting pronunciation'],
    storyPrompt: {
      title: 'Eine formelle E-Mail schreiben',
      topic: 'writing a formal email for an internship application',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-emails',
    },
    listeningPrompt: {
      title: 'Formal spoken requests',
      task: 'Listen to formal spoken communication and notice phrases that also work in written emails.',
    },
    writingPrompt: {
      title: 'Formal request email',
      prompt: 'Write a formal email (60–80 words) to a company requesting an internship interview. Include: formal greeting, reason for writing, an indirect question, a polite request using Konjunktiv II, and a formal sign-off.',
      minWords: 60,
    },
    activities: activities('b1-chapter-13-formal-emails', {
      grammar: 'Formal email structure, indirect questions, Konjunktiv II in writing',
      flashcards: 'Email phrases, requests, and appointments vocabulary',
      pronunciation: 'Reading formal emails aloud',
      story: 'Eine formelle E-Mail schreiben',
      quiz: 'Formal email grammar and phrase quiz',
      listening: 'Formal spoken communication',
      writing: 'Formal internship request email',
      speaking: 'Read your formal email aloud — pronunciation check',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-13-formal-emails-grammar',
        'b1-chapter-13-formal-emails-flashcards',
        'b1-chapter-13-formal-emails-quiz',
        'b1-chapter-13-formal-emails-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 14 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-14-discussion-skills',
    level: 'B1',
    order: 14,
    title: 'Discussion Skills: Agreeing, Disagreeing, Explaining',
    subtitle: 'Take part in structured discussions and support your view clearly.',
    realLifeGoal: 'Contribute to discussions in class, at work, or in daily life — agreeing, disagreeing, and explaining your view.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-13-formal-emails',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use agreeing and disagreeing phrases naturally.',
      'Structure a short spoken argument with connectors.',
      'Compare two options using advantages and disadvantages.',
      'Participate in a mini-debate in German.',
    ],
    grammarTopicIds: [
      'b1-everyday-opinions-agreement',
      'b1-connectors-addition-limitation',
      'b1-paired-connectors',
      'b1-einerseits-text-flow',
    ],
    vocabThemes: ['b1-chapter-14-discussion-skills'],
    pronunciationFocus: ['agreement vs disagreement intonation', 'raised emphasis for contrast', 'debate pacing'],
    storyPrompt: {
      title: 'Sollte man soziale Medien begrenzen?',
      topic: 'a classroom discussion about limiting social media',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-discussion',
    },
    listeningPrompt: {
      title: 'Mini-discussion extract',
      task: 'Listen for how speakers agree, disagree, give examples, and use einerseits/andererseits.',
    },
    writingPrompt: {
      title: 'Discussion essay paragraph',
      prompt: 'Write 60–80 words on whether young people should learn German. Present both sides (einerseits/andererseits) and give your own opinion with a reason.',
      minWords: 60,
    },
    activities: activities('b1-chapter-14-discussion-skills', {
      grammar: 'Agreement/disagreement phrases, paired connectors, einerseits text flow',
      flashcards: 'Discussion, opinion, and advantages/disadvantages vocabulary',
      pronunciation: 'Agreeing and disagreeing with the right intonation',
      story: 'Sollte man soziale Medien begrenzen?',
      quiz: 'Discussion connectors and opinion phrases quiz',
      listening: 'Mini-discussion extract',
      writing: 'Discussion essay paragraph',
      speaking: 'One-minute mini-debate on a topic of your choice',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-14-discussion-skills-grammar',
        'b1-chapter-14-discussion-skills-flashcards',
        'b1-chapter-14-discussion-skills-quiz',
        'b1-chapter-14-discussion-skills-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 15 ─────────────────────────────────────────────────────────────
  {
    id: 'b1-chapter-15-media-technology',
    level: 'B1',
    order: 15,
    title: 'Media, Technology & Society',
    subtitle: 'Talk about apps, AI, social media, and digital life in German.',
    realLifeGoal: 'Discuss technology and society topics in German — useful for work, studies, and everyday life.',
    estimatedMinutes: 75,
    difficulty: 'medium',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-14-discussion-skills',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use verbs with prepositions in technology contexts.',
      'Form dass/ob-clauses for opinions and reported speech.',
      'Use passive to describe technological processes.',
      'Write an opinion paragraph about learning with technology.',
    ],
    grammarTopicIds: [
      'b1-verbs-with-prepositions-depth',
      'b1-da-wo-compounds',
      'b1-passive-with-modals',
      'b1-reported-speech-dass',
    ],
    vocabThemes: ['b1-chapter-15-media-technology'],
    pronunciationFocus: ['tech vocabulary stress', 'dass-clause rhythm', 'passive technology descriptions'],
    storyPrompt: {
      title: 'Deutsch lernen mit Apps',
      topic: 'technology and language learning in the digital age',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-technology',
    },
    listeningPrompt: {
      title: 'Tech and society discussion',
      task: 'Listen for verbs with prepositions, dass-clauses, and passive in a discussion about technology.',
    },
    writingPrompt: {
      title: 'Opinion: Learning with apps',
      prompt: 'Write 60–80 words giving your opinion on learning German with an app. Use at least one passive sentence, one dass-clause, and two different connectors.',
      minWords: 60,
    },
    activities: activities('b1-chapter-15-media-technology', {
      grammar: 'Verbs with prepositions, da-compounds, dass/ob clauses, passive',
      flashcards: 'Technology, media, privacy, and learning apps vocabulary',
      pronunciation: 'Tech vocabulary pronunciation',
      story: 'Deutsch lernen mit Apps',
      quiz: 'Technology grammar and vocabulary quiz',
      listening: 'Tech and society discussion',
      writing: 'Opinion on learning with apps',
      speaking: 'Talk about your favourite app for one minute',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-15-media-technology-grammar',
        'b1-chapter-15-media-technology-flashcards',
        'b1-chapter-15-media-technology-quiz',
        'b1-chapter-15-media-technology-writing',
      ],
      minQuizScore: 70,
      minFlashcardsReviewed: 20,
    },
  },

  // ── Chapter 16 — Final Challenge ───────────────────────────────────────────
  {
    id: 'b1-chapter-16-review-final-challenge',
    level: 'B1',
    order: 16,
    title: 'B1 Review & Final Challenge',
    subtitle: 'Bring it all together and prove your B1 readiness.',
    realLifeGoal: 'Demonstrate B1-level German across grammar, vocabulary, speaking, listening, and writing.',
    estimatedMinutes: 100,
    difficulty: 'hard',
    unlockRequirement: {
      previousChapterId: 'b1-chapter-15-media-technology',
      minCompletionPercent: 70,
      minQuizScore: 70,
    },
    outcomes: [
      'Use past, present, and future tenses correctly in mixed context.',
      'Apply relative clauses, Konjunktiv II, and passive voice in real sentences.',
      'Write a structured paragraph combining multiple B1 grammar points.',
      'Demonstrate B1 level readiness for oral and written communication.',
    ],
    grammarTopicIds: [
      'b1-perfekt-vs-praeteritum',
      'b1-konjunktiv-ii-polite',
      'b1-passive-present-praeteritum',
      'b1-relative-clauses-core',
      'b1-connectors-consequence-contrast',
      'b1-indirect-questions-review',
    ],
    vocabThemes: ['b1-chapter-01-bridge-real-conversations', 'b1-chapter-05-work-professional', 'b1-chapter-06-university-study', 'b1-chapter-07-housing-contracts', 'b1-chapter-12-passive-voice'],
    pronunciationFocus: ['connected speech fluency', 'formal vs informal register', 'B1 sentence complexity'],
    storyPrompt: {
      title: 'Bereit für B2',
      topic: 'reflecting on B1 progress and preparing for B2',
      level: 'B1',
      fallbackStaticReadingId: 'b1-reading-final',
    },
    listeningPrompt: {
      title: 'B1 mixed listening challenge',
      task: 'Listen to a mixed-level conversation and identify grammar structures: past tense, passive, relative clauses, and Konjunktiv II.',
    },
    writingPrompt: {
      title: 'B1 final writing challenge',
      prompt: 'Write 80–100 words about what you have learned at B1 level and what your German goals are for the next year. Use past, present, relative clauses, and at least one Konjunktiv II sentence.',
      minWords: 80,
    },
    activities: activities('b1-chapter-16-review-final-challenge', {
      grammar: 'B1 grammar review: all major topics',
      flashcards: 'Mixed B1 vocabulary review',
      pronunciation: 'B1 fluency and connected speech',
      story: 'Bereit für B2',
      quiz: 'B1 final mixed grammar and vocabulary quiz',
      listening: 'B1 mixed listening challenge',
      writing: 'B1 final writing challenge',
      speaking: 'B1 speaking challenge: 2 minutes on your German journey',
    }),
    completionRules: {
      requiredActivityIds: [
        'b1-chapter-16-review-final-challenge-grammar',
        'b1-chapter-16-review-final-challenge-flashcards',
        'b1-chapter-16-review-final-challenge-quiz',
        'b1-chapter-16-review-final-challenge-writing',
        'b1-chapter-16-review-final-challenge-listening',
      ],
      minQuizScore: 75,
      minFlashcardsReviewed: 60,
    },
  },
];

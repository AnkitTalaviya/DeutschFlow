import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

export const b2GrammarPart2: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-konjunktiv2-advanced',
    category: 'Konjunktiv II',
    title: 'Konjunktiv II — Advanced Uses',
    shortDescription: 'Use Konjunktiv II for hypothetical arguments, distancing, academic hedging, and complex conditionals.',
    whyItMatters: 'At B2, Konjunktiv II is not just for polite requests. It is the mood of hypothetical reasoning, diplomatic speech, and academic writing.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-konjunktiv2-basics', 'b2-subordinate-clause-types'],
    tags: ['Konjunktiv II', 'hypothetical', 'academic', 'formal', 'conditionals'],
    lesson: {
      overview: 'B2 Konjunktiv II extends far beyond "Ich würde gern …". It is used for unreal comparisons, academic hedging, formal requests, distancing from reported speech, and complex conditional chains.',
      coreRule: 'Use Konjunktiv II whenever you want to signal that a situation is hypothetical, unreal, distanced, or softened. Form it from the Präteritum stem + subjunctive endings, or use würde + infinitive for most verbs.',
      detailedExplanation: [
        'Direct Konjunktiv II forms for common verbs (must be memorised): hätte, wäre, könnte, müsste, dürfte, sollte, wollte, wüsste, gäbe, käme, ginge, bliebe, stünde, läge, hieße, ließe.',
        'Würde-Ersatz (würde + infinitive): preferred for regular verbs and many irregular verbs in spoken language when the Konjunktiv II form is identical to Präteritum: "er würde kaufen" (because er kaufte is ambiguous).',
        'Past Konjunktiv II (hätte/wäre + Partizip II): expresses unreal past conditions, regrets, and counterfactuals. "Wenn er rechtzeitig gekommen wäre, hätten wir begonnen."',
        'Unreal comparisons with als ob / als wenn + Konjunktiv II: "Er tut so, als ob er alles wüsste." (verb-final after als ob); "Er tut so, als wüsste er alles." (V2 after als without ob).',
        'Academic hedging: könnte, dürfte, möchte, würde + vielleicht/möglicherweise to soften claims. "Diese Ergebnisse könnten darauf hinweisen, dass …"',
        'Double Konjunktiv II chain: "Wenn ich Zeit gehabt hätte, wäre ich früher gekommen" — both clauses use past Konjunktiv II.',
        'Konjunktiv II in reported speech (formal alternative to Konjunktiv I): when Konjunktiv I and indicative are identical, use Konjunktiv II instead. "Er sagte, er käme morgen" (käme = Konjunktiv II because komme is ambiguous).'
      ],
      structurePatterns: [
        'Wenn + Konjunktiv II, Konjunktiv II (present unreal)',
        'Wenn + hätte/wäre + Partizip II, hätte/wäre + Partizip II (past unreal)',
        'Als ob + Konjunktiv II + verb-final',
        'Als + Konjunktiv II + V2 (no ob)',
        'Verb + möglicherweise + Konjunktiv II (academic hedging)',
        'Er sagte, er + Konjunktiv II (reported speech distancing)'
      ],
      memoryTips: [
        'Als ob → verb final; als alone → V2. Both use Konjunktiv II.',
        'For academic hedging: dürfte is stronger than könnte ("may" vs. "might").',
        'Hätte + Partizip II or wäre + Partizip II = unreal past. Choose hätte/wäre based on the verb\'s normal Perfekt auxiliary.'
      ],
      commonMistakes: [
        { mistake: 'Using als ob with indicative instead of Konjunktiv II.', whyWrong: 'Als ob always requires Konjunktiv II — it signals an unreal or uncertain comparison.', correctForm: 'Er tut so, als ob er alles wüsste.' },
        { mistake: 'Using würde + Partizip II for past Konjunktiv II.', whyWrong: 'Past Konjunktiv II uses hätte or wäre + Partizip II, not würde.', correctForm: 'Wenn er früher gekommen wäre, hätten wir begonnen.' },
        { mistake: 'Forgetting to use Konjunktiv II when Konjunktiv I is ambiguous in reported speech.', whyWrong: 'If Konjunktiv I of a verb looks like the indicative, use Konjunktiv II to signal indirect speech.', correctForm: 'Sie sagten, sie kämen morgen. (nicht: sie kommen)' }
      ],
      examples: [
        { german: 'Wenn ich mehr Zeit hätte, würde ich öfter reisen.', english: 'If I had more time, I would travel more often.', breakdown: 'Present unreal: hätte (Konj. II), würde + infinitive.' },
        { german: 'Wenn wir früher angefangen hätten, wären wir jetzt fertig.', english: 'If we had started earlier, we would be done now.', breakdown: 'Past unreal: hätten + angefangen, wären (+ fertig).' },
        { german: 'Er verhält sich so, als ob er der Chef wäre.', english: 'He behaves as if he were the boss.', breakdown: 'Als ob + Konjunktiv II wäre + verb-final.' },
        { german: 'Er verhält sich, als wäre er der Chef.', english: 'He behaves as if he were the boss.', breakdown: 'Als without ob + V2 Konjunktiv II.' },
        { german: 'Diese Befunde könnten auf einen Zusammenhang hinweisen.', english: 'These findings could indicate a connection.', breakdown: 'Könnten as academic hedging — Konjunktiv II of können.' },
        { german: 'Er erklärte, er hätte die Unterlagen bereits abgeschickt.', english: 'He explained that he had already sent the documents.', breakdown: 'Konjunktiv II hätte in reported speech (distancing from claimed past).' },
        { german: 'Ich wünschte, die Entscheidung wäre früher getroffen worden.', english: 'I wish the decision had been made earlier.', breakdown: 'Wish about unreal past with wäre + participle + worden.' },
        { german: 'Das dürfte in der Praxis schwer umzusetzen sein.', english: 'That is likely to be difficult to implement in practice.', breakdown: 'Dürfte softens a probable assessment.' }
      ],
      comparisons: [
        { concept: 'Als ob + Konj. II (verb-final) vs. Als + Konj. II (V2)', explanation: 'Both mean "as if"; als ob requires verb-final order; als alone allows V2 order in the comparison clause.' },
        { concept: 'Konjunktiv I vs. Konjunktiv II in reported speech', explanation: 'Konjunktiv I is the standard for reported speech; use Konjunktiv II when Konjunktiv I is identical to the indicative.' }
      ],
      quickSummary: [
        'Als ob → Konjunktiv II + verb-final. Als → Konjunktiv II + V2.',
        'Past unreal: hätte/wäre + Partizip II in both clauses.',
        'Academic hedging: könnte, dürfte, möchte soften claims.',
        'Use Konjunktiv II in reported speech when Konjunktiv I is ambiguous.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What tense/mood combination expresses an unreal past condition?', answer: 'Hätte or wäre + Partizip II in both the wenn-clause and the main clause.', explanation: 'This is called Konjunktiv II Vergangenheit — it describes what did not happen.' },
        { question: 'What word order follows "als ob" in a Konjunktiv II comparison?', answer: 'Verb-final (subordinate clause order).', explanation: 'Als ob is a subordinating conjunction; als alone allows V2 order.' }
      ],
      fillInTheBlank: [
        { sentence: 'Wenn er pünktlich ___ (kommen), hätten wir rechtzeitig begonnen.', answer: 'gekommen wäre', explanation: 'Past unreal: wäre + Partizip II in the wenn-clause.' },
        { sentence: 'Sie tut so, als ___ sie die Antwort (wissen).', answer: 'ob sie die Antwort wüsste', explanation: 'Als ob + Konjunktiv II wüsste + verb-final.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly uses Konjunktiv II for academic hedging?',
          options: [
            'Diese Ergebnisse weisen auf einen Fehler hin.',
            'Diese Ergebnisse könnten auf einen Fehler hinweisen.',
            'Diese Ergebnisse hätten auf einen Fehler hingewiesen.'
          ],
          correctIndex: 1,
          explanation: 'Könnten + infinitive = present Konjunktiv II for hedged academic claim.' }
      ],
      sentenceBuild: [
        { prompt: 'Say: If we had known that, we would have decided differently.', correctAnswer: 'Wenn wir das gewusst hätten, hätten wir anders entschieden.', explanation: 'Past unreal: hätten + gewusst in wenn-clause; hätten + entschieden in main clause.' }
      ]
    },
    reviewCards: [
      { front: 'Als ob vs. als (Konjunktiv II)', back: 'Als ob → verb-final. Als alone → V2. Both require Konjunktiv II.' },
      { front: 'Past Konjunktiv II structure', back: 'Hätte/wäre + Partizip II. Use in both the condition clause and the result clause.' }
    ],
    relatedTopics: ['b2-reported-speech', 'b2-passive-advanced', 'b2-subordinate-clause-types']
  }),

  createB2Topic({
    id: 'b2-passive-advanced',
    category: 'Passive Voice',
    title: 'Advanced Passive — Zustandspassiv, Alternatives, and Stacking',
    shortDescription: 'Master Zustandspassiv, passive alternatives (man, sein + zu, lassen, bekommen), and passive in complex tense combinations.',
    whyItMatters: 'B2 texts — reports, academic papers, news — use passive constantly. Understanding all its forms and functional alternatives is essential for both reading and writing.',
    difficulty: 'hard',
    estimatedMinutes: 32,
    prerequisites: ['b1-passive-voice', 'b2-konjunktiv2-advanced'],
    tags: ['passive', 'Zustandspassiv', 'Vorgangspassiv', 'advanced', 'formal'],
    lesson: {
      overview: 'Beyond basic werden-passive (Vorgangspassiv), B2 introduces Zustandspassiv (sein + Partizip II), passive in complex tenses including Konjunktiv II, and functional alternatives.',
      coreRule: 'Vorgangspassiv (werden + Partizip II) = the process. Zustandspassiv (sein + Partizip II) = the resulting state.',
      detailedExplanation: [
        'Vorgangspassiv tenses: Präsens (wird geprüft), Präteritum (wurde geprüft), Perfekt (ist geprüft worden), Plusquamperfekt (war geprüft worden), Futur I (wird geprüft werden), Konjunktiv II Präsens (würde geprüft werden), Konjunktiv II Vergangenheit (wäre geprüft worden).',
        'Zustandspassiv (Sein-Passiv): describes the result of a completed process. "Die Tür ist geöffnet" (the door is [in the state of being] open). Do not use worden here.',
        'The Zustandspassiv Perfekt would be "Die Tür ist geöffnet gewesen" (rarely used; usually replaced by Präteritum: "Die Tür war geöffnet.").',
        'Passive with modals: modal + Partizip II + werden (or werden replaced by infinitive in subordinate clauses). "Der Antrag muss eingereicht werden."',
        'Passive in double infinitive constructions: "Das hätte vermieden werden können" (hätte + infinitive vermieden werden + modal können in infinitive).',
        'Functional alternatives: (1) man-construction (informal/neutral), (2) sein + zu + infinitive (modal passive: necessity/possibility), (3) sich lassen + infinitive (possibility), (4) bekommen/kriegen + Partizip II (beneficiary passive).',
        'Bekommen-Passiv (Rezipientenpassiv): the person who receives/benefits is the grammatical subject. "Ich bekomme die Unterlagen zugeschickt." (I have the documents sent to me.)'
      ],
      structurePatterns: [
        'Vorgangspassiv: werden (conj.) + Partizip II',
        'Zustandspassiv: sein (conj.) + Partizip II (no worden)',
        'Modal passive: modal + Partizip II + werden',
        'Sein + zu + infinitive (necessity/possibility)',
        'Sich lassen + infinitive (possibility)',
        'Bekommen + Partizip II (recipient passive)'
      ],
      memoryTips: [
        'Vorgangspassiv = action happening. Zustandspassiv = result already there.',
        'Worden (no ge-) is the Partizip II of werden used in passive Perfekt. Not geworden.',
        'Sich lassen + infinitive = can be done / allows to be done: "Das lässt sich lösen" = That can be solved.'
      ],
      commonMistakes: [
        { mistake: 'Adding worden to Zustandspassiv.', whyWrong: 'Zustandspassiv uses only sein + Partizip II without worden.', correctForm: 'Die Tür ist geschlossen. (not: ist geschlossen worden — that is Vorgangspassiv Perfekt)' },
        { mistake: 'Forgetting the double infinitive in complex passive-modal combinations.', whyWrong: 'Both the lexical verb and the passive auxiliary werden appear as infinitives.', correctForm: 'Das hätte vermieden werden können.' },
        { mistake: 'Using bekommen-Passiv with actions not involving a recipient.', whyWrong: 'Bekommen-Passiv requires a verb where someone receives something.', correctForm: 'Ich bekomme den Preis verliehen. (not with intransitive events)' }
      ],
      examples: [
        { german: 'Die Unterlagen werden morgen bearbeitet.', english: 'The documents will be processed tomorrow.', breakdown: 'Vorgangspassiv Präsens: werden + Partizip II.' },
        { german: 'Die Unterlagen sind bereits bearbeitet.', english: 'The documents are already processed (state).', breakdown: 'Zustandspassiv: sein + Partizip II — the processing is done.' },
        { german: 'Der Antrag war geprüft worden, bevor die Entscheidung fiel.', english: 'The application had been reviewed before the decision was made.', breakdown: 'Vorgangspassiv Plusquamperfekt: war + Partizip II + worden.' },
        { german: 'Das Problem lässt sich nicht so einfach lösen.', english: 'The problem cannot be solved so easily.', breakdown: 'Sich lassen + infinitive — possibility passive.' },
        { german: 'Sie bekam die Auszeichnung persönlich verliehen.', english: 'She had the award personally presented to her.', breakdown: 'Bekommen-Passiv: recipient (sie) as subject.' },
        { german: 'Das hätte früher entschieden werden müssen.', english: 'That should have been decided earlier.', breakdown: 'Konjunktiv II Vergangenheit + passive + modal: hätte + Partizip II + werden + müssen.' },
        { german: 'Die Tür ist seit gestern geschlossen.', english: 'The door has been closed since yesterday.', breakdown: 'Zustandspassiv describes the resulting state.' },
        { german: 'Der Schaden wurde durch den Sturm verursacht.', english: 'The damage was caused by the storm.', breakdown: 'Durch marks cause or means, not a personal agent.' }
      ],
      comparisons: [
        { concept: 'Vorgangspassiv vs. Zustandspassiv', explanation: 'Wird gereinigt = cleaning is in progress. Ist gereinigt = the result — it is clean now.' },
        { concept: 'Sein + zu vs. sich lassen', explanation: 'Both express possibility/necessity. Sein + zu is more formal and often obligatory; sich lassen is somewhat colloquial.' }
      ],
      quickSummary: [
        'Zustandspassiv = sein + Partizip II (no worden) = the result/state.',
        'Vorgangspassiv Perfekt = ist + Partizip II + worden (not geworden).',
        'Sich lassen + infinitive = can be done.',
        'Bekommen + Partizip II = recipient is subject (dative → nominative).'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the difference between "ist geöffnet" and "ist geöffnet worden"?', answer: '"Ist geöffnet" is Zustandspassiv (the state of being open). "Ist geöffnet worden" is Vorgangspassiv Perfekt (the process of opening occurred).', explanation: 'Zustandspassiv uses only sein + Partizip II; Vorgangspassiv Perfekt adds worden.' },
        { question: 'How do you express "this can be solved" using sich lassen?', answer: 'Das lässt sich lösen.', explanation: 'Sich lassen + infinitive = possibility, can be done.' }
      ],
      fillInTheBlank: [
        { sentence: 'Das Gebäude ist seit letztem Jahr renoviert ___. (Zustandspassiv)', answer: '(nothing — just: Das Gebäude ist seit letztem Jahr renoviert.)', explanation: 'Zustandspassiv needs no worden; it describes the state.' },
        { sentence: 'Die Kosten ___ durch Einsparungen reduziert werden. (können)', answer: 'können', explanation: 'Modal können + Partizip II + werden = modal passive.' }
      ],
      multipleChoice: [
        {
          question: 'Which sentence correctly uses Zustandspassiv?',
          options: [
            'Das Fenster wird geöffnet.',
            'Das Fenster ist geöffnet.',
            'Das Fenster ist geöffnet worden.'
          ],
          correctIndex: 1,
          explanation: '"Ist geöffnet" = Zustandspassiv (the state). "Wird geöffnet" = Vorgangspassiv Präsens (the process). "Ist geöffnet worden" = Vorgangspassiv Perfekt.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Say: That should have been clarified earlier. (Konjunktiv II past + passive + modal)', correctAnswer: 'Das hätte früher geklärt werden müssen.', explanation: 'Hätte (Konj. II past) + Partizip II + werden + müssen — double infinitive at the end.' }
      ]
    },
    reviewCards: [
      { front: 'Zustandspassiv', back: 'Sein + Partizip II. No "worden". Describes the result state.' },
      { front: 'Sich lassen + infinitive', back: 'Possibility passive: "Das lässt sich machen" = That can be done.' },
      { front: 'Bekommen-Passiv', back: 'Recipient becomes subject. "Ich bekomme den Brief zugeschickt."' }
    ],
    relatedTopics: ['b2-konjunktiv2-advanced', 'b2-participial-attributes', 'b2-formal-german']
  }),

  createB2Topic({
    id: 'b2-reported-speech',
    category: 'Reported Speech',
    title: 'Reported Speech — Konjunktiv I and II',
    shortDescription: 'Use Konjunktiv I for formal reported speech, and Konjunktiv II as a fallback when forms are ambiguous.',
    whyItMatters: 'Reported speech with Konjunktiv I appears in newspapers, academic writing, and official communication. Recognising and producing it correctly signals advanced proficiency.',
    difficulty: 'hard',
    estimatedMinutes: 28,
    prerequisites: ['b1-reported-speech', 'b2-konjunktiv2-advanced'],
    tags: ['reported speech', 'Konjunktiv I', 'indirect speech', 'news', 'academic'],
    lesson: {
      overview: 'Konjunktiv I is the mood of reported speech in written German — primarily newspapers, reports, and literature. It distances the writer from the claim, signalling "this is what was said, not necessarily what is true."',
      coreRule: 'Form Konjunktiv I from the infinitive stem + subjunctive I endings. If the Konjunktiv I form is identical to the indicative, use Konjunktiv II instead.',
      detailedExplanation: [
        'Konjunktiv I endings: -e, -est, -e, -en, -et, -en (same endings for all verbs, added to the infinitive stem without vowel change).',
        'Key Konjunktiv I forms: sein (sei, seiest, sei, seien, seiet, seien — the most irregular); haben (habe, habest, habe, haben, habet, haben); kommen (komme, kommest, komme, kommen, kommet, kommen).',
        'When to use Konjunktiv II as fallback: the 1st person singular (ich komme = indicative = Konjunktiv I, so use: ich käme). The 3rd person plural is also often identical: sie kommen (indicative) = sie kommen (Konjunktiv I), so use sie kämen.',
        'Past reported speech: Konjunktiv I of haben or sein + Partizip II. "Er sagte, er habe den Brief erhalten."',
        'Future reported speech: Konjunktiv I of werden + infinitive. "Sie sagte, sie werde morgen kommen."',
        'Backshift of tenses: in German, the tense of reported speech is determined by the original statement, not the reporting verb. Present → Konjunktiv I Präsens; Past (Perfekt/Präteritum) → Konjunktiv I Perfekt.',
        'Dass-clauses in reported speech: either "Er sagte, er komme morgen" (without dass) or "Er sagte, dass er morgen komme" (with dass, verb still final). Both are correct; omitting dass is more formal.',
      ],
      structurePatterns: [
        'Subject + reporting verb + , + Konjunktiv I Präsens (present reported speech)',
        'Subject + reporting verb + , + Konjunktiv I Perfekt (past reported speech)',
        'Subject + reporting verb + , dass + Konjunktiv I + verb-final',
        'Fallback: replace Konjunktiv I with Konjunktiv II when forms are identical to indicative'
      ],
      memoryTips: [
        '"Sei" is the most important Konjunktiv I form to learn — it is unambiguously subjunctive.',
        'Newspaper shortcut: if the 3rd person singular ends in -e (not the usual -t), it is Konjunktiv I.',
        'Always check: is this form identical to the indicative? If yes → use Konjunktiv II.'
      ],
      commonMistakes: [
        { mistake: 'Using indicative instead of Konjunktiv I in formal reported speech.', whyWrong: 'Indicative implies you endorse the statement; Konjunktiv I distances you from it.', correctForm: 'Der Sprecher erklärte, die Lage sei stabil. (not: ist)' },
        { mistake: 'Using Konjunktiv I where it is identical to the indicative.', whyWrong: 'If reader cannot distinguish Konjunktiv I from indicative, use Konjunktiv II instead.', correctForm: 'Sie sagten, sie kämen morgen. (not: kommen — identical to indicative)' },
        { mistake: 'Backshifting the tense unnecessarily (as in English).', whyWrong: 'German does not shift tenses in reported speech; use the logical Konjunktiv I tense based on the original.', correctForm: 'Er sagte, er habe das Dokument erhalten. (Konjunktiv I Perfekt, not Plusquamperfekt)' }
      ],
      examples: [
        { german: 'Die Ministerin erklärte, die Lage sei unter Kontrolle.', english: 'The minister stated that the situation was under control.', breakdown: 'Sei = Konjunktiv I of sein (3rd person singular — unambiguous).' },
        { german: 'Der Zeuge sagte aus, er habe den Täter nicht erkannt.', english: 'The witness stated that he had not recognised the perpetrator.', breakdown: 'Habe = Konjunktiv I of haben; + Partizip II = Konjunktiv I Perfekt (past reported speech).' },
        { german: 'Er behauptete, er werde die Unterlagen morgen einreichen.', english: 'He claimed he would submit the documents tomorrow.', breakdown: 'Werde = Konjunktiv I of werden; + infinitive = future reported speech.' },
        { german: 'Die Forscher gaben an, die Ergebnisse seien noch nicht abschließend.', english: 'The researchers indicated that the results were not yet conclusive.', breakdown: 'Seien = Konjunktiv I plural of sein.' },
        { german: 'Sie teilte mit, dass sie an der Konferenz teilnehmen werde.', english: 'She communicated that she would attend the conference.', breakdown: 'Dass-clause with Konjunktiv I werde + infinitive (verb-final).' },
        { german: 'Der Sprecher forderte, alle Beteiligten sollten Ruhe bewahren.', english: 'The spokesperson demanded that all participants should remain calm.', breakdown: 'Reported command/request often uses sollen.' },
        { german: 'Die Zeitung berichtete, der Vertrag sei bereits unterschrieben worden.', english: 'The newspaper reported that the contract had already been signed.', breakdown: 'Konjunktiv I passive perfect in formal reporting.' },
        { german: 'Sie fragte, ob die Frist verlängert werde.', english: 'She asked whether the deadline would be extended.', breakdown: 'Reported indirect question with ob and Konjunktiv I.' }
      ],
      comparisons: [
        { concept: 'Konjunktiv I vs. Konjunktiv II in reported speech', explanation: 'Konjunktiv I is standard for reported speech; Konjunktiv II is used as fallback when Konjunktiv I would be identical to indicative.' },
        { concept: 'With dass vs. without dass', explanation: 'Both are grammatically correct. Without dass is more formal and typical of news/academic German.' }
      ],
      quickSummary: [
        'Konjunktiv I is formed from infinitive stem + -e/-est/-e/-en/-et/-en.',
        'Use Konjunktiv II as fallback when Konjunktiv I = indicative.',
        'Past reported speech: Konjunktiv I of haben/sein + Partizip II.',
        'No tense backshift needed in German — use logical tense based on original statement.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the Konjunktiv I form of sein for 3rd person singular?', answer: 'Sei', explanation: '"Sei" is the most distinctive Konjunktiv I form and cannot be confused with indicative "ist".' },
        { question: 'When do you use Konjunktiv II instead of Konjunktiv I in reported speech?', answer: 'When the Konjunktiv I form is identical to the indicative.', explanation: 'For example, "wir kommen" (indicative) = "wir kommen" (Konjunktiv I) → use "wir kämen" (Konjunktiv II).' }
      ],
      fillInTheBlank: [
        { sentence: 'Der Arzt sagte, der Patient ___ sich erholt. (haben + erholen, Konjunktiv I Perfekt)', answer: 'habe sich erholt', explanation: 'Habe = Konjunktiv I of haben; sich erholt = Partizip II of sich erholen.' },
        { sentence: 'Das Unternehmen teilte mit, es ___ neue Stellen schaffen. (werden + schaffen)', answer: 'werde neue Stellen schaffen', explanation: 'Werde = Konjunktiv I of werden; future reported speech.' }
      ],
      multipleChoice: [
        {
          question: 'Which is the correct Konjunktiv I reported speech form for "sie kommen morgen"?',
          options: ['sie kommen morgen (Konjunktiv I)', 'sie kämen morgen (Konjunktiv II fallback)', 'sie sind morgen gekommen'],
          correctIndex: 1,
          explanation: '"Sie kommen" (Konjunktiv I) is identical to the indicative, so Konjunktiv II "sie kämen" is used as fallback.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Report in formal written style: The spokesperson said, "The negotiations are still ongoing."', correctAnswer: 'Der Sprecher sagte, die Verhandlungen seien noch im Gange.', explanation: 'Seien = Konjunktiv I plural of sein — unambiguous and formal.' }
      ]
    },
    reviewCards: [
      { front: 'Konjunktiv I — when to use it', back: 'Formal reported/indirect speech in written German. Distances writer from claim.' },
      { front: 'Konjunktiv I fallback rule', back: 'If Konjunktiv I = indicative → use Konjunktiv II instead.' }
    ],
    relatedTopics: ['b2-konjunktiv2-advanced', 'b2-formal-german', 'b2-connector-advanced']
  }),

  createB2Topic({
    id: 'b2-nominalization',
    category: 'Nominalization',
    title: 'Nominalization and Noun-Heavy Style',
    shortDescription: 'Convert verbs and adjectives into nouns to achieve the dense, formal register typical of B2+ German texts.',
    whyItMatters: 'Academic writing, bureaucratic German, and formal reports rely heavily on nominalizations. Mastering them is essential for reading and writing at this level.',
    difficulty: 'hard',
    estimatedMinutes: 26,
    prerequisites: ['b1-nominalized-adjectives', 'b2-passive-advanced'],
    tags: ['nominalization', 'formal writing', 'nouns', 'academic', 'Nominalstil'],
    lesson: {
      overview: 'Nominalization (Nominalisierung) converts verbs and adjectives into nouns. This "noun style" (Nominalstil) is a defining feature of formal German and allows highly compressed, information-dense sentences.',
      coreRule: 'Verbs nominalized with -ung, -heit/-keit, -schaft, -ion, -ität, or by using the infinitive as a neuter noun (das + Infinitiv). Adjectives nominalized with the adjective plus appropriate endings and capitalised.',
      detailedExplanation: [
        'Verb → noun via suffixes: -ung (die Entscheidung from entscheiden), -nis (das Ergebnis), -ung/-tion (die Organisation).',
        'Infinitive as noun: any infinitive can become a neuter noun: das Laufen, das Schreiben, das Entscheiden. These are very common in formal German.',
        'Adjective → noun: adjectives take noun endings and are capitalised: der/die/das Neue, das Gute, das Wichtigste, ein Bekannter, viel Interessantes.',
        'Verbal nouns from compound verbs: Vorbereitung (from vorbereiten), Durchführung (from durchführen), Überprüfung (from überprüfen).',
        'Expansion of nominal groups: a nominal phrase can replace an entire clause. "Trotz der Schwierigkeiten" replaces "obwohl es Schwierigkeiten gab".',
        'Genitive chains in Nominalstil: "die Durchführung der geplanten Überprüfung der vorliegenden Unterlagen" — several nominalizations linked by genitive.',
        'When to use Nominalstil: formal writing, reports, official letters. When not to use it: spoken language, plain communication, B1-level texts.'
      ],
      structurePatterns: [
        'Verb + -ung → die [Verb]ung (die Lösung, die Entscheidung)',
        'Das + Infinitive → das Lernen, das Reisen',
      'Adjective + noun ending (capitalised) → der Alte, die Neue, das Gute',
        'Preposition + nominalization replacing a subordinate clause',
        'Genitive chain: die [Nominalization] + des/der + [Nominalization]'
      ],
      memoryTips: [
        'Any German infinitive can be used as a neuter noun — just capitalise it.',
        'Nominalstil compresses: "weil die Lage sich ändert" → "wegen der veränderten Lage".',
        'Adjective nouns: after etwas, nichts, viel, wenig → use neuter: etwas Interessantes.'
      ],
      commonMistakes: [
        { mistake: 'Using nominalization in informal/spoken language.', whyWrong: 'Nominalstil sounds stiff and unnatural in conversation.', correctForm: 'Spoken: Ich muss die Lage überprüfen. Written: Die Überprüfung der Lage ist notwendig.' },
        { mistake: 'Forgetting the article and gender of nominalized verbs.', whyWrong: 'Each -ung noun is feminine; each das + Infinitive is neuter.', correctForm: 'die Entscheidung (fem.), das Entscheiden (neuter)' },
        { mistake: 'Misusing adjective nouns without correct endings.', whyWrong: 'Adjective nouns still follow adjective declension patterns.', correctForm: 'Ich habe einem Bekannten geholfen. (not: einem Bekannte)' }
      ],
      examples: [
        { german: 'Die Entscheidung über das weitere Vorgehen liegt beim Vorstand.', english: 'The decision on further procedure rests with the board.', breakdown: 'Entscheidung (from entscheiden) + genitive das weitere Vorgehen.' },
        { german: 'Trotz der anhaltenden Schwierigkeiten konnte das Projekt fortgeführt werden.', english: 'Despite the ongoing difficulties, the project could be continued.', breakdown: 'Trotz + genitive nominalization replaces "obwohl es anhaltende Schwierigkeiten gab".' },
        { german: 'Das Erkennen von Fehlerquellen ist ein wichtiger Schritt.', english: 'Recognising sources of error is an important step.', breakdown: 'Das + Infinitiv Erkennen as subject noun.' },
        { german: 'Die Durchführung der Maßnahmen erfordert sorgfältige Planung.', english: 'The implementation of the measures requires careful planning.', breakdown: 'Durchführung + genitive die Maßnahmen; also Planung (nominalised).' },
        { german: 'Sie hat etwas Bedeutsames geleistet.', english: 'She has achieved something significant.', breakdown: 'Etwas + adjective noun Bedeutsames (neuter because etwas).' },
        { german: 'Wegen seiner Krankheit konnte er nicht an der Prüfung teilnehmen.', english: 'Because of his illness, he could not take part in the exam.', breakdown: 'Clause idea compressed into wegen + genitive noun phrase.' },
        { german: 'Die Verbesserung der Kommunikation ist ein zentrales Ziel.', english: 'The improvement of communication is a central goal.', breakdown: 'Verb verbessern becomes noun Verbesserung.' },
        { german: 'Beim Ausfüllen des Formulars sind mehrere Fehler passiert.', english: 'Several errors happened while filling out the form.', breakdown: 'Nominalized infinitive after beim.' }
      ],
      comparisons: [
        { concept: 'Verbal style vs. Nominalstil', explanation: 'Verbal: "Nachdem man die Unterlagen geprüft hat, kann man entscheiden." Nominal: "Nach der Prüfung der Unterlagen ist eine Entscheidung möglich."' }
      ],
      quickSummary: [
        '-Ung nouns are always feminine; das + Infinitive are always neuter.',
        'Nominal style replaces subordinate clauses with prepositional phrases + nouns.',
        'Adjective nouns take adjective endings and are capitalised.',
        'Nominalstil is for formal writing, not casual speech.'
      ]
    },
    practice: {
      quickChecks: [
        { question: 'What is the gender of any German -ung noun?', answer: 'Feminine (die)', explanation: 'All -ung nouns are feminine: die Entscheidung, die Lösung, die Vorbereitung.' },
        { question: 'How do you nominalize the verb "durchführen"?', answer: 'Die Durchführung', explanation: 'Compound verb: remove the prefix, add -ung to the stem, reattach prefix as part of the new word.' }
      ],
      fillInTheBlank: [
        { sentence: 'Die ___ der Projekte liegt in der Verantwortung des Teams. (durchführen)', answer: 'Durchführung', explanation: 'Durchführen → die Durchführung (feminine, -ung suffix).' },
        { sentence: 'Sie hat ___ Interessantes berichtet.', answer: 'etwas', explanation: 'Etwas + adjective noun (neuter): etwas Interessantes.' }
      ],
      multipleChoice: [
        {
          question: 'Which is the nominal equivalent of "obwohl es Probleme gab"?',
          options: ['trotzdem der Probleme', 'trotz der Probleme', 'ohne dass Probleme da waren'],
          correctIndex: 1,
          explanation: 'Trotz + genitive replaces the obwohl-clause in nominal style.'
        }
      ],
      sentenceBuild: [
        { prompt: 'Convert to Nominalstil: "Nachdem die Unterlagen geprüft worden sind, kann man entscheiden."', correctAnswer: 'Nach der Prüfung der Unterlagen ist eine Entscheidung möglich.', explanation: 'Nachdem-clause → nach + Prüfung (genitive). The main clause becomes nominal too.' }
      ]
    },
    reviewCards: [
      { front: '-Ung nouns', back: 'Always feminine. Formed from verb stems: entscheiden → die Entscheidung.' },
      { front: 'Das + Infinitiv', back: 'Any infinitive as neuter noun. Das Lernen, das Schreiben.' }
    ],
    relatedTopics: ['b2-formal-german', 'b2-participial-attributes', 'b2-word-order-advanced']
  }),
];

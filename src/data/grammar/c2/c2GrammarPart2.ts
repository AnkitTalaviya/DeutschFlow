import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart2: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-register-control',
    category: 'Register & Style',
    title: 'Advanced Register Control',
    shortDescription: 'Switch between spoken, neutral, formal, academic, journalistic, and bureaucratic German.',
    whyItMatters: 'C2 users sound natural because they do not use one advanced style everywhere; they match grammar and vocabulary to the situation.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-register-style-control', 'c2-c1-c2-bridge'],
    tags: ['register', 'style', 'speaking', 'formal email', 'professional'],
    overview: 'Register control is the ability to express the same idea differently depending on audience, power distance, medium, and purpose.',
    coreRule: 'Choose the register before choosing the grammar: spoken German favors clarity and particles, formal German favors precision, and academic German favors cautious abstraction.',
    detailedExplanation: [
      'Spoken German can be grammatically complex, but it often uses shorter units, particles, and direct sequencing.',
      'Formal emails require politeness, clarity, and controlled distance. Excessive bureaucracy sounds unnatural if the situation is simple.',
      'Academic German values precision, caution, source attribution, and explicit logical relationships.',
      'Journalistic German compresses information and often uses reported speech to maintain distance.',
      'A C2 speaker can intentionally simplify without sounding less advanced.'
    ],
    structurePatterns: [
      'Spoken: Das klappt so wahrscheinlich nicht.',
      'Neutral: Diese Lösung funktioniert vermutlich nicht.',
      'Formal: Diese Lösung erscheint unter den gegebenen Umständen wenig tragfähig.',
      'Academic: Es ist fraglich, ob diese Lösung unter den gegebenen Bedingungen tragfähig ist.',
      'Bureaucratic: Von einer Umsetzung ist derzeit abzusehen.'
    ],
    memoryTips: [
      'Advanced does not always mean formal.',
      'Match grammar to the reader, not to your ego.',
      'If a sentence sounds like a form letter in a WhatsApp message, the register is wrong.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich nehme Bezug auf deine Nachricht von gestern. (to a close friend)',
        whyWrong: 'The phrase is too formal for casual communication.',
        correctForm: 'Ich habe deine Nachricht von gestern gesehen.'
      },
      {
        mistake: 'Hallo Leute, hiermit beantrage ich eine Fristverlängerung. (official letter)',
        whyWrong: 'The greeting is too informal for an official request.',
        correctForm: 'Sehr geehrte Damen und Herren, hiermit beantrage ich eine Verlängerung der Frist.'
      },
      {
        mistake: 'Using bureaucratic passive in every professional email.',
        whyWrong: 'Professional does not always mean impersonal.',
        correctForm: 'Use clear active sentences when responsibility and action matter.'
      }
    ],
    examples: [
      { german: 'Könnten Sie mir bitte mitteilen, bis wann mit einer Rückmeldung zu rechnen ist?', english: 'Could you please let me know by when a response can be expected?' },
      { german: 'Ich wollte kurz nachfragen, ob es schon Neuigkeiten gibt.', english: 'I just wanted to ask briefly whether there is any news yet.' },
      { german: 'Aus meiner Sicht wäre eine transparentere Kommunikation hilfreich.', english: 'From my point of view, more transparent communication would be helpful.' },
      { german: 'Die Studie kommt zu dem Schluss, dass der Effekt geringer ausfällt als erwartet.', english: 'The study concludes that the effect is smaller than expected.' },
      { german: 'Die Regierung verweist darauf, dass weitere Prüfungen erforderlich seien.', english: 'The government points out that further examinations are said to be necessary.' },
      { german: 'Eine Bearbeitung kann erst nach Eingang sämtlicher Nachweise erfolgen.', english: 'Processing can only take place after all evidence has been received.' },
      { german: 'Das klingt im Gespräch natürlich, wäre in einer Beschwerde aber zu salopp.', english: 'That sounds natural in conversation, but would be too casual in a complaint.' },
      { german: 'Die Formulierung ist höflich, ohne den eigenen Standpunkt abzuschwächen.', english: 'The wording is polite without weakening one’s own position.' },
      { german: 'In einer Präsentation wirkt ein klarer aktiver Satz oft stärker als ein langer Nominalstil.', english: 'In a presentation, a clear active sentence often has more impact than a long nominal style.' },
      { german: 'Je offizieller der Kontext, desto wichtiger werden Präzision, Distanz und Nachvollziehbarkeit.', english: 'The more official the context, the more important precision, distance, and traceability become.' }
    ],
    quickSummary: [
      'Register controls naturalness.',
      'Formal, academic, bureaucratic, and spoken German follow different expectations.',
      'Simple can be C2 when it fits the context.',
      'Over-formality is a common advanced learner problem.'
    ],
    relatedTopics: ['c2-academic-german', 'c2-bureaucratic-german', 'c2-particles-tone']
  }),
  createC2Topic({
    id: 'c2-academic-german',
    category: 'Academic German',
    title: 'Academic German: Hedging, Evidence, and Objectivity',
    shortDescription: 'Write cautious, precise academic claims without becoming vague or lifeless.',
    whyItMatters: 'University essays, research summaries, and C2 exams reward balanced claims, clear evidence, and controlled stance.',
    difficulty: 'hard',
    estimatedMinutes: 46,
    prerequisites: ['c1-formal-written-german', 'c1-nominal-style'],
    tags: ['academic', 'hedging', 'argumentation', 'exam writing', 'research'],
    overview: 'Academic German uses cautious claims, explicit logic, source attribution, nominalization, and passive alternatives to discuss evidence objectively.',
    coreRule: 'State claims as strongly as the evidence allows: zeigen is stronger than hindeuten auf, and beweisen is stronger than nahelegen.',
    detailedExplanation: [
      'Hedging is not weakness. It marks the degree of certainty and protects your argument from overclaiming.',
      'Academic style often uses abstract nouns, but too much nominal style hides agency and slows reading.',
      'Source attribution matters: die Studie zeigt, die Autorin argumentiert, der Bericht legt nahe.',
      'Objectivity does not mean avoiding evaluation; it means making evaluation traceable.',
      'A strong academic paragraph balances claim, evidence, interpretation, and limitation.'
    ],
    structurePatterns: [
      'Die Daten legen nahe, dass ...',
      'Es spricht einiges dafür, dass ...',
      'Dies lässt sich unter anderem daran erkennen, dass ...',
      'Gleichwohl bleibt zu berücksichtigen, dass ...',
      'Daraus lässt sich nicht ohne Weiteres schließen, dass ...'
    ],
    memoryTips: [
      'Use the right strength: zeigen > nahelegen > hindeuten auf.',
      'Every big claim needs evidence or limitation.',
      'Avoid emotional adjectives unless you define the evaluation.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Studie beweist, dass Homeoffice immer besser ist.',
        whyWrong: 'Beweist and immer overstate the evidence.',
        correctForm: 'Die Studie legt nahe, dass Homeoffice unter bestimmten Bedingungen Vorteile bietet.'
      },
      {
        mistake: 'Ich finde diese Politik schlecht.',
        whyWrong: 'Academic writing needs reasons and criteria, not bare personal reaction.',
        correctForm: 'Die Maßnahme ist problematisch, weil sie soziale Ungleichheiten verstärken könnte.'
      },
      {
        mistake: 'Unclear source attribution.',
        whyWrong: 'The reader cannot tell whose claim is being presented.',
        correctForm: 'Name the source or mark the claim with Konjunktiv/reporting verbs.'
      }
    ],
    examples: [
      { german: 'Die Ergebnisse deuten darauf hin, dass der Einfluss sozialer Faktoren bislang unterschätzt wurde.', english: 'The results indicate that the influence of social factors has so far been underestimated.' },
      { german: 'Es ist davon auszugehen, dass die Reform kurzfristig zusätzliche Kosten verursacht.', english: 'It can be assumed that the reform will cause additional costs in the short term.' },
      { german: 'Diese Interpretation erscheint plausibel, bedarf jedoch weiterer empirischer Überprüfung.', english: 'This interpretation appears plausible, but requires further empirical verification.' },
      { german: 'Die Autorin argumentiert, dass technische Innovation allein keine sozialen Probleme löst.', english: 'The author argues that technological innovation alone does not solve social problems.' },
      { german: 'Aus den vorliegenden Daten lässt sich kein kausaler Zusammenhang ableiten.', english: 'No causal relationship can be derived from the available data.' },
      { german: 'Gleichwohl darf der regionale Kontext nicht außer Acht gelassen werden.', english: 'Nevertheless, the regional context must not be ignored.' },
      { german: 'Die Untersuchung beschränkt sich auf städtische Räume und ist daher nur bedingt übertragbar.', english: 'The study is limited to urban areas and is therefore only transferable to a limited extent.' },
      { german: 'Diese Beobachtung spricht dafür, die bisherigen Annahmen zu differenzieren.', english: 'This observation supports differentiating the previous assumptions.' },
      { german: 'Zwar überzeugt die Argumentation in weiten Teilen, doch bleibt die Methodik erklärungsbedürftig.', english: 'Although the argument is largely convincing, the methodology still requires explanation.' },
      { german: 'Zusammenfassend lässt sich festhalten, dass die Evidenzlage uneinheitlich ist.', english: 'In summary, it can be stated that the evidence is mixed.' }
    ],
    quickSummary: [
      'Academic German needs claim strength control.',
      'Hedging marks evidence quality.',
      'Source attribution prevents confusion.',
      'Objectivity means traceable evaluation.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-konjunktiv-nuance', 'c2-nominalization-verbal-style']
  }),
  createC2Topic({
    id: 'c2-journalistic-german',
    category: 'Journalistic German',
    title: 'Journalistic German: Compression and Distance',
    shortDescription: 'Understand and produce concise news-style German with reported speech and dense information.',
    whyItMatters: 'Advanced learners meet journalistic structures in news, opinion pieces, interviews, and C2 listening/reading exams.',
    difficulty: 'medium',
    estimatedMinutes: 39,
    prerequisites: ['c1-konjunktiv-i-advanced', 'c1-advanced-connectors-cohesion'],
    tags: ['journalistic', 'reported speech', 'Konjunktiv I', 'media', 'style'],
    overview: 'Journalistic German compresses who, what, why, and with what consequence. It often uses Konjunktiv I, nominal phrases, and balanced connector choices.',
    coreRule: 'Keep the report concise, mark reported claims clearly, and separate facts from evaluation.',
    detailedExplanation: [
      'Headlines often omit articles and auxiliaries to save space, but body text restores grammatical clarity.',
      'Konjunktiv I marks that a claim is reported, not necessarily accepted by the journalist.',
      'Journalistic texts often combine active verbs for events and passive/nominal structures for processes.',
      'Neutrality depends on verb choice: behaupten sounds more skeptical than mitteilen or erklären.',
      'Good news style is dense but still readable; it avoids academic heaviness unless the topic requires it.'
    ],
    structurePatterns: [
      'Die Ministerin erklärte, die Reform sei notwendig.',
      'Nach Angaben der Polizei wurden mehrere Personen verletzt.',
      'Kritiker werfen der Regierung vor, zu spät reagiert zu haben.',
      'Der Bericht kommt zu dem Schluss, dass ...',
      'Unterdessen fordern Verbände eine schnelle Klärung.'
    ],
    memoryTips: [
      'Reporting verbs carry stance.',
      'Konjunktiv I creates journalistic distance.',
      'Compression is useful only if the reader can still follow the event.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Zeitung sagt, dass der Politiker lügt.',
        whyWrong: 'Sagen is weak for journalism and lügt is a strong accusation unless proven.',
        correctForm: 'Die Zeitung berichtet, der Politiker habe widersprüchliche Angaben gemacht.'
      },
      {
        mistake: 'Using indicative for every reported claim.',
        whyWrong: 'It may sound as if the writer confirms the claim.',
        correctForm: 'Use Konjunktiv I or reporting frames for distance.'
      },
      {
        mistake: 'Overloading a news sentence with academic subclauses.',
        whyWrong: 'Journalistic style values speed and clarity.',
        correctForm: 'Split background information into a second sentence.'
      }
    ],
    examples: [
      { german: 'Die Regierung erklärte, die neuen Regeln seien ein notwendiger Schritt.', english: 'The government stated that the new rules were a necessary step.' },
      { german: 'Nach Angaben der Bahn kam es wegen technischer Probleme zu erheblichen Verzögerungen.', english: 'According to the railway company, technical problems caused significant delays.' },
      { german: 'Kritiker bemängeln, die Maßnahme gehe an den eigentlichen Ursachen vorbei.', english: 'Critics complain that the measure misses the actual causes.' },
      { german: 'Der Verband fordert, die Betroffenen stärker in die Planung einzubeziehen.', english: 'The association demands that those affected be more strongly included in planning.' },
      { german: 'Unterdessen wächst der Druck auf die zuständigen Behörden.', english: 'Meanwhile, pressure on the responsible authorities is growing.' },
      { german: 'Wie aus dem Bericht hervorgeht, wurden mehrere Warnungen ignoriert.', english: 'As the report shows, several warnings were ignored.' },
      { german: 'Die Opposition wirft der Regierung vor, die Risiken unterschätzt zu haben.', english: 'The opposition accuses the government of having underestimated the risks.' },
      { german: 'Ob die Reform die gewünschte Wirkung erzielt, bleibt offen.', english: 'Whether the reform achieves the desired effect remains open.' },
      { german: 'Experten halten die Prognose für vorsichtig optimistisch.', english: 'Experts consider the forecast cautiously optimistic.' },
      { german: 'Die Entscheidung könnte weitreichende Folgen für Kommunen haben.', english: 'The decision could have far-reaching consequences for municipalities.' }
    ],
    quickSummary: [
      'News German compresses information.',
      'Konjunktiv I marks reported claims.',
      'Reporting verbs signal stance.',
      'Neutrality requires careful word choice.'
    ],
    relatedTopics: ['c2-konjunktiv-nuance', 'c2-connector-nuance', 'c2-native-like-precision']
  }),
  createC2Topic({
    id: 'c2-bureaucratic-german',
    category: 'Bureaucratic German',
    title: 'Bureaucratic and Official German',
    shortDescription: 'Decode official wording and write clear, polite requests to authorities.',
    whyItMatters: 'Official letters, contracts, visa offices, insurance, and banks often use dense passive and nominal structures that advanced learners must understand.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-passive-advanced', 'c1-advanced-prepositions', 'c1-nominal-style'],
    tags: ['bureaucratic', 'official letters', 'formal email', 'passive', 'nominalization'],
    overview: 'Bureaucratic German often hides actors, compresses processes into nouns, and uses fixed official phrases. C2 control means understanding it and rewriting it clearly when needed.',
    coreRule: 'Use official wording for precision and legal clarity, but avoid unnecessary bureaucracy when plain German would serve the reader better.',
    detailedExplanation: [
      'Official German often uses passive because the institution or procedure matters more than the individual actor.',
      'Nominalizations such as Bearbeitung, Prüfung, Bewilligung, Ablehnung, and Nachreichung are common in letters and forms.',
      'Prepositions like gemäß, hinsichtlich, bezüglich, seitens, aufgrund, and im Rahmen are frequent markers of official register.',
      'Plain-language rewriting is a C2 skill: you can translate bureaucratic German into clear action steps.',
      'When writing to an authority, be polite, specific, and document-oriented.'
    ],
    structurePatterns: [
      'Eine Bearbeitung kann erst nach Eingang der Unterlagen erfolgen.',
      'Gemäß § ... ist eine Nachreichung erforderlich.',
      'Ich bitte um schriftliche Bestätigung des Eingangs.',
      'Zur weiteren Prüfung werden folgende Nachweise benötigt.',
      'Plain version: Bitte schicken Sie die fehlenden Dokumente bis ...'
    ],
    memoryTips: [
      'Find the action hidden inside the noun.',
      'Ask: who must do what by when?',
      'Use official tone, but make your own requests clear.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich will, dass Sie meinen Antrag sofort machen.',
        whyWrong: 'The tone is too direct and the verb machen is imprecise.',
        correctForm: 'Ich bitte um eine zeitnahe Bearbeitung meines Antrags.'
      },
      {
        mistake: 'Nachreichung die Dokumente ist nötig.',
        whyWrong: 'The nominal phrase has incorrect structure and article/case handling.',
        correctForm: 'Die Nachreichung der Dokumente ist erforderlich.'
      },
      {
        mistake: 'Copying bureaucratic style into normal conversation.',
        whyWrong: 'It sounds stiff and unnatural outside official contexts.',
        correctForm: 'Use plain German when legal precision is not needed.'
      }
    ],
    examples: [
      { german: 'Eine Entscheidung kann erst nach vollständiger Prüfung der Unterlagen getroffen werden.', english: 'A decision can only be made after the documents have been fully reviewed.' },
      { german: 'Wir bitten um Nachreichung der fehlenden Nachweise bis zum 15. Mai.', english: 'We ask you to submit the missing evidence by May 15.' },
      { german: 'Der Eingang Ihres Schreibens wird hiermit bestätigt.', english: 'Receipt of your letter is hereby confirmed.' },
      { german: 'Im Rahmen der weiteren Bearbeitung sind zusätzliche Angaben erforderlich.', english: 'As part of further processing, additional information is required.' },
      { german: 'Gegen den Bescheid kann innerhalb eines Monats Widerspruch eingelegt werden.', english: 'An objection may be lodged against the decision within one month.' },
      { german: 'Seitens der Versicherung wurde bislang keine abschließende Stellungnahme abgegeben.', english: 'No final statement has yet been issued by the insurance company.' },
      { german: 'Ich bitte um Prüfung, ob eine Fristverlängerung möglich ist.', english: 'I ask you to check whether an extension of the deadline is possible.' },
      { german: 'Die Auszahlung erfolgt nach Bewilligung des Antrags.', english: 'Payment takes place after approval of the application.' },
      { german: 'Zur Vermeidung weiterer Verzögerungen reiche ich die Unterlagen erneut ein.', english: 'To avoid further delays, I am submitting the documents again.' },
      { german: 'Bitte teilen Sie mir mit, welche Nachweise noch erforderlich sind.', english: 'Please let me know which documents are still required.' }
    ],
    quickSummary: [
      'Official German often uses passive and nominalization.',
      'Decode nouns back into actions.',
      'Requests should be polite, specific, and documented.',
      'Plain rewriting is part of C2 competence.'
    ],
    relatedTopics: ['c2-passive-style-alternatives', 'c2-nominalization-verbal-style', 'c2-register-control']
  })
];

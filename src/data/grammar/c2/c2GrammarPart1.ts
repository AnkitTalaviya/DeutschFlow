import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart1: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-c1-c2-bridge',
    category: 'C1 Review',
    title: 'C1 to C2: Grammar as Stylistic Choice',
    shortDescription: 'Refine C1 grammar into natural, audience-aware, native-like usage.',
    whyItMatters: 'At C2, grammar is judged not only by correctness but by whether it sounds appropriate, precise, and effortless in the situation.',
    difficulty: 'medium',
    estimatedMinutes: 36,
    prerequisites: ['c1-b2-c1-bridge', 'c1-register-style-control', 'c1-formal-written-german'],
    tags: ['C1 review', 'style', 'register', 'clarity', 'exam writing'],
    overview: 'C2 grammar is controlled variation. You can use passive, nominal style, Konjunktiv, long clauses, and connectors, but you choose them according to register, reader, and purpose.',
    coreRule: 'Use complex grammar only when it improves precision, cohesion, or tone; otherwise choose the clearer structure.',
    detailedExplanation: [
      'C1 proves that you can handle advanced grammar. C2 proves that you can decide when not to use it.',
      'A bureaucratic sentence may need passive and nominalization; a professional email may need the same idea in a clearer, more direct form.',
      'Native-like German often alternates dense sentences with short clarifying sentences so the reader does not lose the argument.',
      'Register is not decoration. It changes how respectful, objective, distant, urgent, or collaborative your text feels.',
      'The strongest C2 writing is edited writing: remove unnecessary density, vary sentence openings, and choose exact verbs.'
    ],
    structurePatterns: [
      'Spoken: Das Problem ist, dass die Frist zu kurz ist.',
      'Formal: Problematisch erscheint vor allem die kurze Frist.',
      'Academic: Die kurze Frist dürfte die Aussagekraft der Ergebnisse einschränken.',
      'Bureaucratic: Eine Verlängerung der Frist ist zu prüfen.',
      'C2 editing move: dense sentence -> shorter clarification -> nuanced conclusion'
    ],
    memoryTips: [
      'C2 is not heavier German; it is better-tuned German.',
      'Before writing, choose the register: spoken, neutral, formal, academic, journalistic, or bureaucratic.',
      'If the sentence sounds impressive but unclear, it is not C2 yet.'
    ],
    commonMistakes: [
      {
        mistake: 'Aufgrund der Durchführung der Prüfung der Unterlagen erfolgt eine Bearbeitung.',
        whyWrong: 'The sentence is overloaded with nouns and hides the action.',
        correctForm: 'Da die Unterlagen geprüft werden müssen, dauert die Bearbeitung länger.'
      },
      {
        mistake: 'Ich möchte hiermit höflichst darauf hinweisen, dass ich vielleicht eventuell nicht ganz zufrieden bin.',
        whyWrong: 'Too much softening weakens the message and sounds unnatural.',
        correctForm: 'Ich möchte darauf hinweisen, dass ich mit der Bearbeitung nicht zufrieden bin.'
      },
      {
        mistake: 'The same connector and passive structure in every sentence.',
        whyWrong: 'Repetition makes advanced writing mechanical.',
        correctForm: 'Alternate active, passive, nominal, and verbal structures deliberately.'
      }
    ],
    examples: [
      { german: 'Die Formulierung ist korrekt, wirkt in diesem Kontext jedoch unnötig schwerfällig.', english: 'The phrasing is correct, but in this context it sounds unnecessarily heavy.' },
      { german: 'Statt weitere Nominalisierungen einzubauen, sollte der zentrale Gedanke klarer herausgestellt werden.', english: 'Instead of adding more nominalizations, the central idea should be made clearer.' },
      { german: 'Im Bewerbungsschreiben klingt eine präzise, aber nicht überladene Sprache überzeugender.', english: 'In a job application, precise but not overloaded language sounds more convincing.' },
      { german: 'Für eine Beschwerde ist ein sachlicher Ton wirkungsvoller als ein emotionaler Vorwurf.', english: 'For a complaint, an objective tone is more effective than an emotional accusation.' },
      { german: 'In einer wissenschaftlichen Zusammenfassung sollte die Aussage vorsichtig, aber nicht vage formuliert werden.', english: 'In an academic summary, the claim should be cautious but not vague.' },
      { german: 'Die Behörde teilte mit, der Antrag sei eingegangen; über die Entscheidung werde gesondert informiert.', english: 'The authority stated that the application had been received; the decision would be communicated separately.' },
      { german: 'Die Ursache liegt weniger in fehlender Motivation als in unklaren Zuständigkeiten.', english: 'The cause lies less in a lack of motivation than in unclear responsibilities.' },
      { german: 'Eine einfache aktive Form wäre hier verständlicher als ein weiteres Passiv.', english: 'A simple active form would be clearer here than another passive.' },
      { german: 'Die Aussage gewinnt an Schärfe, wenn das entscheidende Argument am Satzende steht.', english: 'The statement gains focus when the decisive argument stands at the end of the sentence.' },
      { german: 'C2-Stil bedeutet, Komplexität zu beherrschen, ohne den Leser zu belasten.', english: 'C2 style means mastering complexity without burdening the reader.' }
    ],
    quickSummary: [
      'C2 grammar is a style and precision tool.',
      'Complexity must serve clarity.',
      'Register decides which structure sounds natural.',
      'Strong writing is often the result of reformulation and editing.'
    ],
    relatedTopics: ['c2-register-control', 'c2-native-sentence-architecture', 'c2-reformulation-skills']
  }),
  createC2Topic({
    id: 'c2-native-sentence-architecture',
    category: 'Sentence Architecture',
    title: 'Native-like Sentence Architecture',
    shortDescription: 'Build long German sentences that remain readable, balanced, and persuasive.',
    whyItMatters: 'Advanced German allows dense structures, but native-like writers control where the reader meets the topic, the contrast, and the new information.',
    difficulty: 'hard',
    estimatedMinutes: 42,
    prerequisites: ['c1-sentence-architecture', 'c1-advanced-subordinate-clauses'],
    tags: ['sentence architecture', 'information flow', 'academic', 'professional', 'style'],
    overview: 'A C2 sentence is planned around information flow: what is already known, what needs emphasis, and where the heaviest information should stand.',
    coreRule: 'Put the frame early, keep the middle field orderly, and reserve the end for heavy or new information.',
    detailedExplanation: [
      'German sentences are flexible, but flexibility is not randomness. The first position frames the sentence and the final field often carries the important new information.',
      'The middle field should not become a storage room for every detail. Pronouns, known information, time, cause, and manner need a readable order.',
      'Nachfeld is useful when a subordinate clause or infinitive group would make the middle field too heavy.',
      'C2 writing varies sentence length. Long analytical sentences need shorter follow-up sentences to stabilize the argument.',
      'A sentence becomes native-like when its grammar guides the reader instead of asking the reader to decode it.'
    ],
    structurePatterns: [
      'Prefield frame + finite verb + ordered middle field + final focus',
      'Known topic early, new or contrastive information late',
      'Long subordinate clause in Nachfeld when readability improves',
      'Analytical sentence + short clarification',
      'Contrastive prefield: Nicht die Kosten, sondern die Umsetzung bereitet Probleme.'
    ],
    memoryTips: [
      'Ask what the reader already knows before choosing word order.',
      'Put only one main burden on a sentence.',
      'A short sentence after a long one can sound very advanced.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Behörde hat aufgrund der seit Monaten von mehreren Stellen kritisierten unklaren Regelung gestern den Antrag erneut zurückgestellt.',
        whyWrong: 'The middle field is overloaded and delays the main point too long.',
        correctForm: 'Aufgrund der unklaren Regelung hat die Behörde den Antrag erneut zurückgestellt. Diese Regelung wird seit Monaten von mehreren Stellen kritisiert.'
      },
      {
        mistake: 'Heute die Universität hat die neuen Regeln vorgestellt.',
        whyWrong: 'After a fronted element, the finite verb must be in second position.',
        correctForm: 'Heute hat die Universität die neuen Regeln vorgestellt.'
      },
      {
        mistake: 'Every sentence starts with ich/man/es.',
        whyWrong: 'Monotonous openings weaken rhythm and cohesion.',
        correctForm: 'Vary the prefield with time, cause, contrast, topic, or evaluation.'
      }
    ],
    examples: [
      { german: 'Vor dem Hintergrund steigender Mieten gewinnt die Frage nach sozialverträglichen Lösungen an Bedeutung.', english: 'Against the background of rising rents, the question of socially acceptable solutions becomes more important.' },
      { german: 'Nicht die technische Machbarkeit, sondern die rechtliche Absicherung stellt derzeit die größte Hürde dar.', english: 'It is not technical feasibility but legal safeguarding that currently represents the biggest obstacle.' },
      { german: 'Die Entscheidung wurde vertagt, weil mehrere Gutachten noch nicht vorlagen.', english: 'The decision was postponed because several expert reports were not yet available.' },
      { german: 'Es bleibt offen, ob die vorgeschlagenen Maßnahmen langfristig finanzierbar sind.', english: 'It remains open whether the proposed measures are financially sustainable in the long term.' },
      { german: 'Besonders problematisch ist, dass die Verantwortung zwischen mehreren Stellen aufgeteilt ist.', english: 'What is particularly problematic is that responsibility is divided among several offices.' },
      { german: 'Die Studie zeigt nicht nur einen kurzfristigen Effekt, sondern deutet auch auf strukturelle Veränderungen hin.', english: 'The study shows not only a short-term effect but also points to structural changes.' },
      { german: 'Der Vorschlag überzeugt inhaltlich, bleibt aber in der praktischen Umsetzung unklar.', english: 'The proposal is convincing in content, but remains unclear in practical implementation.' },
      { german: 'Zu berücksichtigen ist außerdem, dass viele Betroffene keinen Zugang zu digitaler Beratung haben.', english: 'It should also be taken into account that many affected people have no access to digital counseling.' },
      { german: 'Die Frage lässt sich nicht allein rechtlich beantworten; sie hat auch eine soziale Dimension.', english: 'The question cannot be answered only legally; it also has a social dimension.' },
      { german: 'Je komplexer das Thema ist, desto wichtiger wird eine klare Satzführung.', english: 'The more complex the topic is, the more important clear sentence guidance becomes.' }
    ],
    quickSummary: [
      'The prefield frames the thought.',
      'The middle field should be readable.',
      'The end often carries the strongest focus.',
      'Long sentences need rhythm and relief.'
    ],
    relatedTopics: ['c2-word-order-emphasis', 'c2-connector-nuance', 'c2-exam-writing-patterns']
  }),
  createC2Topic({
    id: 'c2-word-order-emphasis',
    category: 'Word Order',
    title: 'Advanced Word Order for Emphasis',
    shortDescription: 'Use marked and unmarked word order to shift focus without sounding artificial.',
    whyItMatters: 'At C2, word order can subtly change what sounds neutral, contrastive, defensive, surprising, or persuasive.',
    difficulty: 'hard',
    estimatedMinutes: 40,
    prerequisites: ['c1-sentence-architecture'],
    tags: ['word order', 'emphasis', 'speaking', 'writing', 'style'],
    overview: 'German word order lets you highlight contrast, correction, topic continuity, or new information. C2 control means using this flexibility sparingly and intentionally.',
    coreRule: 'Move an element forward only when it frames, contrasts, or links the sentence; otherwise keep the neutral order.',
    detailedExplanation: [
      'Unmarked word order feels calm and neutral. Marked word order makes the reader or listener notice a contrast or focus.',
      'A fronted object can be natural when it connects to the previous sentence: Den Punkt halte ich für entscheidend.',
      'Particles and adverbs can change tone depending on position. In speech, doch, ja, eben, wohl, and schon often carry interpersonal meaning.',
      'Final position is powerful because heavy or new information often lands there.',
      'Too much topicalization sounds theatrical; C2 style uses emphasis where the discourse actually needs it.'
    ],
    structurePatterns: [
      'Neutral: Die Kommission hat den Vorschlag abgelehnt.',
      'Object focus: Den Vorschlag hat die Kommission abgelehnt.',
      'Contrast: Nicht den Inhalt, sondern die Umsetzung kritisieren wir.',
      'Evaluation first: Problematisch ist vor allem die fehlende Transparenz.',
      'Final focus: Entscheidend ist die Frage der Finanzierung.'
    ],
    memoryTips: [
      'Fronting is a spotlight; do not leave it on all the time.',
      'Use marked order to answer an implied question.',
      'If nothing is contrasted, neutral order is often stronger.'
    ],
    commonMistakes: [
      {
        mistake: 'Den Antrag ich habe gestern eingereicht.',
        whyWrong: 'The finite verb must stay in position 2 after topicalization.',
        correctForm: 'Den Antrag habe ich gestern eingereicht.'
      },
      {
        mistake: 'Fronting every adverbial because it sounds advanced.',
        whyWrong: 'Overuse of topicalization creates artificial rhythm.',
        correctForm: 'Use fronting for cohesion, contrast, or emphasis.'
      },
      {
        mistake: 'Putting new heavy information too early.',
        whyWrong: 'Readers process complex new information better near the end.',
        correctForm: 'Introduce the frame first, then deliver the new information.'
      }
    ],
    examples: [
      { german: 'Diesen Einwand sollte man nicht vorschnell abtun.', english: 'This objection should not be dismissed too quickly.' },
      { german: 'Gerade in Krisenzeiten zeigt sich, wie belastbar eine Institution wirklich ist.', english: 'Especially in times of crisis, it becomes clear how resilient an institution really is.' },
      { german: 'Nicht die Digitalisierung an sich ist problematisch, sondern ihre ungleiche Verteilung.', english: 'It is not digitalization itself that is problematic, but its unequal distribution.' },
      { german: 'Aus rechtlicher Sicht ist die Lage weniger eindeutig, als sie zunächst wirkt.', english: 'From a legal perspective, the situation is less clear than it initially appears.' },
      { german: 'Den entscheidenden Unterschied macht hier die Art der Umsetzung.', english: 'The decisive difference here is made by the way it is implemented.' },
      { german: 'Nur unter bestimmten Voraussetzungen lässt sich diese Lösung übertragen.', english: 'Only under certain conditions can this solution be transferred.' },
      { german: 'Besonders deutlich wird das Problem im Bereich der Pflege.', english: 'The problem becomes particularly clear in the care sector.' },
      { german: 'Was häufig übersehen wird, ist die soziale Dimension der Entscheidung.', english: 'What is often overlooked is the social dimension of the decision.' },
      { german: 'Genau daran scheitern viele gut gemeinte Reformen.', english: 'That is exactly where many well-intentioned reforms fail.' },
      { german: 'In dieser Hinsicht überzeugt der Vorschlag nur teilweise.', english: 'In this respect, the proposal is only partly convincing.' }
    ],
    quickSummary: [
      'Marked word order creates focus.',
      'Position 1 frames the whole clause.',
      'Final position often carries new information.',
      'Emphasis must be justified by context.'
    ],
    relatedTopics: ['c2-native-sentence-architecture', 'c2-particles-tone', 'c2-argumentation-templates']
  }),
  createC2Topic({
    id: 'c2-native-like-precision',
    category: 'Precision',
    title: 'Native-like Precision in Advanced German',
    shortDescription: 'Replace vague verbs, broad claims, and literal translations with exact C2 wording.',
    whyItMatters: 'C2 writing depends on precision: the right verb, the right degree of certainty, and the right amount of detail.',
    difficulty: 'medium',
    estimatedMinutes: 38,
    prerequisites: ['c1-meaning-differences', 'c1-verb-noun-collocations'],
    tags: ['precision', 'vocabulary', 'style', 'academic', 'professional'],
    overview: 'Native-like precision means choosing verbs and structures that match the exact relationship: cause, result, evaluation, limitation, evidence, responsibility, or probability.',
    coreRule: 'Replace vague verbs such as machen, tun, sagen, geben with precise verbs that state the relationship directly.',
    detailedExplanation: [
      'C2 precision often starts with verbs. Darlegen, erläutern, feststellen, behaupten, einräumen, bewerten, and einschätzen are not interchangeable.',
      'Cause and consequence need exact wording: führen zu, beruhen auf, ergeben sich aus, tragen bei zu, verhindern, vorbeugen.',
      'Advanced writers avoid sweeping claims unless the evidence supports them.',
      'A precise noun can help, but a precise verb often keeps the sentence clearer.',
      'Precision also means knowing when a simpler word is better than a formal one.'
    ],
    structurePatterns: [
      'Vague: Das macht Probleme.',
      'Precise: Das führt zu erheblichen Verzögerungen.',
      'Vague: Die Studie sagt etwas über Migration.',
      'Precise: Die Studie deutet auf einen Zusammenhang zwischen Mobilität und Arbeitsmarktintegration hin.',
      'Cautious: Die Daten legen nahe, dass ...'
    ],
    memoryTips: [
      'Ask: What exact relationship do I mean?',
      'Use sagen only for speech; use zeigen, nahelegen, behaupten, feststellen for claims.',
      'Precision beats vocabulary display.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Statistik sagt, dass die Politik schlecht ist.',
        whyWrong: 'Statistics do not speak or judge; the wording is vague and emotional.',
        correctForm: 'Die Daten deuten darauf hin, dass die Maßnahme nur begrenzt wirksam ist.'
      },
      {
        mistake: 'Die Reform macht viele Effekte.',
        whyWrong: 'Machen is too vague and collocates poorly with Effekte.',
        correctForm: 'Die Reform hat weitreichende Auswirkungen.'
      },
      {
        mistake: 'Using behaupten for every reported claim.',
        whyWrong: 'Behaupten can imply doubt or accusation.',
        correctForm: 'Use erklären, mitteilen, feststellen, darlegen, or angeben depending on stance.'
      }
    ],
    examples: [
      { german: 'Die Ergebnisse legen nahe, dass finanzielle Unsicherheit die Wohnortwahl beeinflusst.', english: 'The results suggest that financial insecurity influences the choice of residence.' },
      { german: 'Der Bericht stellt fest, dass die bisherigen Maßnahmen nicht ausreichen.', english: 'The report establishes that the measures taken so far are insufficient.' },
      { german: 'Die Verzögerung beruht nicht auf technischem Versagen, sondern auf fehlender Abstimmung.', english: 'The delay is not due to technical failure, but to a lack of coordination.' },
      { german: 'Diese Entwicklung dürfte langfristig erhebliche Folgen für den Arbeitsmarkt haben.', english: 'This development is likely to have significant long-term consequences for the labor market.' },
      { german: 'Der Vorschlag trägt nur teilweise zur Lösung des Problems bei.', english: 'The proposal contributes only partly to solving the problem.' },
      { german: 'Eine solche Formulierung würde die Verantwortung unnötig verschleiern.', english: 'Such wording would unnecessarily obscure responsibility.' },
      { german: 'Die Maßnahme zielt darauf ab, Missbrauch vorzubeugen.', english: 'The measure aims to prevent misuse.' },
      { german: 'Die Autorin räumt ein, dass die Datenlage begrenzt ist.', english: 'The author concedes that the data situation is limited.' },
      { german: 'Aus den Zahlen lässt sich kein eindeutiger Trend ableiten.', english: 'No clear trend can be derived from the figures.' },
      { german: 'Die Kritik richtet sich weniger gegen das Ziel als gegen die konkrete Ausgestaltung.', english: 'The criticism is directed less against the goal than against the concrete design.' }
    ],
    quickSummary: [
      'Precise verbs make C2 writing sharper.',
      'Evidence needs cautious claim language.',
      'Avoid vague machen/tun/sagen patterns.',
      'Exact wording reduces ambiguity and overstatement.'
    ],
    relatedTopics: ['c2-meaning-differences', 'c2-idiomatic-collocations', 'c2-academic-german']
  })
];

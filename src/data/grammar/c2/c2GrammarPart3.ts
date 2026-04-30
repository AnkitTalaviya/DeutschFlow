import type { GrammarTopic } from '../../../types/grammar';
import { createC2Topic } from './c2GrammarHelpers';

export const c2GrammarPart3: GrammarTopic[] = [
  createC2Topic({
    id: 'c2-connector-nuance',
    category: 'Connectors',
    title: 'Advanced Connectors by Nuance and Register',
    shortDescription: 'Choose connectors by logical function, strength, and register rather than by translation.',
    whyItMatters: 'C2 essays and professional texts need connectors that guide argumentation without sounding repetitive or over-formal.',
    difficulty: 'hard',
    estimatedMinutes: 44,
    prerequisites: ['c1-advanced-connectors-cohesion'],
    tags: ['connectors', 'argumentation', 'academic', 'exam writing', 'style'],
    overview: 'Advanced connectors differ in register and nuance: jedoch, hingegen, gleichwohl, nichtsdestotrotz, mithin, folglich, insofern, insoweit, ferner, and ungeachtet dessen are not interchangeable.',
    coreRule: 'Select the connector that expresses the exact relation: contrast, concession, consequence, limitation, addition, sequence, or conclusion.',
    detailedExplanation: [
      'Viele connectors translate as however, therefore, or furthermore, but they do different work in German.',
      'Jedoch is a general formal contrast; hingegen compares two sides; gleichwohl and nichtsdestotrotz are stronger concessions.',
      'Folglich, demnach, mithin, and infolgedessen express consequence with different degrees of formality.',
      'Insofern and insoweit limit a statement to a specific respect.',
      'Overusing advanced connectors sounds like a list; good cohesion also uses reference words and sentence rhythm.'
    ],
    structurePatterns: [
      'Contrast: ..., jedoch ... / ..., hingegen ...',
      'Concession: ..., gleichwohl ... / Ungeachtet dessen ...',
      'Consequence: ..., folglich ... / ..., mithin ...',
      'Limitation: Insofern ist die Aussage richtig, als ...',
      'Addition: Ferner ist zu berücksichtigen, dass ...'
    ],
    memoryTips: [
      'Choose function before word.',
      'Hingegen compares; jedoch contrasts; gleichwohl concedes.',
      'Do not decorate every sentence with a rare connector.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Maßnahme ist teuer, demgegenüber sie hilft vielen Menschen.',
        whyWrong: 'Demgegenüber is an adverbial connector and needs V2 order.',
        correctForm: 'Die Maßnahme ist teuer; demgegenüber hilft sie vielen Menschen.'
      },
      {
        mistake: 'Using folglich for any next sentence.',
        whyWrong: 'Folglich requires a real logical consequence.',
        correctForm: 'Use zudem/außerdem for addition and folglich only for consequence.'
      },
      {
        mistake: 'Jedoch, allerdings, trotzdem, dennoch all in one paragraph.',
        whyWrong: 'Connector repetition creates artificial style.',
        correctForm: 'Vary sentence structure and use reference words instead.'
      }
    ],
    examples: [
      { german: 'Die Maßnahme ist kurzfristig wirksam; langfristig hingegen bleiben strukturelle Probleme bestehen.', english: 'The measure is effective in the short term; in the long term, however, structural problems remain.' },
      { german: 'Die Daten sind begrenzt, gleichwohl lassen sie eine vorsichtige Einschätzung zu.', english: 'The data are limited; nevertheless, they allow a cautious assessment.' },
      { german: 'Die Nachfrage steigt kontinuierlich; folglich müssen zusätzliche Kapazitäten geschaffen werden.', english: 'Demand is rising continuously; consequently, additional capacity must be created.' },
      { german: 'Insofern ist der Vorschlag überzeugend, als er kurzfristig Entlastung schafft.', english: 'The proposal is convincing insofar as it creates short-term relief.' },
      { german: 'Ferner ist zu berücksichtigen, dass die Umsetzung regionale Unterschiede aufweist.', english: 'Furthermore, it must be considered that implementation shows regional differences.' },
      { german: 'Ungeachtet dessen bleibt die Finanzierung ungeklärt.', english: 'Despite this, financing remains unresolved.' },
      { german: 'Mithin handelt es sich nicht nur um ein technisches, sondern auch um ein politisches Problem.', english: 'Thus, this is not only a technical problem but also a political one.' },
      { german: 'Demgegenüber argumentieren Kritiker, dass die Kosten unterschätzt werden.', english: 'By contrast, critics argue that the costs are underestimated.' },
      { german: 'Allerdings ist der Nutzen nur dann gegeben, wenn die Zielgruppe tatsächlich erreicht wird.', english: 'However, the benefit exists only if the target group is actually reached.' },
      { german: 'Alles in allem überwiegen die Vorteile, sofern die Umsetzung transparent erfolgt.', english: 'All in all, the advantages outweigh the disadvantages, provided implementation is transparent.' }
    ],
    quickSummary: [
      'Connectors carry logic and register.',
      'Concession, contrast, and consequence are different.',
      'Advanced connectors need V2 or verb-final order depending on type.',
      'Good cohesion is more than connector variety.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-exam-writing-patterns', 'c2-academic-german']
  }),
  createC2Topic({
    id: 'c2-argumentation-templates',
    category: 'Argumentation',
    title: 'C2 Argumentation Templates',
    shortDescription: 'Build persuasive, nuanced arguments for debates, essays, presentations, and professional decisions.',
    whyItMatters: 'At C2, your grammar must support reasoning: thesis, evidence, concession, refutation, and conclusion.',
    difficulty: 'medium',
    estimatedMinutes: 42,
    prerequisites: ['c2-connector-nuance', 'c2-academic-german'],
    tags: ['argumentation', 'exam writing', 'debate', 'presentation', 'professional'],
    overview: 'C2 argumentation is not just opinion. It organizes claims, weighs perspectives, defines criteria, and makes limitations visible.',
    coreRule: 'A strong C2 argument moves from claim to evidence to interpretation, then addresses a counterargument before reaching a qualified conclusion.',
    detailedExplanation: [
      'Start with a clear thesis, but leave room for nuance if the evidence is mixed.',
      'Use concession to show fairness: Zwar ist ...; dennoch ...',
      'Refutation should be respectful and criteria-based, not dismissive.',
      'Problem-solution structures need a precise problem definition before proposing measures.',
      'C2 conclusions often avoid absolute language and state conditions under which the claim holds.'
    ],
    structurePatterns: [
      'These: Es spricht viel dafür, dass ...',
      'Evidence: Dies zeigt sich insbesondere daran, dass ...',
      'Concession: Zwar ist einzuräumen, dass ...',
      'Refutation: Dem lässt sich jedoch entgegenhalten, dass ...',
      'Conclusion: Unter diesen Voraussetzungen erscheint ... plausibel.'
    ],
    memoryTips: [
      'Use one paragraph for one argumentative function.',
      'Acknowledge the strongest counterargument, not the weakest one.',
      'End with a condition, not a slogan.'
    ],
    commonMistakes: [
      {
        mistake: 'Ich finde das gut, weil es gut ist.',
        whyWrong: 'The argument is circular and lacks criteria.',
        correctForm: 'Die Maßnahme überzeugt, weil sie Kosten senkt, ohne den Zugang zu erschweren.'
      },
      {
        mistake: 'Opposing arguments are ignored.',
        whyWrong: 'C2 argumentation should show awareness of complexity.',
        correctForm: 'Concede a real objection and explain why your conclusion still holds.'
      },
      {
        mistake: 'Using emotional labels instead of analysis.',
        whyWrong: 'Terms like unfair or terrible need explanation.',
        correctForm: 'Define the standard: legal, social, financial, ethical, or practical.'
      }
    ],
    examples: [
      { german: 'Es spricht viel dafür, digitale Verwaltungsangebote auszubauen, sofern analoge Alternativen erhalten bleiben.', english: 'There is much to be said for expanding digital administrative services, provided analogue alternatives remain available.' },
      { german: 'Der zentrale Vorteil liegt darin, dass Wartezeiten reduziert und Ressourcen effizienter eingesetzt werden können.', english: 'The central advantage lies in the fact that waiting times can be reduced and resources used more efficiently.' },
      { german: 'Zwar verursacht die Umstellung zunächst Kosten, langfristig dürfte sie jedoch Verwaltungsaufwand verringern.', english: 'Although the transition initially causes costs, it is likely to reduce administrative effort in the long term.' },
      { german: 'Dem Einwand, ältere Menschen würden ausgeschlossen, lässt sich nur teilweise widersprechen.', english: 'The objection that older people would be excluded can only be partly refuted.' },
      { german: 'Entscheidend ist daher nicht die Digitalisierung an sich, sondern ihre sozialverträgliche Ausgestaltung.', english: 'What is decisive is therefore not digitalization itself, but its socially acceptable design.' },
      { german: 'Eine pauschale Ablehnung greift zu kurz, weil sie mögliche Entlastungseffekte außer Acht lässt.', english: 'A blanket rejection falls short because it ignores possible relief effects.' },
      { german: 'Gleichzeitig wäre es problematisch, die Risiken lediglich als Übergangsproblem abzutun.', english: 'At the same time, it would be problematic to dismiss the risks merely as a transition problem.' },
      { german: 'Die stärkere Position ist aus meiner Sicht diejenige, die Effizienz und Teilhabe zusammendenkt.', english: 'The stronger position, in my view, is the one that considers efficiency and participation together.' },
      { german: 'Unter diesen Bedingungen erscheint der Vorschlag nicht nur praktikabel, sondern auch gesellschaftlich vertretbar.', english: 'Under these conditions, the proposal appears not only practical but also socially defensible.' },
      { german: 'Letztlich hängt die Bewertung davon ab, welche Kriterien man höher gewichtet.', english: 'Ultimately, the evaluation depends on which criteria one weights more highly.' }
    ],
    quickSummary: [
      'Argumentation needs structure.',
      'Concession increases credibility.',
      'Refutation should be respectful and criterion-based.',
      'C2 conclusions are nuanced and conditional.'
    ],
    relatedTopics: ['c2-exam-writing-patterns', 'c2-connector-nuance', 'c2-native-like-precision']
  }),
  createC2Topic({
    id: 'c2-exam-writing-patterns',
    category: 'Exam Writing',
    title: 'C2 Exam Writing Patterns',
    shortDescription: 'Use reliable structures for essays, summaries, data descriptions, formal letters, and conclusions.',
    whyItMatters: 'C2 exams reward clarity under time pressure. Reusable patterns help you write precisely without sounding memorized.',
    difficulty: 'medium',
    estimatedMinutes: 43,
    prerequisites: ['c2-argumentation-templates', 'c2-register-control'],
    tags: ['exam writing', 'templates', 'essay', 'formal letter', 'summary'],
    overview: 'Exam writing requires controlled openings, transitions, evidence language, paragraph structure, and conclusions that answer the task exactly.',
    coreRule: 'Use templates as flexible scaffolds: adapt them to the task, then vary wording to avoid formulaic repetition.',
    detailedExplanation: [
      'Introductions should define the issue and signal your line of argument without giving away every detail.',
      'Body paragraphs need topic sentence, support, analysis, and mini-conclusion.',
      'Data descriptions should report trends before interpreting them.',
      'Formal letters require a clear request, reason, documentation, and desired next step.',
      'Conclusions should synthesize, not merely repeat.'
    ],
    structurePatterns: [
      'Einleitung: Vor dem Hintergrund ... stellt sich die Frage, ob ...',
      'Absatz: Zunächst ist zu berücksichtigen, dass ...',
      'Daten: Auffällig ist vor allem, dass ...',
      'Beschwerde: Ich bitte Sie daher, ...',
      'Schluss: Insgesamt zeigt sich, dass ...'
    ],
    memoryTips: [
      'One paragraph, one function.',
      'Use task keywords in your introduction and conclusion.',
      'Templates help only if they remain flexible.'
    ],
    commonMistakes: [
      {
        mistake: 'Starting with Seit vielen Jahren ist das Thema sehr wichtig.',
        whyWrong: 'The opening is generic and could fit any topic.',
        correctForm: 'Name the specific tension in the task from the first paragraph.'
      },
      {
        mistake: 'Repeating the same connector in every paragraph.',
        whyWrong: 'It sounds memorized and weakens cohesion.',
        correctForm: 'Use varied transitions and reference words.'
      },
      {
        mistake: 'Conclusion adds a completely new argument.',
        whyWrong: 'The conclusion should synthesize, not surprise.',
        correctForm: 'Reserve new arguments for body paragraphs.'
      }
    ],
    examples: [
      { german: 'Vor dem Hintergrund steigender Lebenshaltungskosten stellt sich die Frage, wie soziale Entlastung zielgerichtet gestaltet werden kann.', english: 'Against the background of rising living costs, the question arises how social relief can be designed in a targeted way.' },
      { german: 'Zunächst ist zu klären, welche Gruppen von der Maßnahme tatsächlich profitieren.', english: 'First, it must be clarified which groups actually benefit from the measure.' },
      { german: 'Ein weiteres Argument betrifft die langfristige Finanzierbarkeit.', english: 'Another argument concerns long-term financial viability.' },
      { german: 'Auffällig ist, dass der Anteil jüngerer Befragter deutlich stärker gestiegen ist als der älterer Gruppen.', english: 'It is striking that the share of younger respondents increased much more strongly than that of older groups.' },
      { german: 'Die Grafik zeigt keinen kontinuierlichen Anstieg, sondern eine deutliche Schwankung zwischen den Jahren.', english: 'The graph does not show a continuous increase, but a clear fluctuation between the years.' },
      { german: 'Ich wende mich an Sie, weil die zugesagte Leistung bislang nicht erbracht wurde.', english: 'I am contacting you because the promised service has not yet been provided.' },
      { german: 'Ich bitte um eine schriftliche Stellungnahme sowie um eine nachvollziehbare Begründung.', english: 'I ask for a written statement and a comprehensible explanation.' },
      { german: 'Zusammenfassend lässt sich sagen, dass die Vorteile nur unter bestimmten Bedingungen überwiegen.', english: 'In summary, it can be said that the advantages outweigh the disadvantages only under certain conditions.' },
      { german: 'Damit wird deutlich, dass eine rein technische Lösung dem Problem nicht gerecht wird.', english: 'This makes it clear that a purely technical solution does not do justice to the problem.' },
      { german: 'Aus den genannten Gründen erscheint eine schrittweise Umsetzung am überzeugendsten.', english: 'For the reasons mentioned, gradual implementation appears most convincing.' }
    ],
    quickSummary: [
      'Exam writing needs reusable but flexible patterns.',
      'Paragraphs should have clear functions.',
      'Data first, interpretation second.',
      'Conclusions synthesize the argument.'
    ],
    relatedTopics: ['c2-argumentation-templates', 'c2-connector-nuance', 'c2-writing-templates']
  }),
  createC2Topic({
    id: 'c2-konjunktiv-nuance',
    category: 'Konjunktiv',
    title: 'Advanced Konjunktiv I and II Nuance',
    shortDescription: 'Use Konjunktiv for reported speech, distance, diplomacy, regret, and careful speculation.',
    whyItMatters: 'C2-level German uses Konjunktiv not only for grammar accuracy but also for stance, politeness, and credibility.',
    difficulty: 'hard',
    estimatedMinutes: 45,
    prerequisites: ['c1-konjunktiv-i-advanced', 'c1-konjunktiv-ii-advanced'],
    tags: ['Konjunktiv', 'reported speech', 'diplomacy', 'academic', 'journalistic'],
    overview: 'Konjunktiv I reports claims with distance; Konjunktiv II softens, hypothesizes, evaluates alternatives, and expresses regret or unreal conditions.',
    coreRule: 'Use Konjunktiv I for reported distance and Konjunktiv II for hypothetical, diplomatic, or counterfactual distance.',
    detailedExplanation: [
      'Konjunktiv I is central in journalism and formal reporting, especially with sei, habe, werde, könne, müsse.',
      'When Konjunktiv I is identical to indicative, Konjunktiv II often preserves distance.',
      'Konjunktiv II can soften criticism: Es wäre wünschenswert, wenn ...',
      'Past unreal forms often express regret or missed opportunity: hätte ... sollen/können/müssen.',
      'C2 nuance means knowing when Konjunktiv sounds natural and when it sounds theatrical.'
    ],
    structurePatterns: [
      'Er erklärte, die Lage sei stabil.',
      'Sie teilten mit, sie hätten keine weiteren Informationen.',
      'Es wäre zu prüfen, ob ...',
      'Das hätte früher berücksichtigt werden müssen.',
      'Man könnte argumentieren, dass ...'
    ],
    memoryTips: [
      'Konjunktiv I distances a report.',
      'Konjunktiv II distances reality, tone, or certainty.',
      'Do not force Konjunktiv into casual speech.'
    ],
    commonMistakes: [
      {
        mistake: 'Die Ministerin sagte, die Reform ist nötig.',
        whyWrong: 'Indicative can sound as if the writer confirms the statement.',
        correctForm: 'Die Ministerin sagte, die Reform sei nötig.'
      },
      {
        mistake: 'Wenn ich das gewusst würde, hätte ich reagiert.',
        whyWrong: 'Unreal past uses hätte/wäre + Partizip II.',
        correctForm: 'Wenn ich das gewusst hätte, hätte ich reagiert.'
      },
      {
        mistake: 'Using Konjunktiv I in every formal sentence.',
        whyWrong: 'Konjunktiv I is mainly for reported speech, not general formality.',
        correctForm: 'Use it when the source and distance matter.'
      }
    ],
    examples: [
      { german: 'Der Sprecher betonte, die Sicherheit der Nutzer habe oberste Priorität.', english: 'The spokesperson emphasized that user safety had top priority.' },
      { german: 'Die Behörde erklärte, der Antrag werde erneut geprüft.', english: 'The authority stated that the application would be reviewed again.' },
      { german: 'Kritiker wenden ein, die Kosten seien bislang unterschätzt worden.', english: 'Critics object that the costs have so far been underestimated.' },
      { german: 'Es wäre sinnvoll, die Betroffenen früher einzubeziehen.', english: 'It would be sensible to involve those affected earlier.' },
      { german: 'Das hätte im Vorfeld klarer kommuniziert werden müssen.', english: 'That should have been communicated more clearly beforehand.' },
      { german: 'Man könnte einwenden, dass die Datenlage noch zu unsicher ist.', english: 'One could object that the data situation is still too uncertain.' },
      { german: 'Wäre die Frist verlängert worden, hätten mehr Menschen teilnehmen können.', english: 'If the deadline had been extended, more people could have participated.' },
      { german: 'Die Autorin vermutet, die Entwicklung könne sich weiter beschleunigen.', english: 'The author suspects that the development could accelerate further.' },
      { german: 'Es klänge überzeugender, wenn die These stärker belegt würde.', english: 'It would sound more convincing if the thesis were supported more strongly.' },
      { german: 'Als wäre das Problem allein durch Technik zu lösen, wird Digitalisierung häufig überschätzt.', english: 'As if the problem could be solved by technology alone, digitalization is often overestimated.' }
    ],
    quickSummary: [
      'Konjunktiv I marks reported distance.',
      'Konjunktiv II marks hypothetical or diplomatic distance.',
      'Past Konjunktiv II expresses regret and missed alternatives.',
      'Use Konjunktiv where stance matters.'
    ],
    relatedTopics: ['c2-journalistic-german', 'c2-academic-german', 'c2-register-control']
  })
];

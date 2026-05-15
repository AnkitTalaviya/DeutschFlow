import { c1Chapter01, c1Chapter02, c1Chapter03, c1Chapter04 } from './chapters01to04';
import { c1Chapter05, c1Chapter06, c1Chapter07, c1Chapter08 } from './chapters05to08';
import { c1Chapter09, c1Chapter10, c1Chapter11, c1Chapter12 } from './chapters09to12';
import { c1Chapter13, c1Chapter14, c1Chapter15, c1Chapter16 } from './chapters13to16';

export const C1_LEARNING_CHAPTERS = [
  c1Chapter01,
  c1Chapter02,
  c1Chapter03,
  c1Chapter04,
  c1Chapter05,
  c1Chapter06,
  c1Chapter07,
  c1Chapter08,
  c1Chapter09,
  c1Chapter10,
  c1Chapter11,
  c1Chapter12,
  c1Chapter13,
  c1Chapter14,
  c1Chapter15,
  c1Chapter16,
];

export const C1_STATIC_READINGS: Record<string, { title: string; content: string; translation: string }> = {
  'c1-reading-bridge': {
    title: 'Das erste Gespräch auf C1-Niveau',
    content: `Die Sitzung begann pünktlich um neun Uhr. Dr. Meier begrüßte die Anwesenden in gewähltem Hochdeutsch und wechselte nahtlos in einen zugänglicheren Ton, als er die neuen Kollegen ansprach. „Ich würde vorschlagen", sagte er, „dass wir zunächst die Kernpunkte des Berichts skizzieren, bevor wir uns den Einzelheiten zuwenden."

Frau Bauer nickte und ergriff das Wort. Sie formulierte ihren Einwand präzise, ohne die Gesprächsatmosphäre zu belasten: „Ich teile diese Einschätzung grundsätzlich, sehe jedoch die Notwendigkeit, den Zeitplan nochmals zu überdenken." Damit signalisierte sie sachliche Distanz, ohne Konfrontation zu provozieren.

Was den Beobachter am meisten beeindruckte, war nicht der Inhalt, sondern die Leichtigkeit, mit der die Teilnehmer zwischen Register wechselten — von der förmlichen Sprache des Protokolls zur lebendigen Direktheit des Gesprächs, und zurück. C1-Niveau, so wurde deutlich, ist nicht nur Grammatik. Es ist Bewegungsfreiheit in der Sprache.`,
    translation: `The meeting began punctually at nine o'clock. Dr. Meier welcomed those present in polished High German and seamlessly shifted to a more accessible tone when addressing the new colleagues. "I would suggest," he said, "that we first outline the key points of the report before turning to the details."

Ms. Bauer nodded and took the floor. She articulated her objection precisely without burdening the atmosphere: "I share this assessment in principle, but see the need to reconsider the timeline." In this way she signalled professional distance without provoking confrontation.

What struck the observer most was not the content, but the ease with which the participants moved between registers — from the formal language of the minutes to the vivid directness of conversation, and back. C1 level, it became clear, is not only grammar. It is freedom of movement in the language.`,
  },

  'c1-reading-precision': {
    title: 'Nicht die Frage, sondern die Antwort',
    content: `Präzision in der Sprache ist keine Eigenschaft von Wörtern allein — sie ist eine Haltung des Denkens. Wer ungenau denkt, denkt auch ungenau in jeder Sprache, die er beherrscht. Umgekehrt gilt: Wer sich zwingt, in einer Fremdsprache exakt zu formulieren, übt sich zugleich im präzisen Denken.

Die deutschen Ausdrucksmittel bieten hierfür außergewöhnliche Ressourcen. Durch Topikalisierung lässt sich betonen, was im Vordergrund steht. Durch Inversion wird der Rhythmus des Satzes zum Bedeutungsträger. Die feinen Unterschiede zwischen annähernden Synonymen — zwischen „erschöpft" und „ermattet", zwischen „bemerken" und „wahrnehmen" — sind keine lexikalischen Feinheiten, sondern Wahrnehmungsunterschiede.

Ein C1-Sprecher hat gelernt, nicht das nächste Wort zu verwenden, das ihm einfällt, sondern das richtige. Das erfordert nicht Perfektion, sondern Aufmerksamkeit — die Bereitschaft, innezuhalten, zu vergleichen und dann mit Bedacht zu sprechen.`,
    translation: `Precision in language is not a property of words alone — it is an attitude of thinking. Those who think imprecisely also think imprecisely in every language they master. Conversely: those who force themselves to formulate exactly in a foreign language are simultaneously practising precise thinking.

German expressive means offer extraordinary resources for this. Through topicalization, what is foregrounded can be emphasized. Through inversion, the rhythm of the sentence becomes a carrier of meaning. The fine differences between approximate synonyms — between "exhausted" and "worn out," between "notice" and "perceive" — are not lexical subtleties but differences in perception.

A C1 speaker has learned not to use the next word that comes to mind, but the right one. This requires not perfection, but attention — the willingness to pause, compare, and then speak deliberately.`,
  },

  'c1-reading-connectors': {
    title: 'Der Zusammenhang',
    content: `Die Frage, ob soziale Ungleichheit durch Bildung verringert werden kann, wird kontrovers diskutiert. Einerseits lässt sich argumentieren, dass Bildungssysteme, die allen offenstehen, den sozialen Aufstieg ermöglichen. Folglich sollte eine Gesellschaft, die Gerechtigkeit anstrebt, massiv in Bildungsinfrastruktur investieren.

Dennoch zeigen empirische Befunde ein differenzierteres Bild. Insofern Bildungserfolg nach wie vor stark mit dem sozioökonomischen Hintergrund korreliert, reproduziert das Bildungssystem bestehende Ungleichheiten, anstatt sie aufzulösen. Gleichwohl wäre es verfehlt, daraus zu schließen, dass Bildung wirkungslos sei.

Infolgedessen ergibt sich die Notwendigkeit, nicht nur Zugangschancen, sondern auch strukturelle Bedingungen des Lernens zu reformieren. Nichtsdestotrotz bleibt die Frage offen, ob systemische Armut durch Bildungsmaßnahmen allein überwunden werden kann — oder ob sie tiefgreifendere gesellschaftliche Transformationen erfordert. Der Zusammenhang ist komplex; einfache Antworten verbieten sich.`,
    translation: `The question of whether social inequality can be reduced through education is debated controversially. On one hand, it can be argued that education systems open to all enable social mobility. Consequently, a society that strives for justice should invest heavily in educational infrastructure.

Nevertheless, empirical findings paint a more nuanced picture. Insofar as educational success continues to correlate strongly with socioeconomic background, the education system reproduces existing inequalities rather than dissolving them. Nonetheless, it would be wrong to conclude from this that education is ineffective.

As a result, the need arises to reform not only access opportunities but also the structural conditions of learning. Notwithstanding this, the question remains open as to whether systemic poverty can be overcome through educational measures alone — or whether it requires more profound social transformation. The connection is complex; simple answers are out of place.`,
  },

  'c1-reading-indirect-speech': {
    title: 'Der Bericht',
    content: `Berlin, Montag. Der Bundesminister für Wirtschaft habe auf einer Pressekonferenz erklärt, die Regierung werde die Energiepreisdeckel bis Ende des Jahres verlängern. Die Maßnahme sei notwendig, um die Bevölkerung vor weiteren Preissteigerungen zu schützen.

Oppositionsführer Rainer Kastner hingegen bezweifle, ob die Finanzierung gesichert sei. Es sei unklar, woher die Mittel stammen sollten; der Haushalt sei bereits erheblich belastet. Er forderte, die Regierung möge transparente Zahlen vorlegen.

Eine Wirtschaftsexpertin der Universität Frankfurt wies darauf hin, dass langfristige Preisdeckel Anreize für den Umbau der Energieversorgung verringern könnten. Sie betonte, kurzfristige Hilfe und langfristige Transformation schlössen sich nicht aus — es komme jedoch auf die Ausgestaltung an. Die Debatte, so schien es, sei noch nicht beendet.`,
    translation: `Berlin, Monday. The Federal Minister for Economic Affairs stated at a press conference that the government would extend the energy price caps until the end of the year. The measure was necessary, he said, to protect the population from further price increases.

Opposition leader Rainer Kastner, by contrast, doubted whether the funding was secured. It was unclear where the money was supposed to come from; the budget was already considerably strained. He demanded the government present transparent figures.

An economic expert from Frankfurt University pointed out that long-term price caps could reduce incentives for restructuring the energy supply. She emphasized that short-term relief and long-term transformation did not exclude each other — but that the design was what mattered. The debate, it seemed, was not yet over.`,
  },

  'c1-reading-passive-alternatives': {
    title: 'Das Experiment',
    content: `Die Proben wurden unter kontrollierten Bedingungen vorbereitet und anschließend bei minus 20 Grad Celsius gelagert. Nach 48 Stunden konnten die Ergebnisse ausgewertet werden; die Abweichungen ließen sich auf Verunreinigungen im Ausgangsmaterial zurückführen.

Das Verfahren ist reproduzierbar: Die Reaktion lässt sich unter Standardbedingungen problemlos wiederholen. Sämtliche Parameter sind einstellbar; die Apparatur gilt als zuverlässig. Durch Variation der Temperatur und des pH-Werts sind unterschiedliche Ausbeuten erzielbar.

Interessanterweise erwies sich der zweite Ansatz als ergiebiger als erwartet. Die dabei gewonnenen Daten sind noch nicht vollständig analysiert; weitere Auswertungen stehen noch aus. Man geht jedoch davon aus, dass die Ergebnisse die ursprüngliche Hypothese bestätigen werden. Die vollständige Studie wird in Kürze zur Veröffentlichung eingereicht.`,
    translation: `The samples were prepared under controlled conditions and subsequently stored at minus 20 degrees Celsius. After 48 hours the results could be evaluated; the deviations could be traced back to contaminations in the source material.

The process is reproducible: the reaction can be repeated without difficulty under standard conditions. All parameters are adjustable; the apparatus is considered reliable. By varying temperature and pH value, different yields can be achieved.

Interestingly, the second approach proved more productive than expected. The data obtained have not yet been fully analysed; further evaluations are still pending. It is assumed, however, that the results will confirm the original hypothesis. The complete study will shortly be submitted for publication.`,
  },

  'c1-reading-nominalization': {
    title: 'Die Abhandlung',
    content: `Die Entstehung von Vorurteilen ist ein vielschichtiger Prozess, dessen Untersuchung eine interdisziplinäre Herangehensweise erfordert. Die Berücksichtigung sozialpsychologischer Befunde ist dabei ebenso unerlässlich wie die Einbeziehung historischer Kontextualisierung.

Ausgangspunkt jeder seriösen Analyse ist die Anerkennung der Tatsache, dass Vorurteile nicht als individuelle Fehler betrachtet werden sollten, sondern als Ausdruck struktureller Bedingungen. Die Überwindung einmal etablierter Denkmuster erfordert weit mehr als bloße Aufklärung; sie setzt eine grundlegende Transformation gesellschaftlicher Verhältnisse voraus.

Die Herausforderung für die Forschung besteht in der Entwicklung geeigneter Messinstrumente sowie in der Formulierung von Interventionsstrategien, deren Wirksamkeit empirisch nachweisbar ist. Eine weitere Schwierigkeit liegt in der Verallgemeinerbarkeit von Laborbefunden auf reale Lebenssituationen. Trotz erheblicher Fortschritte im Bereich der Einstellungsforschung bleibt die Frage der praktischen Wirksamkeit weitgehend offen.`,
    translation: `The emergence of prejudice is a complex process whose investigation requires an interdisciplinary approach. Taking socio-psychological findings into account is just as indispensable as the inclusion of historical contextualization.

The starting point of any serious analysis is the recognition of the fact that prejudices should not be viewed as individual errors, but as expressions of structural conditions. Overcoming once-established patterns of thought requires far more than mere enlightenment; it presupposes a fundamental transformation of social conditions.

The challenge for research lies in the development of appropriate measurement instruments as well as in the formulation of intervention strategies whose effectiveness can be empirically demonstrated. A further difficulty lies in the generalizability of laboratory findings to real-life situations. Despite considerable advances in the field of attitude research, the question of practical effectiveness remains largely open.`,
  },

  'c1-reading-argumentation': {
    title: 'Für und wider den Fortschritt',
    content: `Technologischer Fortschritt wird gemeinhin als positiv bewertet — als Garant für Wohlstand, Gesundheit und menschliche Freiheit. Diese Einschätzung ist nicht von der Hand zu weisen: Impfungen, Kommunikationstechnologien und erneuerbare Energien haben die Lebensbedingungen vieler Menschen grundlegend verbessert.

Es lässt sich jedoch argumentieren, dass blinder Fortschrittsglaube seine eigenen Risiken birgt. Die beschleunigte Automatisierung gefährdet Millionen von Arbeitsplätzen, ohne dass ausreichend in soziale Auffangnetze investiert wird. Man könnte einwenden, neue Technologien schafften stets neue Jobs — doch diese Annahme ist historisch keineswegs gesichert.

Darüber hinaus besteht die Gefahr, dass technologische Lösungen für im Kern gesellschaftliche Probleme bevorzugt werden: Anstatt Konsum einzuschränken, setzt man auf effizientere Technologie; anstatt Demokratie zu stärken, auf algorithmische Entscheidungshilfen. Folglich sollte Fortschritt nicht reflexartig begrüßt, sondern stets im Licht seiner gesellschaftlichen Implikationen beurteilt werden.`,
    translation: `Technological progress is generally viewed positively — as a guarantee of prosperity, health, and human freedom. This assessment cannot be dismissed: vaccinations, communication technologies, and renewable energies have fundamentally improved the living conditions of many people.

It can be argued, however, that blind faith in progress carries its own risks. Accelerated automation threatens millions of jobs without sufficient investment in social safety nets. One might object that new technologies always create new jobs — but this assumption is by no means historically secured.

Moreover, there is the danger that technological solutions are preferred for problems that are fundamentally social in nature: instead of reducing consumption, the preference is for more efficient technology; instead of strengthening democracy, for algorithmic decision aids. Consequently, progress should not be welcomed reflexively, but always judged in light of its social implications.`,
  },

  'c1-reading-formal-writing': {
    title: 'Die Bewerbung',
    content: `Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Stellenausschreibung für die Position als Projektleiterin im Bereich Nachhaltige Stadtentwicklung zur Kenntnis genommen. Ich bewerbe mich hiermit auf diese Stelle, da ich überzeugt bin, dass meine berufliche Erfahrung und mein akademischer Hintergrund die in Ihrer Ausschreibung genannten Anforderungen in hohem Maße erfüllen.

In meiner bisherigen Tätigkeit als wissenschaftliche Mitarbeiterin an der Universität Freiburg habe ich mehrere interdisziplinäre Forschungsprojekte koordiniert und dabei umfangreiche Kompetenzen im Bereich Projektmanagement sowie in der Moderation stakeholderbezogener Prozesse erworben. Darüber hinaus verfüge ich über fundierte Kenntnisse in den Bereichen Stadtplanung und Umweltrecht.

Ich würde mich sehr freuen, meine Qualifikationen in einem persönlichen Gespräch vorstellen zu dürfen, und stehe Ihnen für Rückfragen jederzeit zur Verfügung.

Mit freundlichen Grüßen,
Dr. Johanna Hartmann`,
    translation: `Dear Sir or Madam,

I read your job advertisement for the position of Project Manager in Sustainable Urban Development with great interest. I hereby apply for this position, as I am convinced that my professional experience and academic background meet the requirements stated in your advertisement to a high degree.

In my previous role as a research associate at the University of Freiburg, I coordinated several interdisciplinary research projects, acquiring extensive competencies in project management and in facilitating stakeholder-related processes. I also possess a solid grounding in urban planning and environmental law.

I would be very pleased to present my qualifications in a personal interview and am available at any time for further enquiries.

Yours sincerely,
Dr. Johanna Hartmann`,
  },

  'c1-reading-participial': {
    title: 'Der unvermutete Befund',
    content: `Der aus einer Zufallsstichprobe von 1.200 Testpersonen gewonnene Datensatz ergab überraschende Ergebnisse. Die seit dem Jahr 2010 erhobenen Langzeitdaten widersprechen der bis dahin als gesichert geltenden Annahme, dass sozioökonomische Faktoren den stärksten Einfluss auf Bildungserfolg ausüben.

Besonders die in städtischen Randbezirken lebenden Teilnehmer zeigten eine trotz widriger Ausgangsbedingungen bemerkenswert hohe Resilienz. Die noch nicht vollständig ausgewerteten Daten aus den ländlichen Kontrollgruppen lassen darauf schließen, dass der Befund nicht regional begrenzt ist.

Das bereits von mehreren unabhängigen Teams replizierte Ergebnis stellt die Grundlagen der bisherigen Förderpolitik in Frage. Die bislang als unwirksam eingestuften informellen Lernumgebungen könnten demnach eine unterschätzte Rolle spielen. Die für das kommende Quartal angekündigte Folgestudie wird zeigen, ob diese Interpretation Bestand hat.`,
    translation: `The data set obtained from a random sample of 1,200 test subjects yielded surprising results. The long-term data collected since 2010 contradict the assumption, until then considered secure, that socioeconomic factors exert the strongest influence on educational success.

Participants living in urban peripheral districts in particular showed a remarkably high resilience despite adverse initial conditions. The data from the rural control groups, not yet fully evaluated, suggest that the finding is not regionally limited.

The result, already replicated by several independent teams, calls into question the foundations of existing support policy. The informal learning environments, previously classified as ineffective, may therefore be playing an underestimated role. The follow-up study announced for the coming quarter will show whether this interpretation holds up.`,
  },

  'c1-reading-konjunktiv': {
    title: 'Wenn es anders gewesen wäre',
    content: `Manchmal frage ich mich, wie mein Leben verlaufen wäre, hätte ich damals eine andere Wahl getroffen. Wäre ich in Berlin geblieben, anstatt nach Wien zu ziehen, wären viele Begegnungen nie zustande gekommen. Der Gedanke, dass eine einzige Entscheidung so viel hätte verändern können, hat etwas Schwindelerregendes.

Hätte ich den Mut gehabt, früher aufzuhören — das Projekt, das mich jahrelang gebunden hatte, loszulassen —, so hätte ich vielleicht früher zu dem gefunden, was mich wirklich interessierte. Aber wäre ich dann derselbe Mensch? Man könnte argumentieren, dass das, was man aufgibt, einen ebenso formt wie das, was man behält.

Wenn ich ehrlich wäre, müsste ich zugeben, dass ich mir keine andere Vergangenheit wünsche. Was hätte ich gewonnen? Vielleicht andere Erfahrungen — aber nicht notwendigerweise bessere. Das Leben, das hätte sein können, bleibt eine Fiktion. Das Leben, das ist, bleibt das einzige, das zählt.`,
    translation: `Sometimes I ask myself how my life would have turned out had I made a different choice back then. Had I stayed in Berlin instead of moving to Vienna, many encounters would never have come about. The thought that a single decision could have changed so much has something dizzying about it.

Had I had the courage to stop earlier — to let go of the project that had bound me for years — perhaps I would have found sooner what truly interested me. But would I then be the same person? One could argue that what one gives up shapes one just as much as what one keeps.

If I were honest, I would have to admit that I wish myself no different past. What would I have gained? Perhaps different experiences — but not necessarily better ones. The life that could have been remains a fiction. The life that is remains the only one that counts.`,
  },

  'c1-reading-text-analysis': {
    title: 'Der Leitartikel',
    content: `Die Debatte über das bedingungslose Grundeinkommen (BGE) kehrt mit schöner Regelmäßigkeit in die öffentliche Diskussion zurück — zumeist dann, wenn Automatisierung und Jobverlust wieder einmal als unmittelbar bevorstehend beschrieben werden. Der vorliegende Artikel möchte jedoch eine andere Frage stellen: Nicht ob das BGE finanzierbar ist, sondern welche gesellschaftliche Vision ihm zugrunde liegt.

Befürworter des Modells suggerieren implizit, dass Arbeit aufgehört hat, sinnstiftend zu sein. Dies ist eine bemerkenswert pessimistische Annahme, die als Prämisse selten explizit gemacht wird. Wer Arbeit als bloße Notwendigkeit betrachtet, von der die Menschen befreit werden sollen, unterschlägt, dass sie für viele Menschen Identität, Gemeinschaft und Struktur bietet.

Es wäre ehrlicher, die eigentliche Frage zu stellen: Welche Arbeit wollen wir schützen, und welche lassen wir zu Recht verschwinden? Das BGE antwortet auf diese Frage nicht — es umgeht sie.`,
    translation: `The debate about the unconditional basic income (UBI) returns to public discussion with pleasing regularity — mostly when automation and job loss are once again described as imminent. The present article, however, wishes to pose a different question: not whether the UBI is financially viable, but what social vision underlies it.

Advocates of the model implicitly suggest that work has ceased to be meaningful. This is a remarkably pessimistic assumption that is rarely made explicit as a premise. Those who regard work as a mere necessity from which people are to be freed overlook the fact that for many people it provides identity, community, and structure.

It would be more honest to ask the real question: which work do we want to protect, and which do we rightly allow to disappear? The UBI does not answer this question — it sidesteps it.`,
  },

  'c1-reading-scientific': {
    title: 'Der Forschungsbericht',
    content: `Gegenstand der vorliegenden Untersuchung war die Wirksamkeit zweier unterschiedlicher Lernmethoden auf die Langzeitspeicherung von Vokabular in einer Fremdsprache. Die Stichprobe umfasste 240 Probanden im Alter von 18 bis 35 Jahren, die zufällig einer der beiden Versuchsgruppen zugewiesen wurden.

Gruppe A verwendete eine klassische Wiederholungsmethode (Karteikarten), Gruppe B eine kontextbasierte Methode (Lesen und Hören in der Zielsprache). Nach zwölf Wochen wurden beide Gruppen einem standardisierten Vokabeltest unterzogen.

Die Ergebnisse zeigen, dass Gruppe B im Mittel 23 % mehr Vokabeln korrekt abrufen konnte als Gruppe A. Daraus ergibt sich, dass kontextbasiertes Lernen bei gleichem Zeitaufwand zu signifikant besseren Ergebnissen führt. Infolgedessen empfiehlt sich eine Überarbeitung der bisher in vielen Schulen dominierenden Methodik. Die Generalisierbarkeit der Befunde sollte in einer größeren Folgestudie überprüft werden.`,
    translation: `The subject of the present investigation was the effectiveness of two different learning methods on the long-term retention of vocabulary in a foreign language. The sample comprised 240 subjects aged 18 to 35, who were randomly assigned to one of two experimental groups.

Group A used a classical repetition method (flashcards), Group B a context-based method (reading and listening in the target language). After twelve weeks both groups underwent a standardised vocabulary test.

The results show that Group B was able to correctly recall on average 23% more vocabulary items than Group A. It follows from this that context-based learning leads to significantly better results for the same time investment. As a result, a revision of the methodology currently dominant in many schools is recommended. The generalizability of the findings should be verified in a larger follow-up study.`,
  },

  'c1-reading-literary': {
    title: 'Zwischen den Zeilen',
    content: `Es gibt Erinnerungen, die sich keiner bestimmten Zeit zuordnen lassen — Bilder ohne Datum, Gefühle ohne Kontext. Sie tauchen auf, wenn man es nicht erwartet: im Geruch von gebranntem Holz, im Licht eines späten Nachmittags, in der Art, wie jemand die Hand hebt.

Meine Großmutter hält eine Tasse. Sie schaut nicht auf. Zwischen uns liegt eine Stille, die keine Antwort braucht. Das Fenster ist beschlagen; draußen fährt ein Zug vorbei, und für einen Augenblick ist alles stillgestellt wie in einer Fotografie: die Tasse, die Hand, der Zug, der verschwindet.

Ob diese Erinnerung wahr ist, weiß ich nicht. Was ich weiß: Sie ist wirklicher als vieles, was sich belegen ließe. Sprache versucht, sie festzuhalten — und scheitert, und versucht es erneut. Vielleicht ist das ihre eigentliche Aufgabe: nicht zu beschreiben, was war, sondern das Beschreiben selbst in Gang zu halten.`,
    translation: `There are memories that cannot be assigned to any particular time — images without dates, feelings without context. They surface when one least expects it: in the smell of burnt wood, in the light of a late afternoon, in the way someone raises their hand.

My grandmother holds a cup. She doesn't look up. Between us lies a silence that needs no answer. The window is misted over; outside a train passes by, and for a moment everything is stilled as in a photograph: the cup, the hand, the train that disappears.

Whether this memory is true, I do not know. What I know: it is more real than much that could be verified. Language tries to hold it — and fails, and tries again. Perhaps that is its real task: not to describe what was, but to keep the describing itself in motion.`,
  },

  'c1-reading-idiomatic': {
    title: 'Zwischen Amt und Stammtisch',
    content: `Der Vormittag gehörte dem Amt. Herr Lindner sprach mit dem Sachbearbeiter in einem gediegen förmlichen Deutsch, das er sich über Jahre angeeignet hatte: „Ich beziehe mich auf Ihr Schreiben vom 14. des Monats und möchte Ihnen mitteilen, dass die geforderten Unterlagen nunmehr vollständig vorliegen."

Der Nachmittag gehörte dem Markt. „Na, wie läuft's?", fragte die Händlerin, und Lindner grinste: „Ach, Bescheid weiß man nie — aber gut ist's." Er sprach hier ohne nachzudenken, ließ Endungen fallen, benutzte Wendungen, die er nie würde niederschreiben wollen.

Abends am Telefon traf er den Mittelton — weder Amt noch Stammtisch, sondern das entspannte Deutsch von Freunden, die sich kennen: präzise genug, um verstanden zu werden, locker genug, um nicht steif zu klingen. Drei Sprachen an einem Tag, dachte er — und alle drei Deutsch.`,
    translation: `The morning belonged to the office. Mr. Lindner spoke to the clerk in a solidly formal German he had acquired over years: "I refer to your letter of the 14th of the month and wish to inform you that the documents requested are now complete."

The afternoon belonged to the market. "So, how's it going?" asked the vendor, and Lindner grinned: "Ah, you never really know — but it's good." Here he spoke without thinking, dropped endings, used expressions he would never write down.

In the evening on the phone he found the middle register — neither office nor pub table, but the relaxed German of friends who know each other: precise enough to be understood, relaxed enough not to sound stiff. Three languages in one day, he thought — and all three German.`,
  },

  'c1-reading-rhetoric': {
    title: 'Die Rede',
    content: `Meine Damen und Herren, wir stehen an einem Scheideweg. Nicht die erste Generation, die so spricht — und doch: diesmal ist es wahr.

Wir haben geerbt, was wir nicht verdient haben. Wir haben verbraucht, was wir nicht ersetzen können. Wir haben beschlossen, was andere ausbaden müssen. Das sind keine Vorwürfe — das sind Tatsachen. Und Tatsachen fordern keine Empörung. Sie fordern Entscheidungen.

Was bleibt uns? Erstens: die Bereitschaft, unbequeme Wahrheiten auszusprechen. Zweitens: der Mut, kurzfristige Nachteile für langfristige Gewinne zu akzeptieren. Drittens — und das ist das Schwierigste — die Fähigkeit, miteinander zu reden, auch wenn wir verschiedene Antworten haben.

Wer meint, man könne Wandel durch Verweigerung aufhalten, der irrt. Die Frage ist nicht, ob sich etwas verändert. Die Frage ist, ob wir dabei die Regie behalten. Ich sage: Ja, wir können. Aber nur, wenn wir jetzt handeln.`,
    translation: `Ladies and gentlemen, we stand at a crossroads. Not the first generation to say so — and yet: this time it is true.

We have inherited what we did not earn. We have consumed what we cannot replace. We have decided what others must pay for. These are not accusations — they are facts. And facts do not call for outrage. They call for decisions.

What remains for us? First: the willingness to speak uncomfortable truths. Second: the courage to accept short-term disadvantages for long-term gains. Third — and this is the most difficult — the capacity to talk to each other, even when we have different answers.

Those who believe that change can be stopped by refusal are mistaken. The question is not whether something changes. The question is whether we retain control of the process. I say: yes, we can. But only if we act now.`,
  },

  'c1-reading-final': {
    title: 'Am Wendepunkt',
    content: `C1 ist kein Ziel. Es ist ein Wendepunkt.

Wer dieses Niveau erreicht hat, hat gelernt, in der deutschen Sprache zu denken — nicht nur zu übersetzen. Er hat gelernt, zwischen Registern zu wechseln, Nuancen zu spüren, Texte zu lesen, die keine Rücksicht auf Nichtmuttersprachler nehmen. Das ist kein kleines Ding.

Und doch: C1 ist auch das erste Niveau, auf dem deutlich wird, was noch fehlt. Die Idiome, die man nicht kennt. Die literarischen Anspielungen, die einem entgehen. Das Gefühl, dass Muttersprachler manchmal auf einer Ebene kommunizieren, die man versteht, aber noch nicht vollständig bewohnt.

C2 bedeutet, diese Lücke zu schließen — oder zumindest so weit, dass sie nicht mehr stört. Es bedeutet, mit der Sprache zu spielen, nicht nur sie zu benutzen. Das erfordert nicht mehr Grammatik. Es erfordert mehr Mut: den Mut, nicht mehr wie ein Lernender zu klingen, sondern wie jemand, der angekommen ist.`,
    translation: `C1 is not a destination. It is a turning point.

Those who have reached this level have learned to think in the German language — not merely to translate. They have learned to switch between registers, to sense nuances, to read texts that make no allowances for non-native speakers. That is no small thing.

And yet: C1 is also the first level at which it becomes clear what is still missing. The idioms one doesn't know. The literary allusions that pass one by. The feeling that native speakers sometimes communicate on a level one understands, but does not yet fully inhabit.

C2 means closing this gap — or at least far enough that it no longer interferes. It means playing with the language, not just using it. That requires no more grammar. It requires more courage: the courage to no longer sound like a learner, but like someone who has arrived.`,
  },
};

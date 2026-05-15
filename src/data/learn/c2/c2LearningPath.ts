import { c2Chapter01, c2Chapter02, c2Chapter03, c2Chapter04 } from './chapters01to04';
import { c2Chapter05, c2Chapter06, c2Chapter07, c2Chapter08 } from './chapters05to08';
import { c2Chapter09, c2Chapter10, c2Chapter11, c2Chapter12 } from './chapters09to12';
import { c2Chapter13, c2Chapter14, c2Chapter15, c2Chapter16 } from './chapters13to16';

export const C2_LEARNING_CHAPTERS = [
  c2Chapter01,
  c2Chapter02,
  c2Chapter03,
  c2Chapter04,
  c2Chapter05,
  c2Chapter06,
  c2Chapter07,
  c2Chapter08,
  c2Chapter09,
  c2Chapter10,
  c2Chapter11,
  c2Chapter12,
  c2Chapter13,
  c2Chapter14,
  c2Chapter15,
  c2Chapter16,
];

export const C2_STATIC_READINGS: Record<string, { title: string; content: string; translation: string }> = {
  'c2-reading-bridge': {
    title: 'Der Übergang',
    content: `Es gibt einen Moment, den man nicht vorhersagen kann: den Moment, in dem man aufhört, in einer Sprache zu sprechen, und anfängt, in ihr zu denken. Für manche kommt er in einem Gespräch, das plötzlich leichter wird als es sein sollte. Für andere beim Träumen — und das Erwachen bringt nicht Erleichterung, sondern Überraschung.

C1 ist die Sprache des Könnens. Man kann berichten, argumentieren, sich entschuldigen und erklären. Aber es bleibt ein feines Bewusstsein der Konstruiertheit: die kurze Pause vor dem Nebensatz, das mentale Abwägen zwischen zwei Synonymen, das Gefühl, Gedanken in Sprachkästen zu sortieren.

C2 ist etwas anderes. Es ist nicht mehr die Sprache, die man benutzt — es ist die Sprache, in der man existiert. Sätze entstehen, ohne dass man sie baut. Idiome kommen, ohne dass man sie sucht. Register wechseln, wie Gesichtsausdrücke wechseln: automatisch, situationsgebunden, mühelos.

Der Übergang ist kein Ziel, das man markieren kann. Er ist ein Zustand, den man plötzlich bemerkt — rückblickend.`,
    translation: `There is a moment one cannot predict: the moment one stops speaking in a language and begins thinking in it. For some it comes in a conversation that suddenly feels easier than it should. For others in dreaming — and the waking brings not relief, but surprise.

C1 is the language of capability. One can report, argue, apologize, and explain. But there remains a faint awareness of constructedness: the brief pause before the subordinate clause, the mental weighing of two synonyms, the feeling of sorting thoughts into language boxes.

C2 is something else. It is no longer the language one uses — it is the language in which one exists. Sentences arise without building them. Idioms come without searching for them. Registers shift as facial expressions shift: automatically, situation-dependent, effortlessly.

The transition is not a goal one can mark. It is a state one suddenly notices — in retrospect.`,
  },

  'c2-reading-register': {
    title: 'Vier Stimmen',
    content: `**I. Formell**
Die Kündigung des Arbeitsverhältnisses erfolgt mit sofortiger Wirkung. Wir bedauern, Ihnen mitteilen zu müssen, dass Ihre Leistungen den vertraglichen Anforderungen wiederholt nicht entsprochen haben. Wir stehen Ihnen für Rückfragen zur Verfügung.

**II. Informell (Freund)**
Also ich muss dir was sagen — ich hab heute meinen Job verloren. Ja, einfach so. Die haben mich rausgeschmissen, kannst du das glauben? Ich weiß gar nicht, was ich jetzt machen soll.

**III. Akademisch**
Der vorliegende Fall illustriert die asymmetrische Machtstruktur arbeitsrechtlicher Beziehungen. Die einseitige Auflösung des Beschäftigungsverhältnisses ohne angemessene Kommunikation stellt ein strukturelles Problem zeitgenössischer Arbeitsverhältnisse dar.

**IV. Kolloquial-emotional**
Ich bin raus! Fertig. Die haben mich einfach — pff — und tschüss. Kein Wort vorher, nix. Ich glaub, ich träum noch. Was für eine Katastrophe.

Vier Stimmen. Derselbe Sachverhalt. Diesel Wirklichkeit — vier Welten.`,
    translation: `**I. Formal**
The termination of the employment relationship takes effect immediately. We regret to inform you that your performance has repeatedly failed to meet contractual requirements. We are available for any questions.

**II. Informal (to a friend)**
So I need to tell you something — I lost my job today. Just like that. They kicked me out, can you believe it? I don't even know what to do now.

**III. Academic**
The present case illustrates the asymmetric power structure of employment law relationships. The unilateral dissolution of the employment relationship without adequate communication represents a structural problem of contemporary working conditions.

**IV. Colloquial-emotional**
I'm out! Done. They just — pff — and goodbye. Not a word beforehand, nothing. I think I'm still dreaming. What a disaster.

Four voices. The same set of facts. The same reality — four worlds.`,
  },

  'c2-reading-syntax': {
    title: 'Die Architektur des Satzes',
    content: `Kurz. Lang und mäandernd, mit Einschüben, die den Leser kurz ablenken — bevor der Hauptgedanke zurückkehrt. Wieder kurz.

So atmet ein gut geschriebener Text. Nicht durch Inhalt allein, sondern durch Rhythmus, Gewicht, Pause. Der deutsche Satz erlaubt Architektur, die im Englischen kaum möglich ist: die Klammer, die zwei Satzteile auseinanderhält und zwischen sich etwas aufbaut; das Vorfeld, das Bedeutung schon vor dem Verb kondensiert; die Parenthese — ein Gedanke im Gedanken — die Komplexität suggeriert, ohne den Fluss zu unterbrechen.

Was viele Lernende als Schwierigkeit erleben — dass Verben am Satzende stehen, dass Information weit auseinandergezogen wird — ist für den erfahrenen Leser Satzspannung. Man wartet. Man hält die Konstruktion im Kopf. Und wenn das Verb kommt, entlädt sich eine akkumulierte Bedeutung.

Kaum ein anderes Merkmal unterscheidet fortgeschrittenes Deutsch so deutlich wie der sichere Umgang mit dieser Spannungsarchitektur. Nicht nur korrekte Sätze zu bauen — sondern interessante.`,
    translation: `Short. Long and meandering, with insertions that briefly distract the reader — before the main thought returns. Short again.

That is how a well-written text breathes. Not through content alone, but through rhythm, weight, pause. The German sentence permits architecture hardly possible in English: the bracket that holds two parts apart and builds something between them; the front field that condenses meaning before the verb; the parenthesis — a thought within a thought — that suggests complexity without interrupting the flow.

What many learners experience as difficulty — that verbs stand at the end, that information is stretched far apart — is sentence tension for the experienced reader. One waits. One holds the construction in mind. And when the verb arrives, an accumulated meaning discharges.

Hardly any other feature distinguishes advanced German so clearly as confident handling of this tension architecture. Not merely to build correct sentences — but interesting ones.`,
  },

  'c2-reading-precision': {
    title: 'Das richtige Wort',
    content: `Es gibt Wörter, die man jahrelang falsch verwendet — nicht falsch im Sinne von ungrammatisch, sondern falsch im Sinne von ungenau. „Eigentlich" ist so ein Wort. Man sagt es und meint: etwas stimmt nicht ganz. Aber Muttersprachler hören auch: ich weiche zurück; ich widerspreche höflich; ich zweifle, ohne zu zweifeln.

„Halt" ist ähnlich. Im Bairischen ist es eine Partikel der Resignation oder Selbstverständlichkeit. Im Nordischen klingt es anders. Im Schriftlichen fehlt es oft ganz — nicht weil es dort nicht passt, sondern weil Schreibende vergessen, dass Sprache auch Haltung ist.

Dasselbe gilt für den Unterschied zwischen „bemerken" und „feststellen": Beide bedeuten, dass man etwas wahrnimmt — aber „feststellen" hat eine kognitive Gewissheit, die „bemerken" nicht hat. Man bemerkt eine Stimmungsveränderung; man stellt fest, dass die Rechnung falsch ist.

Das richtige Wort zu kennen ist C1. Das richtige Wort zu spüren ist C2.`,
    translation: `There are words one uses incorrectly for years — not incorrectly in the sense of ungrammatical, but incorrectly in the sense of imprecise. "Eigentlich" is one such word. You say it and mean: something is not quite right. But native speakers also hear: I am retreating; I am politely disagreeing; I am doubting without doubting.

"Halt" is similar. In Bavarian it is a particle of resignation or self-evidence. In Northern German it sounds different. In writing it is often absent entirely — not because it doesn't fit there, but because writers forget that language is also attitude.

The same applies to the difference between "bemerken" and "feststellen": both mean that one perceives something — but "feststellen" has a cognitive certainty that "bemerken" does not. One notices a change of mood; one establishes that the bill is wrong.

Knowing the right word is C1. Feeling the right word is C2.`,
  },

  'c2-reading-idiomatic': {
    title: 'Im übertragenen Sinne',
    content: `Die Sprache lebt im Bild. Wer sagt, eine Entscheidung stehe „auf der Kippe", denkt nicht an eine Kippbewegung. Wer „ins Fettnäpfchen tritt", sieht kein Fett. Diese Verknüpfungen sind so tief eingewurzelt, dass sie keine Metaphern mehr sind — sie sind Denken.

Interessant wird es, wo die Bilder noch sichtbar sind: wenn jemand sagt, ein Thema sei „vom Tisch", dann ist die Tischmetapher noch lebendig genug, um eine Folgefrage zu erlauben: Liegt es auf dem Boden? Wartet es auf einem anderen Tisch? In solchen Momenten spielt die Sprache mit sich selbst.

C2-Sprecher nutzen Idiome nicht nur korrekt — sie spielen mit ihnen. Sie kombinieren Metaphernfelder bewusst, dehnen Bilder aus, brechen Klischees um ihrer Wirkung willen. Das ist das eigentliche Zeichen von Meisterschaft: nicht, dass man idiomatisch korrekt ist, sondern dass man idiomatisch kreativ ist.

Der übertragene Sinn ist die Heimat der Sprache. Dort wohnt sie eigentlich.`,
    translation: `Language lives in the image. Those who say a decision is "on the brink" do not think of a tipping movement. Those who "step in the grease" see no grease. These connections are so deeply rooted that they are no longer metaphors — they are thought.

It becomes interesting where the images are still visible: when someone says a topic is "off the table," the table metaphor is still alive enough to allow a follow-up question: Is it on the floor? Waiting on another table? In such moments language plays with itself.

C2 speakers do not merely use idioms correctly — they play with them. They deliberately combine metaphorical fields, extend images, break clichés for effect. That is the true sign of mastery: not that one is idiomatically correct, but idiomatically creative.

The figurative sense is the true home of language. That is where it really lives.`,
  },

  'c2-reading-rhetoric': {
    title: 'Das Argument',
    content: `Meine Damen und Herren — man sagt, die Sprache sei das Haus des Seins. Ich möchte hinzufügen: sie ist auch das Haus der Macht.

Wer die Sprache beherrscht, beherrscht den Diskurs. Wer den Diskurs beherrscht, bestimmt, was sagbar ist — und was unsagbar bleibt. Das ist keine Verschwörungstheorie. Das ist Grammatik.

Zwar wird heute viel von Transparenz gesprochen; gleichwohl bleiben die Mechanismen, durch die Wirklichkeit sprachlich konstruiert wird, weitgehend unsichtbar. Insofern ist Sprachkritik keine akademische Spielerei, sondern eine politische Notwendigkeit.

Man könnte einwenden, nicht jeder sei ein Rhetoriker. Das stimmt. Aber jeder ist ein Sprachbenutzer — und jeder Sprachbenutzer ist täglich rhetorischen Strategien ausgesetzt. Sie zu erkennen ist der erste Schritt. Sie selbst anzuwenden, ohne damit zu manipulieren, sondern um zu überzeugen — das ist die Kunst.

Nicht Worte um ihrer selbst willen. Sondern Worte im Dienst der Wahrheit.`,
    translation: `Ladies and gentlemen — it is said that language is the house of being. I would add: it is also the house of power.

Those who master language master discourse. Those who master discourse determine what can be said — and what remains unsayable. That is not a conspiracy theory. That is grammar.

Much is said today about transparency; nonetheless, the mechanisms by which reality is constructed linguistically remain largely invisible. In this sense, language criticism is not academic play, but a political necessity.

One might object that not everyone is a rhetorician. True. But everyone is a language user — and every language user is daily exposed to rhetorical strategies. Recognizing them is the first step. Applying them oneself, not to manipulate, but to persuade — that is the art.

Not words for their own sake. But words in the service of truth.`,
  },

  'c2-reading-writing': {
    title: 'Das Feuilleton',
    content: `Man begegnet ihr auf Bahnsteigen. In Wartezimmern. Im Supermarkt, wenn die Schlange nicht vorankommt und jemand seufzt. Die Ungeduld — dieses kleine, alltägliche Tier — hat keine Lobby und keinen guten Ruf.

Dabei ist sie, genau betrachtet, eine Form von Aufmerksamkeit. Wer ungeduldig ist, weiß genau, was er will, und wann er es will. Er hat eine Vorstellung von der Zukunft — und die Gegenwart enttäuscht ihn. Das ist, in seiner Grundstruktur, nicht sehr weit von Sehnsucht entfernt.

Die Philosophen haben die Ungeduld meist schlecht behandelt. Spinoza predigt Gelassenheit; die Stoiker empfehlen Gleichmut; die östlichen Traditionen loben die Gegenwärtigkeit. Aber niemand hat je ein Loblied auf die Ungeduld geschrieben — obwohl ihr doch fast jede menschliche Leistung zu verdanken ist, die über das Nötige hinausgeht.

Vielleicht sollten wir das nachholen. Noch heute. Sofort.`,
    translation: `One encounters it on platforms. In waiting rooms. In the supermarket, when the queue doesn't move and someone sighs. Impatience — this small, everyday creature — has no lobby and no good reputation.

And yet, closely examined, it is a form of attention. Those who are impatient know exactly what they want, and when they want it. They have an image of the future — and the present disappoints them. That is, in its basic structure, not very far from longing.

The philosophers have mostly treated impatience poorly. Spinoza preaches composure; the Stoics recommend equanimity; the Eastern traditions praise presence. But no one has ever written a hymn to impatience — even though almost every human achievement that goes beyond the necessary is owed to it.

Perhaps we should make up for that. Today. Immediately.`,
  },

  'c2-reading-reformulation': {
    title: 'Dieselbe Sache, anders gesagt',
    content: `**Original (bürokratisch):**
Die Genehmigung zur Nutzung der beantragten Räumlichkeiten wurde seitens der zuständigen Behörde aufgrund fehlender Nachweise über die Einhaltung der brandschutzrechtlichen Vorschriften vorerst nicht erteilt.

**Reformulierung 1 (verständlich-formell):**
Die Behörde hat die Raumnutzung zunächst nicht genehmigt, weil die erforderlichen Brandschutznachweise fehlen.

**Reformulierung 2 (umgangssprachlich):**
Wir dürfen den Raum noch nicht benutzen — der Brandschutz ist nicht nachgewiesen, sagt das Amt.

**Reformulierung 3 (akademisch-analytisch):**
Die Nichterteilung der Genehmigung illustriert die strukturelle Abhängigkeit privater Raumnutzung von regulatorischer Compliance. Der fehlende Nachweis brandschutzrechtlicher Konformität fungiert hier als konditionierender Faktor.

Vier Versionen. Derselbe Inhalt. Die Wahl der Version ist keine neutrale Entscheidung — sie ist immer auch eine Entscheidung darüber, wer angesprochen wird, und wie.`,
    translation: `**Original (bureaucratic):**
The approval for use of the requested premises was not granted by the competent authority for the time being, due to missing evidence of compliance with fire safety regulations.

**Reformulation 1 (comprehensible-formal):**
The authority has not yet approved the use of the room because the required fire protection documentation is missing.

**Reformulation 2 (colloquial):**
We can't use the room yet — the fire safety isn't documented, says the authority.

**Reformulation 3 (academic-analytical):**
The non-granting of the permit illustrates the structural dependence of private space use on regulatory compliance. The missing proof of fire safety conformity functions here as a conditioning factor.

Four versions. The same content. The choice of version is not a neutral decision — it is always also a decision about who is being addressed, and how.`,
  },

  'c2-reading-academic': {
    title: 'Die Forschungslücke',
    content: `Die vorliegende Arbeit widmet sich der bislang nur unzureichend untersuchten Frage, inwieweit metakognitive Strategien die Entwicklung schriftsprachlicher Kompetenz in der Fremdsprache beeinflussen. Obwohl eine wachsende Zahl von Studien den Zusammenhang zwischen Selbstregulation und Lernerfolg belegt (vgl. u.a. Zimmermann 2002; Boekaerts 2011), mangelt es an empirischen Befunden, die diesen Zusammenhang spezifisch für das akademische Schreiben in einer L2-Umgebung untersuchen.

Der vorliegende Beitrag versteht sich als ein erster Schritt zur Schließung dieser Forschungslücke. Auf der Grundlage einer Längsschnittanalyse von 180 Studierenden über vier Semester hinweg wird die These vertreten, dass metakognitive Reflexionspraktiken — insbesondere Planung, Überwachung und Evaluation des eigenen Schreibprozesses — signifikante Prädiktoren für die Entwicklung argumentativer Schreibkompetenz darstellen.

Es ist nicht auszuschließen, dass weitere Variablen — darunter Sprachlernerfahrung, Schreibfrequenz und institutionelle Anforderungen — moderierende Effekte ausüben. Unter Vorbehalt lässt sich jedoch festhalten, dass metakognitive Interventionstechniken in der akademischen Schreibdidaktik erhebliches Potential besitzen.`,
    translation: `The present work addresses the thus-far insufficiently investigated question of the extent to which metacognitive strategies influence the development of written language competence in a foreign language. Although a growing number of studies document the relationship between self-regulation and learning success (cf. inter alia Zimmermann 2002; Boekaerts 2011), there is a lack of empirical findings that examine this relationship specifically for academic writing in an L2 environment.

The present contribution understands itself as a first step toward closing this research gap. On the basis of a longitudinal analysis of 180 students over four semesters, the thesis is advanced that metacognitive reflection practices — in particular planning, monitoring, and evaluation of one's own writing process — represent significant predictors for the development of argumentative writing competence.

It cannot be excluded that further variables — including foreign language learning experience, writing frequency, and institutional requirements — exert moderating effects. With reservation, however, it may be noted that metacognitive intervention techniques hold considerable potential in academic writing pedagogy.`,
  },

  'c2-reading-critical': {
    title: 'Der implizite Text',
    content: `Das bedingungslose Grundeinkommen, so der Tenor vieler Befürworter, löse das Problem der Arbeit. Diese Formulierung trägt bereits in sich, was sie zu sagen vermeidet: die Annahme, dass Arbeit ein Problem ist — und dass Probleme durch Geld gelöst werden.

Hinter dem scheinbar neutralen Verwaltungsbegriff „Grundeinkommen" verbirgt sich eine normative Vision, die selten explizit gemacht wird. Wer Einkommen vom Arbeiten entkoppelt, entscheidet über das Verhältnis von Leistung und Würde — und impliziert, dass letztere keiner ersteren bedürfe.

Ob das stimmt, ist eine philosophische Frage. Die entscheidendere Frage, die der Text nicht stellt, lautet: Wer definiert eigentlich, was zählt? Wessen Tätigkeiten werden entlohnt, wessen nicht — und warum?

Das Grundeinkommen als Antwort setzt eine Diagnose voraus, die es nicht liefert. Es beantwortet eine Frage, die es nicht stellt. Und es verschweigt die Interessen, die hinter dieser Nicht-Fragestellung stehen.`,
    translation: `The unconditional basic income, according to many advocates, solves the problem of work. This formulation already contains within it what it avoids saying: the assumption that work is a problem — and that problems are solved with money.

Behind the apparently neutral administrative term "basic income" lies a normative vision that is rarely made explicit. Those who decouple income from working decide about the relationship between performance and dignity — and imply that the latter requires none of the former.

Whether that is true is a philosophical question. The more decisive question, which the text does not pose, is: who actually defines what counts? Whose activities are remunerated, whose are not — and why?

The basic income as an answer presupposes a diagnosis it does not provide. It answers a question it does not pose. And it conceals the interests that stand behind this non-question.`,
  },

  'c2-reading-listening': {
    title: 'Die Stimme',
    content: `[Transkript — authentisches, unbearbeitetes Gespräch]

A: Also ich find das eigentlich total — na ja, sagen wir mal — ich weiß auch nicht genau wie ich's formulieren soll — interessant? In dem Sinne, dass — also ich hab ja früher gedacht, Sprache ist einfach n Werkzeug, ne. Man nimmt's, man benutzt's, fertig.

B: Ja, genau das —

A: Aber jetzt — ich mein, nach so vielen Jahren — also ich merk wirklich, dass die Sprache auch zurückwirkt. Nicht nur, dass ich mich ausdrücke, sondern dass ich auch anfange anders zu denken. Und das ist für mich — pff — das ist irgendwie erschreckend, ja? Oder — nein, eigentlich nicht erschreckend —

B: Faszinierend.

A: Genau! Faszinierend. Weil man dann — na ja — fragt sich dann, wer denkt da eigentlich? Der Mensch? Oder die Sprache durch den Menschen?

[Anmerkung: Das Transkript enthält typische Merkmale spontaner Sprache: Abbrüche, Neuansätze, Suchpausen, Partikel.]`,
    translation: `[Transcript — authentic, unedited conversation]

A: So I find that actually totally — well, let's say — I don't really know how to put it — interesting? In the sense that — so I used to think, language is just a tool, right. You take it, you use it, done.

B: Yes, exactly that —

A: But now — I mean, after so many years — so I really notice that language feeds back. Not just that I express myself, but that I'm starting to think differently too. And for me that's — pff — that's somehow scary, right? Or — no, actually not scary —

B: Fascinating.

A: Exactly! Fascinating. Because then you — well — then you ask yourself, who's actually thinking here? The person? Or the language through the person?

[Note: The transcript contains typical features of spontaneous speech: breaks, restarts, search pauses, particles.]`,
  },

  'c2-reading-speaking': {
    title: 'Das Podium',
    content: `[Debattenprotokoll — Podiumsdiskussion zum Thema „Künstliche Intelligenz und die Zukunft der Bildung"]

Moderatorin: Herr Prof. Weiss, Sie haben behauptet, KI werde den Unterricht demokratisieren. Frau Dr. Braun widerspricht. Bitte, Herr Professor.

Weiss: Ich möchte zunächst klarstellen — falls das missverstanden wurde — dass ich nicht behaupte, KI ersetze Lehrkräfte. Das wäre eine grobe Vereinfachung meiner These. Was ich sage: individuelle Lernwege, die bisher nur privilegierten Schülerinnen und Schülern offenstanden, werden durch adaptive Systeme breiter zugänglich.

Braun: Darf ich kurz einhaken? Das setzt voraus, dass Zugang zu Technologie gleich verteilt ist. Was er nicht ist. Insofern würde ich sagen —

Weiss: Moment, lassen Sie mich —

Braun: — dass Ihr Argument die Prämisse voraussetzt, die es beweisen sollte.

Weiss: Das ist ein fairer Einwand. Ich konzediere, dass die Infrastrukturlücke real ist. Aber das spricht gegen unzureichende Investitionen, nicht gegen das Instrument an sich.

[Anmerkung: Das Protokoll zeigt Unterbrechen, Konzedieren, Klarstellen und Neuformulieren als Debatten-Strategien.]`,
    translation: `[Debate transcript — panel discussion on "Artificial Intelligence and the Future of Education"]

Moderator: Prof. Weiss, you claimed AI will democratize education. Dr. Braun disagrees. Please, Professor.

Weiss: I would first like to clarify — in case this was misunderstood — that I am not claiming AI replaces teachers. That would be a crude simplification of my thesis. What I say is: individual learning pathways, previously only open to privileged students, become more broadly accessible through adaptive systems.

Braun: May I briefly interject? That presupposes that access to technology is evenly distributed. Which it is not. In this respect I would say —

Weiss: A moment, let me —

Braun: — that your argument presupposes the premise it was supposed to prove.

Weiss: That is a fair objection. I concede that the infrastructure gap is real. But that argues against insufficient investment, not against the instrument itself.

[Note: The transcript shows interrupting, conceding, clarifying and reformulating as debate strategies.]`,
  },

  'c2-reading-cultural': {
    title: 'Was man so sagt',
    content: `„Das ist doch nicht so schlimm", sagt Frau Gerber, und meint: Ich erwarte, dass du aufhörst zu klagen. Ihr Nachbar versteht das auch so. Er nickt und wechselt das Thema.

„Wir müssen das mal besprechen", schreibt der Chef per E-Mail, ohne Termin. Im Deutschen Unternehmenskontext bedeutet das oft: Es gibt ein Problem, das ich noch nicht benennen will. Die Sekretärin liest die E-Mail und bucht vorsorglich keine Besprechungsräume — sie weiß, dass nichts geplant wird.

„Eigentlich ganz gut", antwortet jemand auf die Frage, wie es ihm geht. Eigentlich. Das Wort trägt eine ganze Wolke von Vorbehalten. Gut, aber nicht wirklich gut. Gut, obwohl es Gründe gäbe, nicht gut zu sein.

Sprache ist nie nur Inhalt. Sie ist Beziehungsgestaltung. Wer das versteht, versteht mehr als Grammatik — er versteht, was zwischen Menschen wirklich passiert, wenn sie reden.`,
    translation: `"That's not so bad," says Mrs. Gerber, and means: I expect you to stop complaining. Her neighbour understands it that way too. He nods and changes the subject.

"We need to discuss that sometime," the boss writes by email, without a date. In the German corporate context this often means: there is a problem I don't want to name yet. The secretary reads the email and cautiously doesn't book conference rooms — she knows nothing is being planned.

"Actually quite good," someone answers when asked how they are. Actually. The word carries a whole cloud of reservations. Good, but not really good. Good, although there would be reasons not to be good.

Language is never just content. It is relationship management. Those who understand that understand more than grammar — they understand what really happens between people when they speak.`,
  },

  'c2-reading-specialized': {
    title: 'Der Vertrag',
    content: `§ 7 Haftungsausschluss

Der Anbieter haftet nicht für mittelbare Schäden, Folgeschäden oder entgangenen Gewinn, es sei denn, diese beruhen auf vorsätzlichem oder grob fahrlässigem Handeln des Anbieters oder seiner Erfüllungsgehilfen. Die Haftung für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit bleibt unberührt.

[Kommentar für Lernende]

Dieser Paragraph enthält mehrere typische Merkmale juristischer Sprache: die Doppelverneinung als Einschränkung („nicht… es sei denn"), die Passivkonstruktion zur Neutralisierung von Verantwortung, und die Substantivierung zur Verdichtung (Verletzung des Lebens statt „wenn das Leben verletzt wird"). Das abschließende „bleibt unberührt" ist eine Standardformulierung, die bedeutet: dieser Punkt wird durch die vorige Einschränkung nicht betroffen.

Das Verstehen juristischer Texte erfordert weniger Rechtskenntnis als die Fähigkeit, komprimierte, mehrfach eingeschränkte Aussagen sorgfältig zu lesen — und die logische Struktur hinter der Sprache freizulegen.`,
    translation: `§ 7 Limitation of Liability

The provider is not liable for indirect damages, consequential damages, or lost profits, unless these are based on intentional or grossly negligent conduct by the provider or its vicarious agents. Liability for damages arising from injury to life, body, or health remains unaffected.

[Comment for learners]

This paragraph contains several typical features of legal language: the double negation as a restriction ("not… unless"), the passive construction to neutralize responsibility, and nominalization for condensation (injury to life instead of "when life is injured"). The closing "remains unaffected" is a standard formula meaning: this point is not affected by the preceding restriction.

Understanding legal texts requires less legal knowledge than the ability to read carefully compressed, multiply-restricted statements — and to uncover the logical structure behind the language.`,
  },

  'c2-reading-errors': {
    title: 'Die Fehleranalyse',
    content: `[Original — fortgeschrittener Lerner, Englisch L1]
„Die Regierung hat beschlossen, die Steuer zu erhöhen, obwohl viele Menschen dagegen protestierten. Dies hat verursacht, dass viele Bürger sehr wütend wurden und auf die Straße gingen."

[Kommentar des Muttersprachlers]
„Dies hat verursacht, dass" — ist ein Anglizismus (calque von „this caused that/people to"). Im Deutschen: „Dies führte dazu, dass" oder „Infolgedessen wurden viele Bürger…". Das Verb „verursachen" ist im Deutschen transitiv und erfordert ein direktes Objekt (Schmerzen verursachen, einen Unfall verursachen) — es leitet keine dass-Sätze ein.

[Korrektur]
„Die Regierung hat trotz breiten Protests beschlossen, die Steuer zu erhöhen. Infolgedessen gingen viele wütende Bürgerinnen und Bürger auf die Straße."

[Lernstrategie]
Interferenzfehler entstehen dort, wo Strukturen oberflächlich ähnlich aussehen, aber unterschiedlich funktionieren. Der sicherste Schutz: authentischen deutschen Input lesen — und fehlende Konstruktionen bewusst nachverfolgen.`,
    translation: `[Original — advanced learner, English L1]
"The government decided to raise the tax, although many people protested against it. This caused many citizens to become very angry and to take to the streets."

[Native speaker commentary]
"Dies hat verursacht, dass" — is a calque from English. In German: "Dies führte dazu, dass" or "Infolgedessen wurden viele Bürger…". The verb "verursachen" is transitive in German and requires a direct object (to cause pain, to cause an accident) — it does not introduce dass-clauses.

[Correction]
"Die Regierung hat trotz breiten Protests beschlossen, die Steuer zu erhöhen. Infolgedessen gingen viele wütende Bürgerinnen und Bürger auf die Straße."

[Learning strategy]
Interference errors arise where structures look superficially similar but function differently. The safest protection: read authentic German input — and consciously track missing constructions.`,
  },

  'c2-reading-final': {
    title: 'Am Ende — und weiter',
    content: `Was bedeutet es, eine Sprache zu beherrschen? Die Frage klingt einfach. Die Antwort ist es nicht.

Beherrschen suggeriert Kontrolle — als wäre Sprache ein Werkzeug, das man fest in der Hand hält. Aber Sprache ist keine Hand voll. Sie ist ein Fluss, und man lernt, in ihm zu schwimmen. Man beherrscht keinen Fluss. Man bewegt sich in ihm.

C2 ist der Punkt, an dem das Schwimmen aufhört, wie Schwimmen zu fühlen. Es fühlt sich an wie Gehen. Natürlich, unhinterfragt, verlässlich. Man denkt nicht mehr an die Technik — man denkt einfach.

Und dann beginnt das Eigentliche. Denn jetzt, da das Werkzeug aus dem Weg ist, da die Struktur nicht mehr stört, da man nicht mehr übersetzt — jetzt kann man wirklich sagen, was man meint. Jetzt wird Sprache zu dem, was sie immer hätte sein sollen: nicht das Ziel, sondern der Weg.

Es gibt kein C3. Es gibt nur: weitermachen. Lesen. Hören. Sprechen. Schreiben. In einem Fluss, der nie aufhört.`,
    translation: `What does it mean to master a language? The question sounds simple. The answer is not.

To master suggests control — as if language were a tool held firmly in the hand. But language is not a handful. It is a river, and one learns to swim in it. One does not master a river. One moves in it.

C2 is the point at which the swimming stops feeling like swimming. It feels like walking. Natural, unquestioned, reliable. One no longer thinks about the technique — one simply thinks.

And then the real thing begins. Because now, with the tool out of the way, with the structure no longer interfering, with no more translating — now one can truly say what one means. Now language becomes what it always should have been: not the goal, but the path.

There is no C3. There is only: continuing. Reading. Listening. Speaking. Writing. In a river that never stops.`,
  },
};

import { GrammarTopic } from '../../../types/grammar';
import { createB2Topic } from './b2GrammarHelpers';

/**
 * Pronominaladverbien — the half of the topic B1 could not reach.
 *
 * `b1-da-wo-compounds` already teaches the part every learner meets first: the
 * Sache/Person split, the -r- before a vowel, and the da-form as a placeholder
 * for a dass-clause. That topic is good and stays exactly as it is.
 *
 * Four things it deliberately leaves out, because none of them are B1:
 *
 *  1. Which prepositions form no da-word at all. „dawegen" and „datrotz" are
 *     the most confident wrong answers a B1 learner produces, and the reason is
 *     never taught: Genitiv prepositions are outside the system, and the
 *     -dessen / -halb series (deswegen, trotzdem, stattdessen, währenddessen)
 *     is what fills the gap.
 *  2. The hier- series. Every Kündigung, Vertrag and Bericht opens with
 *     hiermit or hierfür, and it takes no -r- — hierauf, not hierrauf.
 *  3. The homonyms. damit is also a Konjunktion, darum also a Konnektor, dabei
 *     also concessive, dazu also „außerdem". Four words the learner already
 *     „knows" that mean something else half the time.
 *  4. wo(r)- as a relative pronoun — alles, worüber wir gesprochen haben. Zero
 *     coverage anywhere in the repo before this file.
 *
 * Points 1–3 are one topic (the system), point 4 is its own (the relative
 * clause), because they are used at different moments in a sentence.
 *
 * German-only per R3, explanation prose calibrated to B1, sentences under 22
 * words. Example sentences stay at B2.
 */
export const b2GrammarPart9: GrammarTopic[] = [
  createB2Topic({
    id: 'b2-pronominaladverbien-system',
    category: 'Pronouns',
    title: 'Pronominaladverbien: das ganze System',
    shortDescription:
      'dafür, davor, dazu, darüber, darin, damit · wofür, wovor, wozu, worüber, worin, womit — und die Lücken, die deswegen, trotzdem und hiermit füllen.',
    whyItMatters:
      'Auf B2 reicht darauf und damit nicht mehr. In Berichten, Mails und Diskussionen entscheidet die Wahl zwischen darüber, hierüber und deswegen über den Ton.',
    difficulty: 'hard',
    estimatedMinutes: 34,
    prerequisites: ['b1-da-wo-compounds', 'b1-verbs-with-prepositions-depth'],
    tags: ['pronominaladverbien', 'da-formen', 'wo-formen', 'hier-formen', 'verweiswörter'],
    lesson: {
      overview:
        'Ein Pronominaladverb ersetzt eine Präposition plus ein Nomen. Auf B1 haben Sie darauf, damit und worüber gelernt. Jetzt geht es um die Lücken im System und um die Wörter, die diese Lücken füllen.',
      coreRule:
        'Fast alle Präpositionen mit Akkusativ oder Dativ bilden eine da-Form. Präpositionen mit Genitiv bilden keine. Für sie steht die Reihe deswegen, trotzdem, stattdessen, währenddessen.',
      detailedExplanation: [
        'DIE KURZE WIEDERHOLUNG. Ein Pronominaladverb ersetzt Präposition plus Nomen: „mit dem Vertrag" wird „damit".',
        'Das gilt nur für Sachen, Ideen und ganze Aussagen. Personen bekommen nie eine solche Form.',
        'Beginnt die Präposition mit einem Vokal, kommt ein -r- dazu: darauf, daran, darin, darüber.',
        'Beginnt sie mit einem Konsonanten, bleibt die Form kurz: damit, davon, dafür, dazu, dabei.',
        'WELCHE PRÄPOSITIONEN MITMACHEN. Fast alle Präpositionen mit Akkusativ oder Dativ bilden eine da-Form.',
        'Dazu gehören auch die lokalen: darunter, dahinter, daneben, dazwischen, davor, dagegen, dadurch.',
        'DIE ERSTE LÜCKE: PRÄPOSITIONEN MIT GENITIV. wegen, trotz, während und statt bilden keine da-Form.',
        'Formen wie „dawegen" oder „datrotz" gibt es nicht. Sie sind der häufigste Fehler auf diesem Niveau.',
        'Stattdessen gibt es eine eigene Reihe: deswegen, deshalb, trotzdem, stattdessen, währenddessen.',
        'Diese Wörter sind Konnektoren. Sie stehen meist am Satzanfang, und danach folgt sofort das Verb.',
        'Beispiel: „Der Zug fiel aus. Deswegen kamen wir zu spät." Nicht: „Dawegen kamen wir zu spät."',
        'DIE ZWEITE LÜCKE: OHNE, AUSSER, AB, BIS. Auch diese vier bilden keine da-Form.',
        'Hier wiederholt man das Nomen oder nimmt „ohne das", „außer diesem Punkt", „bis dahin".',
        'seit ist die Ausnahme in dieser Gruppe. Es hat eine feste Form: seitdem.',
        'gegenüber hat ebenfalls eine feste Form: demgegenüber. Sie zeigt einen Gegensatz und steht vorn.',
        'ZWEI RICHTUNGEN. Ein Pronominaladverb kann zurückzeigen oder nach vorn zeigen.',
        'Zurück: „Der Preis ist hoch. Darüber haben wir lange gesprochen."',
        'Nach vorn: „Wir haben lange darüber gesprochen, ob der Preis noch passt."',
        'Im zweiten Fall ist es ein Platzhalter. Das Verb braucht seine Präposition, aber es folgt ein ganzer Satz.',
        'Auf B2 ist dieser Platzhalter der wichtigere Fall. Er hält lange Sätze zusammen.',
        'DAS VORFELD. Ein Pronominaladverb steht sehr oft an Position eins, direkt vor dem Verb.',
        '„Darauf komme ich gleich zurück." So knüpft der Satz an das an, was vorher stand.',
        'Das ist kein Stilfehler, sondern ein Mittel für den Textzusammenhang. Nutzen Sie es in Berichten.',
        'DIE HIER-REIHE. Im formellen und schriftlichen Deutsch gibt es eine zweite Reihe.',
        'Sie lautet: hiermit, hierfür, hierzu, hierbei, hierauf, hierüber, hiervon, hierdurch, hiergegen.',
        'Bei hier- kommt nie ein -r- dazu. Es heißt hierauf und hierin, nicht „hierrauf" oder „hierrin".',
        'hier- zeigt auf etwas, das gerade genannt wurde und noch nah ist. da- ist neutraler.',
        'In Kündigungen, Verträgen und Berichten ist hier- fast der Normalfall: „Hiermit kündige ich den Vertrag."',
        'Im Gespräch klingt hier- steif. Dort bleibt da- die normale Wahl.',
        'DIE FALSCHEN FREUNDE. Vier da-Wörter haben eine zweite Bedeutung als Konnektor.',
        'damit ist Pronominaladverb („mit der Sache") und Konjunktion („zu diesem Zweck").',
        'Der Test ist einfach: Folgt ein Nebensatz mit Verb am Ende? Dann ist es die Konjunktion.',
        '„Ich fahre morgen damit zur Messe." Hier zeigt damit auf das Auto zurück.',
        '„Ich fahre früher los, damit ich pünktlich ankomme." Hier nennt damit den Zweck.',
        'darum heißt „um die Sache" und auch „deshalb": „Darum haben wir das Projekt gestoppt."',
        'dabei heißt „bei der Sache" und im Gespräch oft „obwohl das so ist".',
        '„Er kritisiert den Plan, dabei kennt er ihn kaum." Hier bedeutet dabei: obwohl.',
        'dazu heißt „zu der Sache" und auch „außerdem": „Das Zimmer ist klein, dazu noch laut."',
        'GESPROCHEN ODER GESCHRIEBEN. Im Norden hört man die getrennte Form: „Da weiß ich nichts von."',
        'Auch „für was" statt „wofür" ist verbreitet. Beides gehört nicht in einen Prüfungstext.',
        'Schreiben Sie immer die feste Form: wofür, wovon, womit, davon, damit.',
      ],
      structurePatterns: [
        'Sache: Präposition + Nomen → da(r)- · mit dem Vertrag → damit',
        'Person: Präposition + Pronomen · mit dem Kollegen → mit ihm',
        'Vokal am Anfang → -r- · auf → darauf · in → darin · über → darüber',
        'Konsonant am Anfang → kein -r- · mit → damit · von → davon · zu → dazu',
        'Genitivpräposition → eigene Reihe · wegen → deswegen · trotz → trotzdem',
        'während → währenddessen · statt → stattdessen · seit → seitdem',
        'gegenüber → demgegenüber',
        'Keine Form: ohne, außer, ab, bis → Nomen wiederholen',
        'Platzhalter + Nebensatz: Wir rechnen damit, dass die Kosten steigen.',
        'Platzhalter + zu-Infinitiv: Wir denken daran, das Angebot zu prüfen.',
        'Vorfeld: Darauf komme ich gleich zurück.',
        'Formell und schriftlich: hiermit, hierfür, hierzu, hierbei, hierauf, hierüber',
        'Bei hier- nie ein -r-: hierauf, hierin, hierüber',
      ],
      memoryTips: [
        'Erst fragen: Sache oder Person? Danach: Vokal oder Konsonant?',
        'Präpositionen mit Genitiv bilden nie eine da-Form.',
        'Merken Sie sich die vier als Reihe: deswegen, trotzdem, stattdessen, währenddessen.',
        'hier- ist die formelle Reihe und bekommt nie ein -r-.',
        'Folgt ein Nebensatz mit Verb am Ende, ist damit die Konjunktion.',
        'Ein Pronominaladverb im Vorfeld verbindet den Satz mit dem Satz davor.',
        '„Für was" und „da … von" bleiben in der gesprochenen Sprache.',
      ],
      commonMistakes: [
        {
          mistake: 'Dawegen habe ich den Termin abgesagt.',
          whyWrong: 'Präpositionen mit Genitiv bilden keine da-Form.',
          correctForm: 'Deswegen habe ich den Termin abgesagt.',
        },
        {
          mistake: 'Datrotz ist das Ergebnis besser als erwartet.',
          whyWrong: 'Auch trotz steht außerhalb dieses Systems.',
          correctForm: 'Trotzdem ist das Ergebnis besser als erwartet.',
        },
        {
          mistake: 'Dastatt nehmen wir das günstigere Angebot.',
          whyWrong: 'statt hat eine eigene Form auf -dessen.',
          correctForm: 'Stattdessen nehmen wir das günstigere Angebot.',
        },
        {
          mistake: 'Ich komme daohne aus.',
          whyWrong: 'ohne bildet keine da-Form; man wiederholt das Nomen.',
          correctForm: 'Ich komme ohne das Gerät aus.',
        },
        {
          mistake: 'Hierrauf gehe ich im zweiten Teil ein.',
          whyWrong: 'Bei hier- kommt nie ein -r- dazu.',
          correctForm: 'Hierauf gehe ich im zweiten Teil ein.',
        },
        {
          mistake: 'Dagegenüber steht ein deutlich höherer Preis.',
          whyWrong: 'Die feste Form lautet demgegenüber.',
          correctForm: 'Demgegenüber steht ein deutlich höherer Preis.',
        },
        {
          mistake: 'Wir rechnen, dass die Kosten steigen.',
          whyWrong: 'rechnen mit braucht den Platzhalter damit.',
          correctForm: 'Wir rechnen damit, dass die Kosten steigen.',
        },
        {
          mistake: 'Für was brauchen Sie das Formular?',
          whyWrong: 'Das ist gesprochene Sprache; geschrieben steht wofür.',
          correctForm: 'Wofür brauchen Sie das Formular?',
        },
        {
          mistake: 'Da habe ich nichts von gewusst.',
          whyWrong: 'Die getrennte Form ist regional und gesprochen.',
          correctForm: 'Davon habe ich nichts gewusst.',
        },
        {
          mistake: 'Ich verlasse mich darauf. (gemeint ist der Kollege)',
          whyWrong: 'Für Personen nimmt man die Präposition plus Pronomen.',
          correctForm: 'Ich verlasse mich auf ihn.',
        },
      ],
      examples: [
        {
          german: 'Wir haben lange darüber gesprochen, ob der Preis noch angemessen ist.',
          english: 'darüber kündigt den Nebensatz an.',
          breakdown: 'sprechen über → darüber als Platzhalter.',
        },
        {
          german: 'Darauf komme ich im zweiten Teil des Berichts zurück.',
          english: 'Das Pronominaladverb steht im Vorfeld.',
          breakdown: 'Es verbindet den Satz mit dem Satz davor.',
        },
        {
          german: 'Der Zug fiel aus. Deswegen haben wir den Termin verschoben.',
          english: 'wegen bildet keine da-Form.',
          breakdown: 'wegen → deswegen.',
        },
        {
          german: 'Die Kosten sind gestiegen. Trotzdem bleibt das Projekt im Zeitplan.',
          english: 'trotz bildet keine da-Form.',
          breakdown: 'trotz → trotzdem.',
        },
        {
          german: 'Das Angebot war zu teuer. Stattdessen haben wir intern geplant.',
          english: 'statt bildet keine da-Form.',
          breakdown: 'statt → stattdessen.',
        },
        {
          german: 'Die Sitzung lief noch. Währenddessen hat die Kollegin die Mails beantwortet.',
          english: 'während bildet keine da-Form.',
          breakdown: 'während → währenddessen.',
        },
        {
          german: 'Die Anlage wurde repariert. Seitdem läuft sie ohne Störung.',
          english: 'seit hat eine eigene feste Form.',
          breakdown: 'seit → seitdem.',
        },
        {
          german: 'Hiermit kündige ich meinen Vertrag zum 31. März.',
          english: 'hier- ist die formelle Reihe.',
          breakdown: 'Typisch für Briefe und Verträge.',
        },
        {
          german: 'Hierfür benötigen wir noch eine Unterschrift der Abteilungsleitung.',
          english: 'für → hierfür, ohne -r-.',
          breakdown: 'Formeller als dafür.',
        },
        {
          german: 'Hierauf gehe ich im nächsten Abschnitt genauer ein.',
          english: 'auf → hierauf, trotz Vokal kein -r-.',
          breakdown: 'Nur die da-Reihe bekommt das -r-.',
        },
        {
          german: 'Ich fahre morgen damit zur Messe nach Frankfurt.',
          english: 'damit als Verweis: mit dem Auto.',
          breakdown: 'Kein Nebensatz dahinter.',
        },
        {
          german: 'Ich fahre früher los, damit ich pünktlich am Stand bin.',
          english: 'damit als Konjunktion: zu diesem Zweck.',
          breakdown: 'Verb am Ende zeigt den Nebensatz.',
        },
        {
          german: 'Er kritisiert den Plan, dabei kennt er die Zahlen kaum.',
          english: 'dabei heißt hier: obwohl das so ist.',
          breakdown: 'Zweite Bedeutung im Gespräch.',
        },
        {
          german: 'Das Zimmer ist klein, dazu ist es auch noch laut.',
          english: 'dazu heißt hier: außerdem.',
          breakdown: 'Kein Verweis auf eine Sache.',
        },
        {
          german: 'Die Zahlen stimmten nicht. Darum haben wir das Projekt gestoppt.',
          english: 'darum heißt hier: deshalb.',
          breakdown: 'Konnektor, nicht Pronominaladverb.',
        },
        {
          german: 'Ich verlasse mich auf ihn und nicht auf den Zufall.',
          english: 'Personen bekommen nie eine da-Form.',
          breakdown: 'auf ihn statt darauf.',
        },
        {
          german: 'Demgegenüber steht ein deutlich höherer Preis pro Stück.',
          english: 'gegenüber → demgegenüber.',
          breakdown: 'Zeigt einen Gegensatz und steht vorn.',
        },
        {
          german: 'Wovon hängt die Entscheidung am Ende eigentlich ab?',
          english: 'abhängen von → wovon.',
          breakdown: 'Frage nach einer Sache.',
        },
        {
          german: 'Davon habe ich bis heute nichts gewusst.',
          english: 'Die feste Form gehört in die Schriftsprache.',
          breakdown: 'Nicht: Da habe ich nichts von gewusst.',
        },
        {
          german: 'Wir denken daran, das Angebot noch einmal zu prüfen.',
          english: 'daran kündigt den zu-Infinitiv an.',
          breakdown: 'denken an → daran.',
        },
      ],
      comparisons: [
        {
          concept: 'da- oder hier-?',
          explanation:
            'da- ist die normale Wahl im Alltag und im Gespräch. hier- klingt formell und schriftlich: hiermit, hierfür, hierzu, hierbei. In Verträgen, Kündigungen und Berichten ist hier- fast der Normalfall. Im Gespräch wirkt es steif. Wichtig: hier- bekommt nie ein -r-.',
        },
        {
          concept: 'damit als Verweis oder als Konjunktion?',
          explanation:
            'Folgt ein Nebensatz mit Verb am Ende, ist damit eine Konjunktion mit dem Sinn „zu diesem Zweck". Sonst zeigt damit auf eine Sache zurück. Vergleichen Sie: „Ich fahre damit." und „Ich fahre früher, damit ich pünktlich bin."',
        },
        {
          concept: 'Warum gibt es „dawegen" nicht?',
          explanation:
            'Präpositionen mit Genitiv stehen außerhalb dieses Systems. Für sie gibt es eine eigene Reihe: deswegen, deshalb, trotzdem, stattdessen, währenddessen. Diese Wörter sind Konnektoren und stehen meist am Satzanfang, direkt vor dem Verb.',
        },
        {
          concept: 'Vorfeld oder Mittelfeld?',
          explanation:
            'Beides ist grammatisch richtig. Im Vorfeld verbindet das Pronominaladverb den Satz mit dem, was vorher stand: „Darauf komme ich gleich zurück." Im Mittelfeld klingt der Satz neutraler: „Ich komme gleich darauf zurück."',
        },
        {
          concept: 'Geschrieben oder gesprochen?',
          explanation:
            'Geschrieben gilt immer die feste Form: davon, wofür, womit. Gesprochen hört man „da … von" und „für was", besonders im Norden. In einer Prüfung und in jedem Text zählt nur die feste Form.',
        },
      ],
      quickSummary: [
        'Ein Pronominaladverb ersetzt Präposition plus Nomen — nur bei Sachen.',
        'Vokal am Anfang: -r- dazu. Konsonant: kein -r-.',
        'Präpositionen mit Genitiv bilden keine da-Form.',
        'Für sie steht die Reihe deswegen, trotzdem, stattdessen, währenddessen.',
        'seit wird zu seitdem, gegenüber wird zu demgegenüber.',
        'ohne, außer, ab und bis bilden gar keine Form.',
        'hier- ist die formelle Reihe und bekommt nie ein -r-.',
        'damit, darum, dabei und dazu haben eine zweite Bedeutung als Konnektor.',
        'Ein Nebensatz mit Verb am Ende zeigt: damit ist Konjunktion.',
        'Im Vorfeld verbindet das Pronominaladverb zwei Sätze.',
      ],
    },
    practice: {
      quickChecks: [
        {
          question: 'Welche Gruppe von Präpositionen bildet keine da-Form?',
          answer: 'Die Präpositionen mit Genitiv: wegen, trotz, während, statt.',
          explanation: 'Für sie gibt es deswegen, trotzdem, währenddessen, stattdessen.',
        },
        {
          question: 'Wie lautet das Verweiswort zu wegen?',
          answer: 'deswegen oder deshalb',
          explanation: 'Eine Form wie „dawegen" gibt es nicht.',
        },
        {
          question: 'Wie lautet die Form zu seit?',
          answer: 'seitdem',
          explanation: 'seit ist die Ausnahme in seiner Gruppe.',
        },
        {
          question: 'Wie lautet die Form zu gegenüber?',
          answer: 'demgegenüber',
          explanation: 'Sie zeigt einen Gegensatz und steht meist vorn.',
        },
        {
          question: 'Welche vier Präpositionen bilden gar keine Form?',
          answer: 'ohne, außer, ab und bis',
          explanation: 'Man wiederholt hier das Nomen.',
        },
        {
          question: 'Bekommt die hier-Reihe ein -r-?',
          answer: 'Nein, nie.',
          explanation: 'Es heißt hierauf, hierin, hierüber.',
        },
        {
          question: 'Wann ist damit eine Konjunktion?',
          answer: 'Wenn ein Nebensatz mit Verb am Ende folgt.',
          explanation: 'Ich fahre früher, damit ich pünktlich bin.',
        },
        {
          question: 'Was bedeutet dabei im Gespräch oft?',
          answer: 'obwohl das so ist',
          explanation: 'Er kritisiert den Plan, dabei kennt er ihn kaum.',
        },
        {
          question: 'Was bedeutet dazu oft zusätzlich?',
          answer: 'außerdem',
          explanation: 'Das Zimmer ist klein, dazu noch laut.',
        },
        {
          question: 'Welche Reihe passt in eine Kündigung?',
          answer: 'Die hier-Reihe: hiermit, hierfür, hierzu.',
          explanation: 'da- klingt dort zu locker.',
        },
        {
          question: 'Warum steht ein Pronominaladverb gern im Vorfeld?',
          answer: 'Es verbindet den Satz mit dem Satz davor.',
          explanation: 'Darauf komme ich gleich zurück.',
        },
        {
          question: 'Was ist an „für was" falsch?',
          answer: 'Es ist gesprochene Sprache; geschrieben steht wofür.',
          explanation: 'In der Prüfung immer die feste Form.',
        },
        {
          question: 'Was genau ersetzt ein Pronominaladverb?',
          answer: 'Eine Präposition plus ein Nomen.',
          explanation: 'mit dem Vertrag → damit.',
        },
        {
          question: 'Gilt das auch für Personen?',
          answer: 'Nein, nie.',
          explanation: 'Bei Personen: auf ihn, mit ihr, an sie.',
        },
        {
          question: 'Wie kündigt man einen dass-Satz an?',
          answer: 'Mit dem Pronominaladverb als Platzhalter.',
          explanation: 'Wir rechnen damit, dass der Preis steigt.',
        },
        {
          question: 'Warum heißt es darauf, aber damit?',
          answer: 'auf beginnt mit einem Vokal, mit beginnt mit einem Konsonanten.',
          explanation: 'Das -r- steht nur wegen der Aussprache.',
        },
      ],
      fillInTheBlank: [
        {
          sentence: '___ habe ich den Termin abgesagt. (wegen der Krankheit)',
          answer: 'Deswegen',
          explanation: 'wegen bildet keine da-Form.',
        },
        {
          sentence: '___ ist das Ergebnis besser als erwartet. (trotz der Probleme)',
          answer: 'Trotzdem',
          explanation: 'trotz bildet keine da-Form.',
        },
        {
          sentence: '___ nehmen wir das günstigere Angebot. (statt des teuren)',
          answer: 'Stattdessen',
          explanation: 'statt bildet keine da-Form.',
        },
        {
          sentence: '___ hat die Kollegin schon die Mails beantwortet. (während der Sitzung)',
          answer: 'Währenddessen',
          explanation: 'während bildet keine da-Form.',
        },
        {
          sentence: '___ läuft die Anlage ohne Störung. (seit der Reparatur)',
          answer: 'Seitdem',
          explanation: 'seit hat eine eigene feste Form.',
        },
        {
          sentence: '___ steht ein deutlich höherer Preis. (gegenüber dem Angebot)',
          answer: 'Demgegenüber',
          explanation: 'gegenüber wird zu demgegenüber.',
        },
        {
          sentence: '___ kündige ich meinen Vertrag zum 31. März. (formeller Brief)',
          answer: 'Hiermit',
          explanation: 'hier- ist die formelle Reihe.',
        },
        {
          sentence: '___ benötigen wir noch eine Unterschrift. (formell, für)',
          answer: 'Hierfür',
          explanation: 'für → hierfür, ohne -r-.',
        },
        {
          sentence: '___ gehe ich im nächsten Abschnitt ein. (formell, auf)',
          answer: 'Hierauf',
          explanation: 'Bei hier- kommt trotz Vokal kein -r- dazu.',
        },
        {
          sentence: 'Wir haben lange ___ gesprochen, ob der Preis passt.',
          answer: 'darüber',
          explanation: 'sprechen über → darüber als Platzhalter.',
        },
        {
          sentence: 'Wir rechnen ___, dass die Kosten weiter steigen.',
          answer: 'damit',
          explanation: 'rechnen mit → damit.',
        },
        {
          sentence: 'Wir denken ___, das Angebot noch einmal zu prüfen.',
          answer: 'daran',
          explanation: 'denken an → daran vor dem zu-Infinitiv.',
        },
        {
          sentence: 'Ich verlasse mich ___ ihn. (der Kollege, also eine Person)',
          answer: 'auf',
          explanation: 'Personen bekommen nie eine da-Form.',
        },
        {
          sentence: '___ hängt die Entscheidung eigentlich ab? (abhängen von, eine Sache)',
          answer: 'Wovon',
          explanation: 'von beginnt mit einem Konsonanten, also kein -r-.',
        },
        {
          sentence: '___ habe ich bis heute nichts gewusst. (von der Sache, geschrieben)',
          answer: 'Davon',
          explanation: 'Nicht: Da habe ich nichts von gewusst.',
        },
        {
          sentence: 'Er kritisiert den Plan, ___ kennt er die Zahlen kaum.',
          answer: 'dabei',
          explanation: 'dabei bedeutet hier: obwohl das so ist.',
        },
        {
          sentence: 'Das Zimmer ist klein, ___ ist es auch noch laut.',
          answer: 'dazu',
          explanation: 'dazu bedeutet hier: außerdem.',
        },
        {
          sentence: 'Ich fahre früher los, ___ ich pünktlich ankomme.',
          answer: 'damit',
          explanation: 'Verb am Ende: damit ist hier Konjunktion.',
        },
        {
          sentence: 'Ich fahre morgen ___ zur Messe. (mit dem Auto)',
          answer: 'damit',
          explanation: 'Kein Nebensatz: damit zeigt auf eine Sache zurück.',
        },
        {
          sentence: '___ komme ich im zweiten Teil zurück. (auf den Punkt, Vorfeld)',
          answer: 'Darauf',
          explanation: 'Im Vorfeld verbindet die Form zwei Sätze.',
        },
      ],
      multipleChoice: [
        {
          question: 'Welche Präposition bildet KEINE da-Form?',
          options: ['über', 'wegen', 'von'],
          correctIndex: 1,
          explanation: 'wegen steht mit Genitiv und bleibt außerhalb des Systems.',
        },
        {
          question: 'Welches Wort ersetzt „wegen der Krankheit" als Verweis?',
          options: ['dawegen', 'deswegen', 'wegendem'],
          correctIndex: 1,
          explanation: 'Die Genitivpräpositionen haben eine eigene Reihe.',
        },
        {
          question: 'Welche Form gehört zu trotz?',
          options: ['datrotz', 'trotzdem', 'trotzdas'],
          correctIndex: 1,
          explanation: 'trotzdem ist die feste Form und steht meist vorn.',
        },
        {
          question: 'Welche Form gehört zu statt?',
          options: ['stattdessen', 'dastatt', 'stattdem'],
          correctIndex: 0,
          explanation: 'statt bildet keine da-Form, sondern stattdessen.',
        },
        {
          question: 'Welche Form gehört zu während?',
          options: ['dawährend', 'währenddessen', 'währendem'],
          correctIndex: 1,
          explanation: 'währenddessen gehört in dieselbe Reihe wie stattdessen.',
        },
        {
          question: 'Welche Form gehört zu seit?',
          options: ['daseit', 'seitdem', 'seitdessen'],
          correctIndex: 1,
          explanation: 'seit ist die Ausnahme und hat eine feste Form.',
        },
        {
          question: 'Welche Form gehört zu gegenüber?',
          options: ['dagegenüber', 'demgegenüber', 'gegenüberdem'],
          correctIndex: 1,
          explanation: 'demgegenüber zeigt einen Gegensatz.',
        },
        {
          question: 'Welche Schreibung ist richtig?',
          options: ['hierrauf', 'hierauf', 'hier darauf'],
          correctIndex: 1,
          explanation: 'Bei hier- kommt nie ein -r- dazu.',
        },
        {
          question: 'Welcher Satz zeigt damit als Konjunktion?',
          options: [
            'Ich fahre morgen damit zur Messe.',
            'Ich fahre früher los, damit ich pünktlich bin.',
            'Damit bin ich sehr zufrieden.',
          ],
          correctIndex: 1,
          explanation: 'Das Verb am Ende zeigt den Nebensatz.',
        },
        {
          question: 'Welcher Satz zeigt damit als Verweis auf eine Sache?',
          options: [
            'Ich lerne mehr, damit ich die Prüfung bestehe.',
            'Ich bin damit sehr zufrieden.',
            'Er spart, damit er reisen kann.',
          ],
          correctIndex: 1,
          explanation: 'Kein Nebensatz: damit meint die Sache.',
        },
        {
          question: 'Was bedeutet dabei in „Er kritisiert den Plan, dabei kennt er ihn kaum"?',
          options: ['obwohl das so ist', 'zur gleichen Zeit', 'mit dem Plan'],
          correctIndex: 0,
          explanation: 'dabei wirkt hier wie ein Einwand.',
        },
        {
          question: 'Was bedeutet dazu in „Das Zimmer ist klein, dazu noch laut"?',
          options: ['außerdem', 'zu dem Zimmer', 'deshalb'],
          correctIndex: 0,
          explanation: 'dazu fügt hier ein zweites Argument an.',
        },
        {
          question: 'Welche Reihe passt in einen formellen Brief?',
          options: ['die da-Formen', 'die hier-Formen', 'die getrennten Formen'],
          correctIndex: 1,
          explanation: 'hiermit, hierfür und hierzu sind der schriftliche Standard.',
        },
        {
          question: 'Welche Variante gehört NICHT in einen Prüfungstext?',
          options: ['wofür', 'für was', 'wozu'],
          correctIndex: 1,
          explanation: '„Für was" ist gesprochene Sprache.',
        },
        {
          question: 'Welcher Satz ist gesprochene Sprache?',
          options: [
            'Davon habe ich nichts gewusst.',
            'Da habe ich nichts von gewusst.',
            'Ich habe davon nichts gewusst.',
          ],
          correctIndex: 1,
          explanation: 'Die getrennte Form ist regional und mündlich.',
        },
        {
          question: 'Es geht um einen Kollegen. Welcher Satz ist richtig?',
          options: ['Ich warte darauf.', 'Ich warte auf ihn.', 'Ich warte worauf.'],
          correctIndex: 1,
          explanation: 'Personen bekommen nie eine da-Form.',
        },
        {
          question: 'Warum steht „Darauf" vorn in „Darauf komme ich gleich zurück"?',
          options: [
            'Es verbindet den Satz mit dem Satz davor.',
            'Es ist eine Frage.',
            'Das Verb verlangt diese Stellung.',
          ],
          correctIndex: 0,
          explanation: 'Das Vorfeld sorgt für den Textzusammenhang.',
        },
        {
          question: 'Welcher Satz kündigt den Nebensatz richtig an?',
          options: [
            'Wir rechnen, dass die Kosten steigen.',
            'Wir rechnen damit, dass die Kosten steigen.',
            'Wir rechnen darüber, dass die Kosten steigen.',
          ],
          correctIndex: 1,
          explanation: 'rechnen mit verlangt den Platzhalter damit.',
        },
        {
          question: 'Bekommt hier- vor einem Vokal ein -r-?',
          options: ['Ja, immer.', 'Nein, nie.', 'Nur bei hierauf.'],
          correctIndex: 1,
          explanation: 'Nur die da-Reihe und die wo-Reihe bekommen das -r-.',
        },
        {
          question: 'Wie ist „Darum haben wir das Projekt gestoppt" gemeint?',
          options: [
            'Darum bedeutet hier: deshalb.',
            'Darum zeigt auf eine Sache mit „um".',
            'Darum ist hier eine Frage.',
          ],
          correctIndex: 0,
          explanation: 'darum arbeitet hier als Konnektor.',
        },
      ],
      sentenceBuild: [
        {
          prompt: 'Formulieren Sie formell: Sie kündigen den Vertrag.',
          correctAnswer: 'Hiermit kündige ich den Vertrag.',
          explanation: 'hier- ist die formelle Reihe.',
        },
        {
          prompt: 'Ersetzen Sie „wegen des Streiks": Der Zug fällt aus.',
          correctAnswer: 'Deswegen fällt der Zug aus.',
          explanation: 'wegen bildet keine da-Form.',
        },
        {
          prompt: 'Ersetzen Sie „trotz der Kosten": Wir machen weiter.',
          correctAnswer: 'Trotzdem machen wir weiter.',
          explanation: 'trotz bildet keine da-Form.',
        },
        {
          prompt: 'Ersetzen Sie „statt des Angebots": Wir nehmen das andere.',
          correctAnswer: 'Stattdessen nehmen wir das andere.',
          explanation: 'statt bildet keine da-Form.',
        },
        {
          prompt: 'Bauen Sie den Platzhalter ein: Wir rechnen mit steigenden Kosten.',
          correctAnswer: 'Wir rechnen damit, dass die Kosten steigen.',
          explanation: 'rechnen mit verlangt damit als Platzhalter.',
        },
        {
          prompt: 'Stellen Sie das Pronominaladverb ins Vorfeld: Ich komme gleich darauf zurück.',
          correctAnswer: 'Darauf komme ich gleich zurück.',
          explanation: 'Das Vorfeld verbindet den Satz mit dem Satz davor.',
        },
        {
          prompt: 'Fragen Sie nach einer Sache: Die Entscheidung hängt von etwas ab.',
          correctAnswer: 'Wovon hängt die Entscheidung ab?',
          explanation: 'abhängen von → wovon.',
        },
        {
          prompt: 'Schreiben Sie es fest zusammen: Da habe ich nichts von gewusst.',
          correctAnswer: 'Davon habe ich nichts gewusst.',
          explanation: 'Die getrennte Form ist gesprochen.',
        },
        {
          prompt: 'Es geht um eine Person: Sie verlassen sich auf den Kollegen.',
          correctAnswer: 'Ich verlasse mich auf ihn.',
          explanation: 'Personen bekommen nie eine da-Form.',
        },
        {
          prompt: 'Formulieren Sie formell: Für die Sache brauchen wir eine Unterschrift.',
          correctAnswer: 'Hierfür brauchen wir eine Unterschrift.',
          explanation: 'für → hierfür, ohne -r-.',
        },
      ],
    },
    reviewCards: [
      { front: 'Was ersetzt ein Pronominaladverb?', back: 'Präposition plus Nomen — nur bei Sachen. mit dem Vertrag → damit' },
      { front: 'Wann kommt das -r-?', back: 'Nur bei da- und wo- vor einem Vokal: darauf, daran, worüber' },
      { front: 'wegen · trotz · während · statt', back: 'Keine da-Form. Stattdessen: deswegen, trotzdem, währenddessen, stattdessen' },
      { front: 'seit', back: 'seitdem — die Ausnahme in seiner Gruppe' },
      { front: 'gegenüber', back: 'demgegenüber — zeigt einen Gegensatz' },
      { front: 'ohne · außer · ab · bis', back: 'Gar keine Form. Das Nomen wird wiederholt.' },
      { front: 'Die formelle Reihe', back: 'hiermit, hierfür, hierzu, hierbei, hierauf — nie mit -r-' },
      { front: 'damit: welche Bedeutung?', back: 'Nebensatz mit Verb am Ende → Konjunktion. Sonst Verweis auf eine Sache.' },
      { front: 'dabei im Gespräch', back: 'obwohl das so ist · Er kritisiert den Plan, dabei kennt er ihn kaum.' },
      { front: 'dazu im Gespräch', back: 'außerdem · Klein, und dazu noch laut.' },
      { front: 'Platzhalter', back: 'Wir rechnen damit, dass die Kosten steigen.' },
      { front: 'Vorfeld', back: 'Darauf komme ich gleich zurück. — verbindet zwei Sätze' },
      { front: 'Nur gesprochen', back: '„für was" und „da … von" · Geschrieben: wofür, davon' },
      { front: 'Personen', back: 'auf ihn, mit ihr, an sie · nie darauf, damit, daran' },
    ],
    relatedTopics: [
      'b1-da-wo-compounds',
      'b2-wo-relativsaetze',
      'b2-prepositions-advanced',
      'b2-word-order-advanced',
    ],
  }),

  createB2Topic({
    id: 'b2-wo-relativsaetze',
    category: 'Relative Clauses',
    title: 'Relativsätze mit was und wo(r)-',
    shortDescription:
      'alles, was · nichts, wofür · das Beste, woran · vieles, wovon · Er kam zu spät, worüber sich alle ärgerten.',
    whyItMatters:
      'Nach alles, etwas, nichts und nach einem ganzen Satz ist der, die, das falsch. Wer das nicht kennt, baut genau dort einen Fehler, wo er argumentiert.',
    difficulty: 'hard',
    estimatedMinutes: 30,
    prerequisites: ['b1-relative-pronouns-overview', 'b1-da-wo-compounds'],
    tags: ['relativsatz', 'was', 'wo-formen', 'bezugswort', 'pronominaladverbien'],
    lesson: {
      overview:
        'Der normale Relativsatz beginnt mit der, die oder das. Nach einigen Bezugswörtern geht das nicht. Dort steht was — und wenn das Verb eine Präposition braucht, steht wo(r)- plus Präposition.',
      coreRule:
        'Nach alles, etwas, nichts, vieles, das und nach einem ganzen Satz steht was. Verlangt das Verb im Relativsatz eine Präposition, wird daraus wo(r)- plus Präposition.',
      detailedExplanation: [
        'DER NORMALFALL. Ein Relativsatz bezieht sich meist auf ein Nomen: der Termin, den ich brauche.',
        'Das Relativpronomen richtet sich nach dem Nomen im Genus und nach dem Verb im Kasus.',
        'DIE AUSNAHME. Einige Bezugswörter sind zu unbestimmt für der, die oder das.',
        'Das sind: alles, etwas, nichts, vieles, weniges, manches, einiges und das.',
        'Nach ihnen steht immer was: „Das ist alles, was ich weiß."',
        'Dazu kommen die Superlative im Neutrum: das Beste, das Einzige, das Erste, das Schönste.',
        'Auch nach ihnen steht was: „Das ist das Beste, was mir passieren konnte."',
        'DER BEZUG AUF EINEN GANZEN SATZ. Ein Relativsatz kann sich auf die ganze Aussage davor beziehen.',
        'Dann steht ebenfalls was, und davor steht ein Komma: „Er kam zu spät, was alle geärgert hat."',
        'Das „was" meint hier nicht ein Wort, sondern die komplette Information des Hauptsatzes.',
        'MIT PRÄPOSITION WIRD WAS ZU WO(R)-. Jetzt kommt der Schritt, der auf B2 neu ist.',
        'Braucht das Verb im Relativsatz eine Präposition, dann kann was nicht bleiben.',
        'An seine Stelle tritt wo(r)- plus Präposition — genau wie bei der Frage.',
        'sprechen über: „Das ist alles, worüber wir gesprochen haben."',
        'sich schämen für: „Es gibt nichts, wofür ich mich schämen müsste."',
        'sich erinnern an: „Das ist das Beste, woran ich mich erinnere."',
        'Auch beim Bezug auf einen ganzen Satz: „Er kam zu spät, worüber sich alle geärgert haben."',
        'Das -r- folgt derselben Regel wie immer: nur vor einem Vokal.',
        'Mit -r-: worüber, woran, worauf, worin, worum. Ohne -r-: wofür, womit, wovon, wozu.',
        'DIE WICHTIGSTE ABGRENZUNG. Nach einem konkreten Nomen gilt das alles nicht.',
        'Dort steht Präposition plus Relativpronomen: „der Termin, auf den ich warte."',
        'Falsch wäre: „der Termin, worauf ich warte." Im Gespräch hört man das, geschrieben ist es ein Fehler.',
        'Die Frage lautet also: Steht vorn ein echtes Nomen oder ein unbestimmtes Wort?',
        'Echtes Nomen → auf den, mit dem, über die. Unbestimmtes Wort → worauf, womit, worüber.',
        'PERSONEN. Für Personen gibt es nie eine wo-Form, auch nicht nach jemand oder niemand.',
        'Es heißt: „der Kollege, auf den ich warte" und „jemand, auf den man sich verlassen kann."',
        'DER FREIE RELATIVSATZ. „das, was" kann auch ganz vorn im Satz stehen.',
        '„Das, was du sagst, stimmt." Das erste Wort ist hier ein Platzhalter.',
        'Man kann es auch weglassen: „Was du sagst, stimmt." Beides ist richtig.',
        'Mit Präposition funktioniert das genauso: „Worüber wir gesprochen haben, bleibt vertraulich."',
        'ORTE UND ZEITEN. Nach einem Ortsnamen steht wo: „München, wo ich studiert habe."',
        'Nach einem normalen Nomen ist die feste Form besser: „die Stadt, in der ich wohne."',
        'Bei Zeitangaben gilt dasselbe: „der Tag, an dem wir uns kennengelernt haben."',
        '„Der Tag, wo wir uns kennengelernt haben" ist gesprochene Sprache und kein Prüfungsdeutsch.',
      ],
      structurePatterns: [
        'alles · etwas · nichts · vieles · weniges · manches → was',
        'das (als Bezugswort) → was · Das, was du sagst, stimmt.',
        'Superlativ im Neutrum → was · das Beste, was mir passieren konnte',
        'ganzer Satz → Komma + was · Er kam zu spät, was alle geärgert hat.',
        'Verb mit Präposition → wo(r)- · alles, worüber wir gesprochen haben',
        'Mit -r- vor Vokal: worüber, woran, worauf, worin, worum',
        'Ohne -r- vor Konsonant: wofür, womit, wovon, wozu',
        'Konkretes Nomen → Präposition + Relativpronomen · der Termin, auf den ich warte',
        'Person → immer Präposition + Relativpronomen · der Kollege, auf den ich warte',
        'Ortsname → wo · München, wo ich studiert habe',
        'Normales Nomen für einen Ort → in der / in dem · die Stadt, in der ich wohne',
      ],
      memoryTips: [
        'Unbestimmtes Bezugswort → was. Konkretes Nomen → der, die, das.',
        'Braucht das Verb eine Präposition, wird aus was ein wo(r)-Wort.',
        'Das -r- steht nur vor einem Vokal — dieselbe Regel wie bei worauf.',
        'Personen bekommen nie eine wo-Form, auch jemand und niemand nicht.',
        'Ein Komma vor was zeigt: Der Bezug ist der ganze Satz davor.',
        '„Der Tag, wo …" ist gesprochen. Geschrieben: „der Tag, an dem …"',
      ],
      commonMistakes: [
        {
          mistake: 'Das ist alles, das ich weiß.',
          whyWrong: 'Nach alles steht was, nicht das.',
          correctForm: 'Das ist alles, was ich weiß.',
        },
        {
          mistake: 'Es gibt nichts, das mich stört.',
          whyWrong: 'Auch nach nichts steht immer was.',
          correctForm: 'Es gibt nichts, was mich stört.',
        },
        {
          mistake: 'Das ist alles, über was wir gesprochen haben.',
          whyWrong: 'Mit Präposition wird was zu worüber.',
          correctForm: 'Das ist alles, worüber wir gesprochen haben.',
        },
        {
          mistake: 'Es gibt nichts, für was ich mich schäme.',
          whyWrong: 'Die feste Form lautet wofür.',
          correctForm: 'Es gibt nichts, wofür ich mich schäme.',
        },
        {
          mistake: 'Er kam zu spät, das alle geärgert hat.',
          whyWrong: 'Beim Bezug auf den ganzen Satz steht was.',
          correctForm: 'Er kam zu spät, was alle geärgert hat.',
        },
        {
          mistake: 'Der Termin, worauf ich warte, ist wichtig.',
          whyWrong: 'Nach einem konkreten Nomen steht Präposition plus Relativpronomen.',
          correctForm: 'Der Termin, auf den ich warte, ist wichtig.',
        },
        {
          mistake: 'Der Kollege, womit ich arbeite, ist neu.',
          whyWrong: 'Für Personen gibt es nie eine wo-Form.',
          correctForm: 'Der Kollege, mit dem ich arbeite, ist neu.',
        },
        {
          mistake: 'Das ist das Beste, das mir passieren konnte.',
          whyWrong: 'Nach einem Superlativ im Neutrum steht was.',
          correctForm: 'Das ist das Beste, was mir passieren konnte.',
        },
        {
          mistake: 'Der Tag, wo wir uns kennengelernt haben.',
          whyWrong: 'Bei Zeitangaben steht an dem, nicht wo.',
          correctForm: 'Der Tag, an dem wir uns kennengelernt haben.',
        },
        {
          mistake: 'Es gibt niemanden, worauf man sich verlassen kann.',
          whyWrong: 'niemand meint eine Person und nimmt auf den.',
          correctForm: 'Es gibt niemanden, auf den man sich verlassen kann.',
        },
      ],
      examples: [
        {
          german: 'Das ist alles, was ich zu diesem Punkt sagen kann.',
          english: 'Nach alles steht immer was.',
          breakdown: 'alles → was.',
        },
        {
          german: 'Es gibt nichts, was mich an diesem Angebot stört.',
          english: 'Nach nichts steht was.',
          breakdown: 'nichts → was.',
        },
        {
          german: 'Er hat vieles erzählt, was wir noch nicht wussten.',
          english: 'Auch vieles gehört in diese Gruppe.',
          breakdown: 'vieles → was.',
        },
        {
          german: 'Das ist das Beste, was mir dieses Jahr passiert ist.',
          english: 'Superlativ im Neutrum, also was.',
          breakdown: 'das Beste → was.',
        },
        {
          german: 'Er kam eine Stunde zu spät, was alle sehr geärgert hat.',
          english: 'Der Bezug ist der ganze Satz davor.',
          breakdown: 'Komma plus was.',
        },
        {
          german: 'Das ist alles, worüber wir gestern gesprochen haben.',
          english: 'sprechen über → worüber.',
          breakdown: 'was plus Präposition wird zu worüber.',
        },
        {
          german: 'Es gibt nichts, wofür ich mich entschuldigen müsste.',
          english: 'sich entschuldigen für → wofür.',
          breakdown: 'für beginnt mit einem Konsonanten.',
        },
        {
          german: 'Das ist das Einzige, woran ich mich noch erinnere.',
          english: 'sich erinnern an → woran.',
          breakdown: 'an beginnt mit einem Vokal.',
        },
        {
          german: 'Er hat die Zahlen geschönt, worüber sich alle geärgert haben.',
          english: 'Bezug auf den ganzen Satz mit Präposition.',
          breakdown: 'sich ärgern über → worüber.',
        },
        {
          german: 'Sie hat vieles versprochen, wovon am Ende wenig blieb.',
          english: 'bleiben von → wovon.',
          breakdown: 'von beginnt mit einem Konsonanten.',
        },
        {
          german: 'Der Termin, auf den ich seit Wochen warte, wurde verschoben.',
          english: 'Konkretes Nomen: Präposition plus Relativpronomen.',
          breakdown: 'Nicht: der Termin, worauf ich warte.',
        },
        {
          german: 'Der Kollege, mit dem ich das Projekt mache, ist krank.',
          english: 'Person: nie eine wo-Form.',
          breakdown: 'mit dem statt womit.',
        },
        {
          german: 'Es gibt niemanden, auf den man sich so verlassen kann.',
          english: 'Auch niemand meint eine Person.',
          breakdown: 'auf den statt worauf.',
        },
        {
          german: 'Das, was du gerade gesagt hast, sollten wir aufschreiben.',
          english: 'Freier Relativsatz mit Platzhalter.',
          breakdown: 'das plus was.',
        },
        {
          german: 'Was du gerade gesagt hast, sollten wir aufschreiben.',
          english: 'Derselbe Satz ohne Platzhalter.',
          breakdown: 'das kann wegfallen.',
        },
        {
          german: 'Worüber wir gesprochen haben, bleibt in diesem Raum.',
          english: 'Freier Relativsatz mit Präposition.',
          breakdown: 'worüber am Satzanfang.',
        },
        {
          german: 'München, wo ich zwei Jahre studiert habe, hat sich stark verändert.',
          english: 'Nach einem Ortsnamen steht wo.',
          breakdown: 'Eigenname plus wo.',
        },
        {
          german: 'Die Stadt, in der ich wohne, wächst jedes Jahr weiter.',
          english: 'Normales Nomen: in der statt wo.',
          breakdown: 'Feste Form im geschriebenen Deutsch.',
        },
        {
          german: 'Der Tag, an dem wir uns kennengelernt haben, war ein Montag.',
          english: 'Zeitangabe: an dem statt wo.',
          breakdown: 'Nicht: der Tag, wo wir uns kennengelernt haben.',
        },
        {
          german: 'Er hat manches angedeutet, wozu er nichts Genaues sagen wollte.',
          english: 'sagen zu → wozu.',
          breakdown: 'manches gehört in die Gruppe mit was.',
        },
      ],
      comparisons: [
        {
          concept: 'was oder das?',
          explanation:
            'was steht nach unbestimmten Bezugswörtern: alles, etwas, nichts, vieles, manches, das. Es steht auch nach einem Superlativ im Neutrum und nach einem ganzen Satz. Nach einem konkreten Nomen steht dagegen der, die oder das.',
        },
        {
          concept: 'worüber oder über den?',
          explanation:
            'Beides gibt es, aber nach verschiedenen Bezugswörtern. „alles, worüber wir gesprochen haben" — unbestimmt, also wo(r)-. „der Vertrag, über den wir gesprochen haben" — ein konkretes Nomen, also Präposition plus Relativpronomen.',
        },
        {
          concept: 'Warum nie bei Personen?',
          explanation:
            'Die wo-Formen ersetzen Präposition plus Sache. Eine Person ist keine Sache, deshalb bleibt dort immer die Präposition mit dem Relativpronomen: der Kollege, auf den ich warte. Auch jemand und niemand zählen als Person.',
        },
        {
          concept: 'wo bei Orten und Zeiten',
          explanation:
            'Nach einem Ortsnamen ist wo die normale Wahl: „München, wo ich studiert habe." Nach einem gewöhnlichen Nomen ist die feste Form besser: „die Stadt, in der ich wohne." Bei Zeitangaben schreibt man „der Tag, an dem …".',
        },
        {
          concept: 'Mit oder ohne Platzhalter?',
          explanation:
            'Steht der Relativsatz vorn, kann „das" davor stehen oder wegfallen: „Das, was du sagst, stimmt." und „Was du sagst, stimmt." Beides ist korrekt. Mit Präposition steht das wo-Wort direkt vorn: „Worüber wir gesprochen haben, bleibt vertraulich."',
        },
      ],
      quickSummary: [
        'Nach alles, etwas, nichts, vieles, manches und das steht was.',
        'Auch nach einem Superlativ im Neutrum steht was.',
        'Bezieht sich der Satz auf die ganze Aussage davor, steht ebenfalls was.',
        'Braucht das Verb eine Präposition, wird aus was ein wo(r)-Wort.',
        'Das -r- steht nur vor einem Vokal: worüber, woran, aber wofür, womit.',
        'Nach einem konkreten Nomen steht Präposition plus Relativpronomen.',
        'Für Personen gibt es nie eine wo-Form.',
        'Der Platzhalter das kann im freien Relativsatz wegfallen.',
        'Nach einem Ortsnamen steht wo, nach einem Nomen besser in der oder in dem.',
        'Bei Zeitangaben schreibt man an dem, nicht wo.',
      ],
    },
    practice: {
      quickChecks: [
        {
          question: 'Welches Relativpronomen steht nach alles?',
          answer: 'was',
          explanation: 'Das ist alles, was ich weiß.',
        },
        {
          question: 'Welche Bezugswörter gehören noch in diese Gruppe?',
          answer: 'etwas, nichts, vieles, weniges, manches, einiges und das.',
          explanation: 'Alle sind zu unbestimmt für der, die, das.',
        },
        {
          question: 'Was steht nach einem Superlativ im Neutrum?',
          answer: 'was',
          explanation: 'das Beste, was mir passieren konnte.',
        },
        {
          question: 'Wie bezieht man einen Relativsatz auf die ganze Aussage?',
          answer: 'Mit Komma und was.',
          explanation: 'Er kam zu spät, was alle geärgert hat.',
        },
        {
          question: 'Was passiert, wenn das Verb eine Präposition braucht?',
          answer: 'Aus was wird wo(r)- plus Präposition.',
          explanation: 'alles, worüber wir gesprochen haben.',
        },
        {
          question: 'Wann kommt das -r- dazu?',
          answer: 'Nur vor einem Vokal.',
          explanation: 'worüber, woran, worauf — aber wofür, womit.',
        },
        {
          question: 'Was steht nach einem konkreten Nomen?',
          answer: 'Präposition plus Relativpronomen.',
          explanation: 'der Termin, auf den ich warte.',
        },
        {
          question: 'Gibt es eine wo-Form für Personen?',
          answer: 'Nein, nie.',
          explanation: 'der Kollege, mit dem ich arbeite.',
        },
        {
          question: 'Zählen jemand und niemand als Person?',
          answer: 'Ja.',
          explanation: 'niemand, auf den man sich verlassen kann.',
        },
        {
          question: 'Muss der Platzhalter das immer stehen?',
          answer: 'Nein, er kann wegfallen.',
          explanation: 'Was du sagst, stimmt.',
        },
        {
          question: 'Welche Form passt nach einem Ortsnamen?',
          answer: 'wo',
          explanation: 'München, wo ich studiert habe.',
        },
        {
          question: 'Welche Form passt bei einer Zeitangabe?',
          answer: 'an dem',
          explanation: 'der Tag, an dem wir uns kennengelernt haben.',
        },
        {
          question: 'Wie heißt die Form zu „sich erinnern an"?',
          answer: 'woran',
          explanation: 'das Einzige, woran ich mich erinnere.',
        },
        {
          question: 'Wie heißt die Form zu „sich schämen für"?',
          answer: 'wofür',
          explanation: 'nichts, wofür ich mich schämen müsste.',
        },
        {
          question: 'Warum ist „über was" falsch?',
          answer: 'Die feste Form lautet worüber.',
          explanation: '„Über was" ist gesprochene Sprache.',
        },
      ],
      fillInTheBlank: [
        {
          sentence: 'Das ist alles, ___ ich zu diesem Punkt sagen kann.',
          answer: 'was',
          explanation: 'Nach alles steht was.',
        },
        {
          sentence: 'Es gibt nichts, ___ mich an dem Angebot stört.',
          answer: 'was',
          explanation: 'Nach nichts steht was.',
        },
        {
          sentence: 'Er hat vieles erzählt, ___ wir noch nicht wussten.',
          answer: 'was',
          explanation: 'vieles gehört in dieselbe Gruppe.',
        },
        {
          sentence: 'Das ist das Beste, ___ mir dieses Jahr passiert ist.',
          answer: 'was',
          explanation: 'Superlativ im Neutrum, also was.',
        },
        {
          sentence: 'Er kam eine Stunde zu spät, ___ alle geärgert hat.',
          answer: 'was',
          explanation: 'Der Bezug ist der ganze Satz davor.',
        },
        {
          sentence: 'Das ist alles, ___ wir gestern gesprochen haben. (sprechen über)',
          answer: 'worüber',
          explanation: 'Mit Präposition wird was zu worüber.',
        },
        {
          sentence: 'Es gibt nichts, ___ ich mich entschuldigen müsste. (sich entschuldigen für)',
          answer: 'wofür',
          explanation: 'für beginnt mit einem Konsonanten.',
        },
        {
          sentence: 'Das ist das Einzige, ___ ich mich noch erinnere. (sich erinnern an)',
          answer: 'woran',
          explanation: 'an beginnt mit einem Vokal.',
        },
        {
          sentence: 'Sie hat vieles versprochen, ___ am Ende wenig blieb. (bleiben von)',
          answer: 'wovon',
          explanation: 'von beginnt mit einem Konsonanten.',
        },
        {
          sentence: 'Er hat manches angedeutet, ___ er nichts sagen wollte. (sagen zu)',
          answer: 'wozu',
          explanation: 'zu beginnt mit einem Konsonanten.',
        },
        {
          sentence: 'Der Termin, ___ den ich warte, wurde verschoben.',
          answer: 'auf',
          explanation: 'Konkretes Nomen: Präposition plus Relativpronomen.',
        },
        {
          sentence: 'Der Kollege, mit ___ ich das Projekt mache, ist krank.',
          answer: 'dem',
          explanation: 'Person: nie eine wo-Form.',
        },
        {
          sentence: 'Es gibt niemanden, auf ___ man sich so verlassen kann.',
          answer: 'den',
          explanation: 'niemand meint eine Person.',
        },
        {
          sentence: '___, was du gerade gesagt hast, sollten wir aufschreiben.',
          answer: 'Das',
          explanation: 'Der Platzhalter vor dem freien Relativsatz.',
        },
        {
          sentence: '___ wir gesprochen haben, bleibt in diesem Raum. (sprechen über)',
          answer: 'Worüber',
          explanation: 'Freier Relativsatz mit Präposition.',
        },
        {
          sentence: 'München, ___ ich zwei Jahre studiert habe, hat sich verändert.',
          answer: 'wo',
          explanation: 'Nach einem Ortsnamen steht wo.',
        },
        {
          sentence: 'Die Stadt, in ___ ich wohne, wächst jedes Jahr.',
          answer: 'der',
          explanation: 'Normales Nomen: in der statt wo.',
        },
        {
          sentence: 'Der Tag, an ___ wir uns kennengelernt haben, war ein Montag.',
          answer: 'dem',
          explanation: 'Zeitangabe: an dem statt wo.',
        },
        {
          sentence: 'Er hat die Zahlen geschönt, ___ sich alle geärgert haben. (sich ärgern über)',
          answer: 'worüber',
          explanation: 'Bezug auf den ganzen Satz mit Präposition.',
        },
        {
          sentence: 'Es gibt einiges, ___ wir noch reden müssen. (reden über)',
          answer: 'worüber',
          explanation: 'einiges gehört in die Gruppe mit was.',
        },
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist richtig?',
          options: [
            'Das ist alles, das ich weiß.',
            'Das ist alles, was ich weiß.',
            'Das ist alles, dem ich weiß.',
          ],
          correctIndex: 1,
          explanation: 'Nach alles steht immer was.',
        },
        {
          question: 'Welches Wort folgt auf nichts?',
          options: ['was', 'das', 'welches'],
          correctIndex: 0,
          explanation: 'nichts ist ein unbestimmtes Bezugswort.',
        },
        {
          question: 'Was steht nach dem Superlativ „das Beste"?',
          options: ['das', 'was', 'welches'],
          correctIndex: 1,
          explanation: 'Superlative im Neutrum nehmen was.',
        },
        {
          question: 'Wie bezieht man sich auf den ganzen Satz davor?',
          options: ['mit was', 'mit das', 'mit welches'],
          correctIndex: 0,
          explanation: 'Er kam zu spät, was alle geärgert hat.',
        },
        {
          question: 'Welcher Satz ist richtig? (sprechen über)',
          options: [
            'alles, über was wir gesprochen haben',
            'alles, worüber wir gesprochen haben',
            'alles, das wir gesprochen haben',
          ],
          correctIndex: 1,
          explanation: 'Mit Präposition wird was zu worüber.',
        },
        {
          question: 'Welche Form gehört zu „sich schämen für"?',
          options: ['worfür', 'wofür', 'für was'],
          correctIndex: 1,
          explanation: 'für beginnt mit einem Konsonanten, also kein -r-.',
        },
        {
          question: 'Welche Form gehört zu „sich erinnern an"?',
          options: ['woan', 'woran', 'an was'],
          correctIndex: 1,
          explanation: 'an beginnt mit einem Vokal, also mit -r-.',
        },
        {
          question: 'Welcher Satz mit einem konkreten Nomen ist richtig?',
          options: [
            'Der Termin, worauf ich warte, ist wichtig.',
            'Der Termin, auf den ich warte, ist wichtig.',
            'Der Termin, was ich warte, ist wichtig.',
          ],
          correctIndex: 1,
          explanation: 'Ein echtes Nomen nimmt Präposition plus Relativpronomen.',
        },
        {
          question: 'Welcher Satz über eine Person ist richtig?',
          options: [
            'Der Kollege, womit ich arbeite, ist neu.',
            'Der Kollege, mit dem ich arbeite, ist neu.',
            'Der Kollege, was ich arbeite, ist neu.',
          ],
          correctIndex: 1,
          explanation: 'Für Personen gibt es nie eine wo-Form.',
        },
        {
          question: 'Welcher Satz mit niemand ist richtig?',
          options: [
            'Es gibt niemanden, worauf man sich verlassen kann.',
            'Es gibt niemanden, auf den man sich verlassen kann.',
            'Es gibt niemanden, was man sich verlassen kann.',
          ],
          correctIndex: 1,
          explanation: 'niemand zählt als Person.',
        },
        {
          question: 'Welcher freie Relativsatz ist richtig?',
          options: [
            'Was du sagst, stimmt.',
            'Das du sagst, stimmt.',
            'Welches du sagst, stimmt.',
          ],
          correctIndex: 0,
          explanation: 'Der Platzhalter das darf wegfallen.',
        },
        {
          question: 'Welche Form passt nach dem Ortsnamen München?',
          options: ['wo', 'in der', 'worin'],
          correctIndex: 0,
          explanation: 'Nach Eigennamen von Orten steht wo.',
        },
        {
          question: 'Welche Form passt nach „die Stadt"?',
          options: ['wo', 'in der', 'worin'],
          correctIndex: 1,
          explanation: 'Ein normales Nomen nimmt die feste Form.',
        },
        {
          question: 'Welche Form passt nach „der Tag"?',
          options: ['wo', 'an dem', 'woran'],
          correctIndex: 1,
          explanation: 'Bei Zeitangaben steht an dem.',
        },
        {
          question: 'Warum ist „über was" kein gutes Prüfungsdeutsch?',
          options: [
            'Es ist gesprochene Sprache; geschrieben steht worüber.',
            'Es gibt diese Wörter gar nicht.',
            'Es passt nur zu Personen.',
          ],
          correctIndex: 0,
          explanation: 'Die feste Form ist der Standard.',
        },
        {
          question: 'Welches Bezugswort verlangt KEIN was?',
          options: ['alles', 'der Vertrag', 'nichts'],
          correctIndex: 1,
          explanation: 'Ein konkretes Nomen nimmt der, die oder das.',
        },
        {
          question: 'Welcher Satz bezieht sich auf die ganze Aussage davor?',
          options: [
            'Er hat die Zahlen geschönt, worüber sich alle geärgert haben.',
            'Er hat die Zahlen geschönt, über die sich alle geärgert haben.',
            'Er hat die Zahlen geschönt, was sich alle geärgert haben.',
          ],
          correctIndex: 0,
          explanation: 'sich ärgern über plus Bezug auf den ganzen Satz.',
        },
        {
          question: 'Welche Reihe ist vollständig richtig?',
          options: [
            'worüber, woran, wofür, womit',
            'worüber, woran, worfür, wormit',
            'woüber, woan, wofür, womit',
          ],
          correctIndex: 0,
          explanation: 'Das -r- steht nur vor einem Vokal.',
        },
        {
          question: 'Welches Wort passt: „Das ist einiges, ___ wir noch reden müssen."?',
          options: ['worüber', 'über das', 'was'],
          correctIndex: 0,
          explanation: 'reden über plus unbestimmtes Bezugswort.',
        },
        {
          question: 'Welcher Satz ist im geschriebenen Deutsch richtig?',
          options: [
            'Der Tag, wo wir uns kennengelernt haben.',
            'Der Tag, an dem wir uns kennengelernt haben.',
            'Der Tag, woran wir uns kennengelernt haben.',
          ],
          correctIndex: 1,
          explanation: '„Der Tag, wo …" ist gesprochene Sprache.',
        },
      ],
      sentenceBuild: [
        {
          prompt: 'Verbinden Sie: Das ist alles. Ich weiß es.',
          correctAnswer: 'Das ist alles, was ich weiß.',
          explanation: 'Nach alles steht was.',
        },
        {
          prompt: 'Verbinden Sie: Es gibt nichts. Es stört mich.',
          correctAnswer: 'Es gibt nichts, was mich stört.',
          explanation: 'Nach nichts steht was.',
        },
        {
          prompt: 'Verbinden Sie mit „sprechen über": Das ist alles. Wir haben darüber gesprochen.',
          correctAnswer: 'Das ist alles, worüber wir gesprochen haben.',
          explanation: 'Mit Präposition wird was zu worüber.',
        },
        {
          prompt: 'Verbinden Sie mit „sich erinnern an": Das ist das Einzige. Ich erinnere mich daran.',
          correctAnswer: 'Das ist das Einzige, woran ich mich erinnere.',
          explanation: 'an beginnt mit einem Vokal.',
        },
        {
          prompt: 'Beziehen Sie sich auf den ganzen Satz: Er kam zu spät. Das hat alle geärgert.',
          correctAnswer: 'Er kam zu spät, was alle geärgert hat.',
          explanation: 'Komma plus was für die ganze Aussage.',
        },
        {
          prompt: 'Verbinden Sie mit einem konkreten Nomen: Der Termin ist wichtig. Ich warte darauf.',
          correctAnswer: 'Der Termin, auf den ich warte, ist wichtig.',
          explanation: 'Ein echtes Nomen nimmt Präposition plus Relativpronomen.',
        },
        {
          prompt: 'Verbinden Sie: Der Kollege ist neu. Ich arbeite mit ihm.',
          correctAnswer: 'Der Kollege, mit dem ich arbeite, ist neu.',
          explanation: 'Für Personen gibt es nie eine wo-Form.',
        },
        {
          prompt: 'Lassen Sie den Platzhalter weg: Das, was du sagst, stimmt.',
          correctAnswer: 'Was du sagst, stimmt.',
          explanation: 'Der Platzhalter das darf wegfallen.',
        },
        {
          prompt: 'Verbinden Sie mit einem Ortsnamen: München hat sich verändert. Ich habe dort studiert.',
          correctAnswer: 'München, wo ich studiert habe, hat sich verändert.',
          explanation: 'Nach einem Ortsnamen steht wo.',
        },
        {
          prompt: 'Korrigieren Sie: Der Tag, wo wir uns kennengelernt haben, war ein Montag.',
          correctAnswer: 'Der Tag, an dem wir uns kennengelernt haben, war ein Montag.',
          explanation: 'Bei Zeitangaben steht an dem.',
        },
      ],
    },
    reviewCards: [
      { front: 'alles · etwas · nichts · vieles · manches', back: 'Relativpronomen: was — nie der, die, das' },
      { front: 'das Beste, ___ mir passieren konnte', back: 'was — Superlativ im Neutrum' },
      { front: 'Bezug auf den ganzen Satz', back: 'Komma plus was · Er kam zu spät, was alle geärgert hat.' },
      { front: 'was + Präposition', back: 'wird zu wo(r)- · alles, worüber wir gesprochen haben' },
      { front: 'Mit -r- oder ohne?', back: 'Vokal: worüber, woran, worauf · Konsonant: wofür, womit, wovon' },
      { front: 'Konkretes Nomen', back: 'Präposition plus Relativpronomen · der Termin, auf den ich warte' },
      { front: 'Personen, auch jemand und niemand', back: 'nie eine wo-Form · der Kollege, mit dem ich arbeite' },
      { front: 'Freier Relativsatz', back: 'Das, was du sagst, stimmt. · Was du sagst, stimmt.' },
      { front: 'Ortsname', back: 'wo · München, wo ich studiert habe' },
      { front: 'Normales Nomen für einen Ort', back: 'in der / in dem · die Stadt, in der ich wohne' },
      { front: 'Zeitangabe', back: 'an dem · der Tag, an dem wir uns kennengelernt haben' },
      { front: 'Nur gesprochen', back: '„über was", „der Tag, wo …" · Geschrieben: worüber, an dem' },
    ],
    relatedTopics: [
      'b2-pronominaladverbien-system',
      'b1-da-wo-compounds',
      'b1-relative-pronouns-overview',
      'b2-relative-clauses-advanced',
    ],
  }),
];

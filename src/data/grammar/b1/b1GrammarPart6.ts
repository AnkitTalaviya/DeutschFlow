import { GrammarTopic } from '../../../types/grammar';
import { createB1Topic } from './b1GrammarHelpers';

/**
 * B1, part 6 — the accusative verbs.
 *
 * a2-accusative-vs-dative-verbs is full at 20/20/10 and covers the basic
 * split. What had nowhere to go was the set of verbs that take a plain
 * accusative in German while English reaches for a preposition or a dative:
 * anrufen, besuchen, fragen, unterstützen, heiraten, bekommen. Those are not
 * a case problem, they are an interference problem, and they need their own
 * topic.
 *
 * German only, explanation prose in A2–B1 German, per §0a.
 */
export const b1GrammarPart6: GrammarTopic[] = [
  createB1Topic({
    id: 'b1-akkusativverben-sicher',
    category: 'Cases',
    title: 'Verben mit Akkusativ — wenn Englisch in die Irre führt',
    shortDescription: 'anrufen, besuchen, fragen, unterstützen: im Deutschen ohne Präposition.',
    whyItMatters: 'Die meisten Fehler hier kommen nicht vom Kasus, sondern vom Englischen. Wer die Paare kennt, macht sie nicht mehr.',
    difficulty: 'medium',
    estimatedMinutes: 26,
    prerequisites: ['a2-accusative-vs-dative-verbs'],
    tags: ['akkusativ', 'verben', 'kasus'],
    lesson: {
      overview: 'Der Akkusativ ist der Normalfall. Die Dativverben sind die kleine Ausnahme, die man lernt.',
      coreRule: 'Wenn ein Verb genau ein Objekt hat, steht dieses Objekt fast immer im Akkusativ.',
      detailedExplanation: [
        'Die meisten Verben nehmen ein Akkusativobjekt: Ich sehe den Film. Ich kaufe das Brot.',
        'Schwierig sind nur die Verben, bei denen das Englische eine Präposition benutzt.',
        'Ich rufe dich an — ohne Präposition. Mit Präposition heißt es telefonieren mit + Dativ.',
        'Ich besuche meine Eltern — auch hier steht kein zu und kein bei.',
        'Ich frage dich: fragen nimmt die Person im Akkusativ, antworten dagegen im Dativ.',
        'Ich unterstütze dich, aber ich helfe dir. Gleiche Bedeutung, anderer Kasus.',
        'Ich heirate ihn — ohne mit. Aber: Ich bin mit ihm verheiratet.',
        'bekommen heißt erhalten, nicht werden. Ich bekomme einen Brief.',
        'Auch treffen, erreichen, stören, begrüßen, einladen und abholen nehmen den Akkusativ.',
        'Achtung: Manche Verben haben zwei Objekte. Dann ist die Person Dativ und die Sache Akkusativ.',
        'Ich gebe dir das Buch. Ich schicke ihm die Mail. Ich zeige euch die Wohnung.',
        'Achtung: Es interessiert mich steht im Akkusativ, sich interessieren für aber mit Präposition.',
      ],
      structurePatterns: [
        'Ein Objekt: Verb + Akkusativ — Ich rufe dich an.',
        'Zwei Objekte: Dativ (Person) + Akkusativ (Sache) — Ich gebe dir das Buch.',
        'Paare mit anderem Kasus: unterstützen + Akk gegen helfen + Dat',
        'Paare mit Präposition: anrufen + Akk gegen telefonieren mit + Dat',
      ],
      memoryTips: [
        'Lerne nicht die Akkusativverben, sondern die Dativverben. Die Liste ist kürzer.',
        'Wenn dir eine englische Präposition einfällt, prüfe kurz: Im Deutschen steht dort oft nichts.',
      ],
      commonMistakes: [
        {
          mistake: 'Ich rufe dir morgen an.',
          whyWrong: 'anrufen nimmt den Akkusativ.',
          correctForm: 'Ich rufe dich morgen an.',
        },
        {
          mistake: 'Ich frage dir etwas.',
          whyWrong: 'fragen nimmt die Person im Akkusativ. Nur antworten nimmt den Dativ.',
          correctForm: 'Ich frage dich etwas.',
        },
        {
          mistake: 'Sie hat mit ihm geheiratet.',
          whyWrong: 'heiraten steht ohne Präposition.',
          correctForm: 'Sie hat ihn geheiratet.',
        },
        {
          mistake: 'Ich bekomme müde.',
          whyWrong: 'bekommen heißt erhalten. Für eine Veränderung nimmt man werden.',
          correctForm: 'Ich werde müde.',
        },
      ],
      examples: [
        { german: 'Ich rufe dich heute Abend noch an.', english: 'anrufen mit Akkusativ.', breakdown: 'Keine Präposition.' },
        { german: 'Am Sonntag besuchen wir meine Großeltern.', english: 'besuchen mit Akkusativ.', breakdown: 'Kein zu, kein bei.' },
        { german: 'Darf ich Sie kurz etwas fragen?', english: 'fragen mit Akkusativ.', breakdown: 'Person im Akkusativ.' },
        { german: 'Meine Familie unterstützt mich sehr.', english: 'unterstützen mit Akkusativ.', breakdown: 'Aber: Sie hilft mir.' },
        { german: 'Für das Projekt brauchen wir mehr Zeit.', english: 'brauchen mit Akkusativ.', breakdown: 'Immer ohne Präposition.' },
        { german: 'Hast du die Rechnung schon bezahlt?', english: 'bezahlen mit Akkusativ.', breakdown: 'Aber: zahlen für etwas.' },
        { german: 'Ich habe gestern eine gute Nachricht bekommen.', english: 'bekommen heißt erhalten.', breakdown: 'Nicht werden.' },
        { german: 'Wir holen dich um sieben vom Bahnhof ab.', english: 'abholen mit Akkusativ.', breakdown: 'Trennbar, Präfix am Ende.' },
        { german: 'Störe ich dich gerade bei der Arbeit?', english: 'stören mit Akkusativ.', breakdown: 'Ohne Präposition.' },
        { german: 'Ich gebe dir das Buch morgen zurück.', english: 'Zwei Objekte: Dativ vor Akkusativ.', breakdown: 'Person zuerst.' },
      ],
      comparisons: [
        {
          concept: 'anrufen oder telefonieren?',
          explanation: 'Ich rufe dich an nimmt den Akkusativ und keine Präposition. Ich telefoniere mit dir nimmt mit und den Dativ. Beide heißen dasselbe, und genau deshalb verwechselt man sie.',
        },
        {
          concept: 'unterstützen oder helfen?',
          explanation: 'Ich unterstütze dich steht im Akkusativ, ich helfe dir im Dativ. Die Bedeutung ist fast gleich, der Kasus nicht. Am besten lernt man das Paar zusammen.',
        },
        {
          concept: 'fragen oder antworten?',
          explanation: 'Ich frage dich nimmt den Akkusativ, ich antworte dir den Dativ. Beide Verben beschreiben dasselbe Gespräch aus zwei Richtungen und haben trotzdem verschiedene Fälle.',
        },
      ],
      quickSummary: [
        'Der Akkusativ ist der Normalfall, der Dativ die Ausnahme.',
        'Englische Präpositionen verschwinden oft im Deutschen.',
        'Bei zwei Objekten: Person Dativ, Sache Akkusativ.',
      ],
    },
    practice: {
      quickChecks: [
        { question: 'Welchen Kasus nimmt anrufen?', answer: 'Akkusativ', explanation: 'Ich rufe dich an.' },
        { question: 'Welchen Kasus nimmt fragen?', answer: 'Akkusativ', explanation: 'Ich frage dich.' },
        { question: 'Welchen Kasus nimmt antworten?', answer: 'Dativ', explanation: 'Ich antworte dir.' },
        { question: 'unterstützen oder helfen: Wer nimmt den Akkusativ?', answer: 'unterstützen', explanation: 'Ich unterstütze dich, ich helfe dir.' },
        { question: 'Was heißt bekommen?', answer: 'Erhalten', explanation: 'Nicht werden. Ich bekomme einen Brief.' },
        { question: 'Braucht heiraten eine Präposition?', answer: 'Nein, es steht mit Akkusativ', explanation: 'Ich heirate ihn, nicht mit ihm.' },
        { question: 'Welchen Kasus hat die Person bei zwei Objekten?', answer: 'Dativ', explanation: 'Ich gebe dir das Buch.' },
        { question: 'Welche Liste sollte man lernen?', answer: 'Die Dativverben', explanation: 'Sie ist kürzer als die der Akkusativverben.' },
      ],
      multipleChoice: [
        { question: 'Ergänze: Ich rufe ___ heute Abend an.', options: ['dir', 'dich', 'deiner'], correctIndex: 1, explanation: 'anrufen nimmt den Akkusativ.' },
        { question: 'Ergänze: Am Sonntag besuchen wir ___ Großeltern.', options: ['unseren', 'unsere', 'unserer'], correctIndex: 1, explanation: 'besuchen mit Akkusativ, Plural bleibt unsere.' },
        { question: 'Ergänze: Darf ich ___ etwas fragen?', options: ['Ihnen', 'Sie', 'Ihrer'], correctIndex: 1, explanation: 'fragen nimmt die Person im Akkusativ.' },
        { question: 'Ergänze: Meine Familie unterstützt ___ sehr.', options: ['mir', 'mich', 'meiner'], correctIndex: 1, explanation: 'unterstützen mit Akkusativ, anders als helfen.' },
        { question: 'Ergänze: Für das Projekt brauchen wir ___ Zeit.', options: ['mehr', 'mehrer', 'mehrem'], correctIndex: 0, explanation: 'brauchen nimmt den Akkusativ; mehr bleibt unverändert.' },
        { question: 'Ergänze: Hast du ___ Rechnung schon bezahlt?', options: ['der', 'die', 'den'], correctIndex: 1, explanation: 'bezahlen nimmt den Akkusativ: die Rechnung.' },
        { question: 'Was heißt: Ich bekomme einen Brief?', options: ['Ich werde ein Brief', 'Ich erhalte einen Brief', 'Ich schreibe einen Brief'], correctIndex: 1, explanation: 'bekommen heißt erhalten, nicht werden.' },
        { question: 'Welcher Satz ist richtig?', options: ['Sie hat mit ihm geheiratet.', 'Sie hat ihn geheiratet.', 'Sie hat ihm geheiratet.'], correctIndex: 1, explanation: 'heiraten steht ohne Präposition, mit Akkusativ.' },
        { question: 'Ergänze: Wir holen ___ um sieben ab.', options: ['dir', 'dich', 'deiner'], correctIndex: 1, explanation: 'abholen mit Akkusativ.' },
        { question: 'Ergänze: Störe ich ___ gerade?', options: ['dir', 'dich', 'deiner'], correctIndex: 1, explanation: 'stören mit Akkusativ.' },
        { question: 'Welches Verb nimmt den Dativ?', options: ['begrüßen', 'helfen', 'einladen'], correctIndex: 1, explanation: 'helfen ist eines der wenigen Dativverben.' },
        { question: 'Welches Verb nimmt den Akkusativ?', options: ['zuhören', 'gratulieren', 'treffen'], correctIndex: 2, explanation: 'Ich treffe dich. Die anderen beiden nehmen den Dativ.' },
        { question: 'Ergänze: Ich habe ___ gestern in der Stadt getroffen.', options: ['ihm', 'ihn', 'ihr'], correctIndex: 1, explanation: 'treffen mit Akkusativ.' },
        { question: 'Welcher Satz mit telefonieren ist richtig?', options: ['Ich telefoniere dich.', 'Ich telefoniere mit dir.', 'Ich telefoniere dir.'], correctIndex: 1, explanation: 'telefonieren braucht mit + Dativ, anrufen dagegen den Akkusativ.' },
        { question: 'Ergänze: Wir laden ___ herzlich zum Fest ein.', options: ['euch', 'euer', 'ihr'], correctIndex: 0, explanation: 'einladen mit Akkusativ; das Fest folgt mit zu + Dativ.' },
        { question: 'Ergänze: Ich konnte ___ telefonisch nicht erreichen.', options: ['ihm', 'ihn', 'seiner'], correctIndex: 1, explanation: 'erreichen mit Akkusativ.' },
        { question: 'Ergänze: Das Thema interessiert ___ sehr.', options: ['mir', 'mich', 'meiner'], correctIndex: 1, explanation: 'Hier ist das Thema Subjekt und die Person Akkusativobjekt.' },
        { question: 'Welcher Satz stimmt bei zwei Objekten?', options: ['Ich gebe dich das Buch.', 'Ich gebe dir das Buch.', 'Ich gebe dir dem Buch.'], correctIndex: 1, explanation: 'Person Dativ, Sache Akkusativ.' },
        { question: 'Ergänze: Sie hat ___ Kollegen freundlich begrüßt.', options: ['dem', 'den', 'der'], correctIndex: 1, explanation: 'begrüßen mit Akkusativ: den Kollegen.' },
        { question: 'Warum lernt man besser die Dativverben?', options: ['Sie sind häufiger', 'Ihre Liste ist kürzer', 'Sie sind leichter'], correctIndex: 1, explanation: 'Der Akkusativ ist der Normalfall, also lohnt es sich, die Ausnahmen zu lernen.' },
      ],
      fillInTheBlank: [
        { sentence: 'Ich rufe ___ morgen früh an. (du)', answer: 'dich', explanation: 'anrufen mit Akkusativ.' },
        { sentence: 'Wir besuchen ___ Großeltern jedes Wochenende. (unsere)', answer: 'unsere', explanation: 'besuchen mit Akkusativ.' },
        { sentence: 'Darf ich ___ kurz etwas fragen? (Sie, höflich)', answer: 'Sie', explanation: 'fragen nimmt die Person im Akkusativ.' },
        { sentence: 'Warum antwortest du ___ nicht? (ich)', answer: 'mir', explanation: 'antworten nimmt dagegen den Dativ.' },
        { sentence: 'Meine Eltern unterstützen ___ finanziell. (ich)', answer: 'mich', explanation: 'unterstützen mit Akkusativ.' },
        { sentence: 'Meine Eltern helfen ___ bei den Hausaufgaben. (ich)', answer: 'mir', explanation: 'helfen mit Dativ — das Gegenstück.' },
        { sentence: 'Für den Umzug brauchen wir ___ Auto. (ein)', answer: 'ein', explanation: 'brauchen mit Akkusativ; das Auto ist neutral.' },
        { sentence: 'Hast du ___ Rechnung schon bezahlt? (die)', answer: 'die', explanation: 'bezahlen mit Akkusativ.' },
        { sentence: 'Ich habe gestern ___ Paket bekommen. (ein)', answer: 'ein', explanation: 'bekommen heißt erhalten.' },
        { sentence: 'Sie hat ___ letztes Jahr geheiratet. (er)', answer: 'ihn', explanation: 'heiraten ohne Präposition.' },
        { sentence: 'Wir holen ___ um sieben vom Bahnhof ab. (ihr)', answer: 'euch', explanation: 'abholen mit Akkusativ.' },
        { sentence: 'Störe ich ___ gerade bei der Arbeit? (Sie)', answer: 'Sie', explanation: 'stören mit Akkusativ.' },
        { sentence: 'Ich habe ___ gestern zufällig getroffen. (sie, Singular)', answer: 'sie', explanation: 'treffen mit Akkusativ.' },
        { sentence: 'Ich telefoniere gerade ___ meiner Chefin.', answer: 'mit', explanation: 'telefonieren braucht mit + Dativ.' },
        { sentence: 'Wir laden ___ herzlich zum Sommerfest ein. (Sie)', answer: 'Sie', explanation: 'einladen mit Akkusativ.' },
        { sentence: 'Ich konnte ___ den ganzen Tag nicht erreichen. (er)', answer: 'ihn', explanation: 'erreichen mit Akkusativ.' },
        { sentence: 'Das Thema interessiert ___ wirklich sehr. (wir)', answer: 'uns', explanation: 'Das Thema ist Subjekt, die Person Akkusativobjekt.' },
        { sentence: 'Ich gebe ___ das Buch morgen zurück. (du)', answer: 'dir', explanation: 'Zwei Objekte: Person im Dativ.' },
        { sentence: 'Sie hat ___ Kollegen freundlich begrüßt. (der Kollege)', answer: 'den', explanation: 'begrüßen mit Akkusativ, n-Deklination.' },
        { sentence: 'Kennst du ___ neuen Dozenten schon? (der Dozent)', answer: 'den', explanation: 'kennen mit Akkusativ.' },
      ],
      sentenceBuild: [
        { prompt: 'Bilde den Satz: Ich rufe (du) heute Abend an.', correctAnswer: 'Ich rufe dich heute Abend an.', explanation: 'anrufen mit Akkusativ, Präfix am Ende.' },
        { prompt: 'Bilde den Satz: Darf ich (Sie) etwas fragen?', correctAnswer: 'Darf ich Sie etwas fragen?', explanation: 'fragen nimmt die Person im Akkusativ.' },
        { prompt: 'Korrigiere: Ich rufe dir morgen an.', correctAnswer: 'Ich rufe dich morgen an.', explanation: 'anrufen verlangt den Akkusativ.' },
        { prompt: 'Korrigiere: Sie hat mit ihm geheiratet.', correctAnswer: 'Sie hat ihn geheiratet.', explanation: 'heiraten steht ohne Präposition.' },
        { prompt: 'Sag beides: Meine Eltern unterstützen und helfen mir.', correctAnswer: 'Meine Eltern unterstützen mich und helfen mir.', explanation: 'Zwei Verben, zwei Fälle — beide müssen genannt werden.' },
        { prompt: 'Bilde den Satz mit zwei Objekten: geben / du / das Buch.', correctAnswer: 'Ich gebe dir das Buch.', explanation: 'Person Dativ, Sache Akkusativ.' },
        { prompt: 'Sag mit telefonieren: Ich rufe meine Chefin an.', correctAnswer: 'Ich telefoniere mit meiner Chefin.', explanation: 'telefonieren braucht mit + Dativ.' },
        { prompt: 'Bilde den Satz: Wir holen (ihr) um sieben ab.', correctAnswer: 'Wir holen euch um sieben ab.', explanation: 'abholen mit Akkusativ.' },
        { prompt: 'Bilde den Satz: Das Thema interessiert (wir).', correctAnswer: 'Das Thema interessiert uns.', explanation: 'Die Person steht im Akkusativ.' },
        { prompt: 'Korrigiere: Ich frage dir etwas.', correctAnswer: 'Ich frage dich etwas.', explanation: 'fragen nimmt den Akkusativ, antworten den Dativ.' },
      ],
    },
    reviewCards: [
      { front: 'Welche Liste lernt man?', back: 'Die Dativverben. Der Akkusativ ist der Normalfall.' },
      { front: 'anrufen gegen telefonieren', back: 'Ich rufe dich an. Ich telefoniere mit dir.' },
      { front: 'unterstützen gegen helfen', back: 'Ich unterstütze dich. Ich helfe dir.' },
      { front: 'fragen gegen antworten', back: 'Ich frage dich. Ich antworte dir.' },
      { front: 'bekommen', back: 'Heißt erhalten, nie werden.' },
    ],
    relatedTopics: ['b1-pronoun-position-multiple-objects', 'b1-pronomen-sicher-waehlen'],
  }),
];

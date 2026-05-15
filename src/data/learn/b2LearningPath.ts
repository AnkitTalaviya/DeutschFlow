export { b2Chapter01 as _b2c01 } from './b2/chapters01to04';
export { b2Chapter02 as _b2c02 } from './b2/chapters01to04';
export { b2Chapter03 as _b2c03 } from './b2/chapters01to04';
export { b2Chapter04 as _b2c04 } from './b2/chapters01to04';
export { b2Chapter05 as _b2c05 } from './b2/chapters05to08';
export { b2Chapter06 as _b2c06 } from './b2/chapters05to08';
export { b2Chapter07 as _b2c07 } from './b2/chapters05to08';
export { b2Chapter08 as _b2c08 } from './b2/chapters05to08';
export { b2Chapter09 as _b2c09 } from './b2/chapters09to12';
export { b2Chapter10 as _b2c10 } from './b2/chapters09to12';
export { b2Chapter11 as _b2c11 } from './b2/chapters09to12';
export { b2Chapter12 as _b2c12 } from './b2/chapters09to12';
export { b2Chapter13 as _b2c13 } from './b2/chapters13to16';
export { b2Chapter14 as _b2c14 } from './b2/chapters13to16';
export { b2Chapter15 as _b2c15 } from './b2/chapters13to16';
export { b2Chapter16 as _b2c16 } from './b2/chapters13to16';

import {
  b2Chapter01, b2Chapter02, b2Chapter03, b2Chapter04,
} from './b2/chapters01to04';
import {
  b2Chapter05, b2Chapter06, b2Chapter07, b2Chapter08,
} from './b2/chapters05to08';
import {
  b2Chapter09, b2Chapter10, b2Chapter11, b2Chapter12,
} from './b2/chapters09to12';
import {
  b2Chapter13, b2Chapter14, b2Chapter15, b2Chapter16,
} from './b2/chapters13to16';

export const B2_LEARNING_CHAPTERS = [
  b2Chapter01, b2Chapter02, b2Chapter03, b2Chapter04,
  b2Chapter05, b2Chapter06, b2Chapter07, b2Chapter08,
  b2Chapter09, b2Chapter10, b2Chapter11, b2Chapter12,
  b2Chapter13, b2Chapter14, b2Chapter15, b2Chapter16,
];

export const B2_STATIC_READINGS: Record<string, { title: string; content: string; translation: string }> = {
  'b2-reading-bridge': {
    title: 'Der erste Tag auf dem neuen Niveau',
    content:
      'Ich bin jetzt auf B2-Niveau. Das klingt gut, aber es fühlt sich noch nicht so an. ' +
      'Meine Sätze werden länger — das ist schon etwas. Doch indem ich komplexere Strukturen verwende, ' +
      'merke ich, wie viel ich noch nicht beherrsche. Obwohl mir das frustriert, motiviert es mich auch. ' +
      'Sobald ich die richtigen Strukturen verinnerlicht habe, werde ich mich viel sicherer fühlen. ' +
      'Das Ziel ist klar: natürlich klingen, sodass meine Gesprächspartner vergessen, dass ich Deutsch gelernt habe.',
    translation:
      'I am now at B2 level. That sounds good, but it does not feel that way yet. ' +
      'My sentences are getting longer — that is already something. But by using more complex structures, ' +
      'I notice how much I still do not master. Although that frustrates me, it also motivates me. ' +
      'As soon as I have internalized the right structures, I will feel much more confident. ' +
      'The goal is clear: to sound natural, so that my conversation partners forget that I learned German.',
  },
  'b2-reading-past': {
    title: 'Eine Reise, die alles veränderte',
    content:
      'Vor zwei Jahren war ich zum ersten Mal allein im Ausland. Ich hatte mich gut vorbereitet — oder so dachte ich. ' +
      'Als ich ankam, merkte ich, dass ich die Sprache viel schlechter verstand, als ich erwartet hatte. ' +
      'Die Menschen sprachen schneller, als es in den Lehrbuchtexten war. ' +
      'Bevor ich nach Hause fuhr, hatte ich mehr gelernt als in einem ganzen Jahr zu Hause. ' +
      'Diese Reise hatte mein Deutsch — und mein Selbstvertrauen — grundlegend verändert.',
    translation:
      'Two years ago I was abroad alone for the first time. I had prepared well — or so I thought. ' +
      'When I arrived, I noticed that I understood the language much worse than I had expected. ' +
      'People spoke faster than in the textbook texts. ' +
      'Before I went home, I had learned more than in a whole year at home. ' +
      'This journey had fundamentally changed my German — and my self-confidence.',
  },
  'b2-reading-connectors': {
    title: 'Während die Stadt schläft',
    content:
      'Während die meisten Menschen schlafen, beginnt für einige der eigentliche Arbeitstag. ' +
      'Indem Bäcker, Fahrer und Pflegepersonal ihre Arbeit tun, ermöglichen sie, dass die Stadt funktioniert. ' +
      'Obwohl diese Berufe für die Gesellschaft unverzichtbar sind, werden sie selten genug anerkannt. ' +
      'Dadurch dass wir ihre Arbeit kaum sehen, vergessen wir schnell, wie viel hinter dem Alltag steckt. ' +
      'Sobald die Sonne aufgeht, sind die Spuren ihrer Arbeit schon überall — unsichtbar, aber überlebenswichtig.',
    translation:
      'While most people are sleeping, the real working day begins for some. ' +
      'By bakers, drivers and carers doing their work, they make it possible for the city to function. ' +
      'Although these professions are indispensable for society, they are rarely appreciated enough. ' +
      'Because we hardly see their work, we quickly forget how much lies behind everyday life. ' +
      'As soon as the sun rises, the traces of their work are already everywhere — invisible, but vital.',
  },
  'b2-reading-passive': {
    title: 'Das Formular',
    content:
      'Das Antragsformular muss vollständig ausgefüllt werden. ' +
      'Fehlende Angaben können nicht nachgereicht werden, nachdem der Antrag eingereicht worden ist. ' +
      'Die Entscheidung wird innerhalb von sechs Wochen bekanntgegeben. ' +
      'Sollten weitere Unterlagen benötigt werden, wird der Antragsteller schriftlich informiert. ' +
      'Der ausgefüllte Antrag ist fertig — jetzt wird gewartet.',
    translation:
      'The application form must be filled out completely. ' +
      'Missing information cannot be submitted after the application has been filed. ' +
      'The decision will be announced within six weeks. ' +
      'Should further documents be required, the applicant will be informed in writing. ' +
      'The completed application is ready — now the waiting begins.',
  },
  'b2-reading-relative': {
    title: 'Die Person, die alles verändert hat',
    content:
      'Meine Lehrerin, deren Geduld ich nie vergessen werde, hat mir gezeigt, wie Sprache wirklich funktioniert. ' +
      'Sie war die Einzige, mit der ich offen über meine Schwächen sprechen konnte. ' +
      'Die Methoden, mit denen sie unterrichtete, waren ungewöhnlich aber effektiv. ' +
      'Es gibt Momente, in denen ich noch heute an ihren Rat denke. ' +
      'Das, wofür sie sich einsetzte, war nicht nur Grammatik — es war Selbstvertrauen.',
    translation:
      'My teacher, whose patience I will never forget, showed me how language really works. ' +
      'She was the only one with whom I could speak openly about my weaknesses. ' +
      'The methods with which she taught were unusual but effective. ' +
      'There are moments in which I still think about her advice today. ' +
      'What she stood up for was not just grammar — it was self-confidence.',
  },
  'b2-reading-modals': {
    title: 'Er soll es gewusst haben',
    content:
      'Der Manager soll von den Problemen gewusst haben — das behaupten zumindest mehrere Mitarbeiter. ' +
      'Er muss die Berichte gelesen haben, denn er war bei allen Meetings dabei. ' +
      'Aber er dürfte auch unter Druck gestanden haben, nichts zu sagen. ' +
      'Was hätte er tun sollen? Manchmal gibt es keine einfache Antwort — nur schwierige Entscheidungen, ' +
      'die man früher oder später treffen muss.',
    translation:
      'The manager is said to have known about the problems — at least that is what several employees claim. ' +
      'He must have read the reports, because he was present at all meetings. ' +
      'But he may also have been under pressure to say nothing. ' +
      'What should he have done? Sometimes there is no simple answer — only difficult decisions ' +
      'that sooner or later must be made.',
  },
  'b2-reading-formal-email': {
    title: 'Die wichtige E-Mail',
    content:
      'Sehr geehrte Frau Professor Müller, ' +
      'ich wende mich an Sie, um einen Termin für eine Sprechstunde zu erbitten. ' +
      'Im Rahmen meiner Abschlussarbeit wäre ich sehr dankbar, wenn ich Ihnen einige Fragen stellen dürfte. ' +
      'Wäre es möglich, einen Termin in der kommenden Woche zu vereinbaren? ' +
      'Ich bin flexibel und passe mich gern Ihrer Verfügbarkeit an. ' +
      'Mit freundlichen Grüßen, Anna Schneider',
    translation:
      'Dear Professor Müller, ' +
      'I am writing to you to request an appointment for office hours. ' +
      'In the context of my thesis, I would be very grateful if I could ask you a few questions. ' +
      'Would it be possible to arrange an appointment next week? ' +
      'I am flexible and happy to adapt to your availability. ' +
      'Kind regards, Anna Schneider',
  },
  'b2-reading-argumentation': {
    title: 'Das Streitgespräch',
    content:
      'Einerseits bietet Homeoffice klare Vorteile: Man spart Zeit und kann konzentrierter arbeiten. ' +
      'Andererseits fehlt der direkte Kontakt zu Kollegen, was die Zusammenarbeit erschwert. ' +
      'Zwar gibt es digitale Lösungen, aber sie ersetzen das persönliche Gespräch nicht vollständig. ' +
      'Ich bin der Meinung, dass ein hybrides Modell sinnvoller wäre, ' +
      'weil es die Vorteile beider Arbeitsweisen vereint, ohne die Nachteile zu ignorieren.',
    translation:
      'On the one hand, home office offers clear advantages: you save time and can work more focused. ' +
      'On the other hand, direct contact with colleagues is missing, which makes collaboration harder. ' +
      'There are digital solutions, but they do not completely replace face-to-face conversation. ' +
      'I am of the opinion that a hybrid model would make more sense, ' +
      'because it combines the advantages of both ways of working without ignoring the disadvantages.',
  },
  'b2-reading-konjunktiv-ii': {
    title: 'Wenn das Leben anders verlaufen wäre',
    content:
      'Wenn ich damals eine andere Entscheidung getroffen hätte, wäre mein Leben heute völlig anders. ' +
      'Ich würde wahrscheinlich in einer anderen Stadt leben und andere Menschen kennen. ' +
      'Vielleicht hätte ich einen anderen Beruf gewählt — einen, der mich mehr erfüllt hätte. ' +
      'Aber solche Überlegungen führen nirgendwo hin. ' +
      'Das Leben, das man hat, ist das einzige, mit dem man wirklich arbeiten kann.',
    translation:
      'If I had made a different decision back then, my life today would be completely different. ' +
      'I would probably live in a different city and know different people. ' +
      'Perhaps I would have chosen a different profession — one that would have fulfilled me more. ' +
      'But such thoughts lead nowhere. ' +
      'The life you have is the only one you can actually work with.',
  },
  'b2-reading-reported-speech': {
    title: 'Was der Minister sagte',
    content:
      'Der Minister erklärte, die Situation sei ernst, aber kontrollierbar. ' +
      'Er betonte, man habe alle notwendigen Maßnahmen ergriffen. ' +
      'Die Opposition hingegen behauptete, die Regierung habe zu spät gehandelt. ' +
      'Ein Sprecher sagte, es werde in den kommenden Wochen weitere Informationen geben. ' +
      'Ob das ausreicht, um das Vertrauen der Öffentlichkeit zurückzugewinnen, bleibt abzuwarten.',
    translation:
      'The minister explained that the situation was serious but controllable. ' +
      'He emphasized that all necessary measures had been taken. ' +
      'The opposition, however, claimed that the government had acted too late. ' +
      'A spokesperson said there would be further information in the coming weeks. ' +
      'Whether that is enough to regain public trust remains to be seen.',
  },
  'b2-reading-nominalization': {
    title: 'Die Genehmigung',
    content:
      'Die Beantragung einer Aufenthaltsgenehmigung erfordert die Vorlage entsprechender Unterlagen. ' +
      'Zur Prüfung des Antrags ist die Beibringung eines gültigen Reisedokuments unerlässlich. ' +
      'Im Falle einer Ablehnung steht dem Antragsteller die Möglichkeit der Einlegung eines Widerspruchs zu. ' +
      'Die Bearbeitung des Antrags erfolgt unter Berücksichtigung aller relevanten Gesichtspunkte. ' +
      'Mit der Aushändigung des Bescheids endet das Verfahren.',
    translation:
      'Applying for a residence permit requires the submission of the relevant documents. ' +
      'For the review of the application, the provision of a valid travel document is essential. ' +
      'In case of a rejection, the applicant has the option of filing an objection. ' +
      'The processing of the application takes place with consideration of all relevant aspects. ' +
      'The procedure ends with the handover of the decision.',
  },
  'b2-reading-academic': {
    title: 'Der Forschungsbericht',
    content:
      'Im Allgemeinen lässt sich feststellen, dass der Spracherwerb bei Erwachsenen langsamer verläuft als bei Kindern. ' +
      'Es lässt sich jedoch nicht pauschal sagen, dass Erwachsene schlechtere Lerner sind. ' +
      'Im Gegenteil: Studien zeigen, dass Erwachsene analytischer vorgehen und Strukturen besser explizit verarbeiten können. ' +
      'Die Forschung deutet darauf hin, dass Motivation und Einsatz entscheidendere Faktoren sind als das Alter.',
    translation:
      'In general, it can be observed that language acquisition in adults progresses more slowly than in children. ' +
      'However, it cannot be said across the board that adults are worse learners. ' +
      'On the contrary: studies show that adults approach things more analytically and can process structures better explicitly. ' +
      'Research suggests that motivation and effort are more decisive factors than age.',
  },
  'b2-reading-workplace': {
    title: 'Die Teambesprechung',
    content:
      'Ich würde gern kurz das Wort ergreifen. ' +
      'Meiner Meinung nach sollten wir den Zeitplan überarbeiten, weil die aktuelle Version unrealistisch ist. ' +
      'Darf ich kurz unterbrechen? — Ja, natürlich. — Ich sehe das ähnlich. ' +
      'Vielleicht könnten wir einen Kompromiss finden: die wichtigsten Meilensteine behalten, ' +
      'aber bei den weniger kritischen Punkten mehr Flexibilität einplanen. ' +
      'Wer ist dafür? — Mehrheitlich ja. Dann halten wir das so fest.',
    translation:
      'I would like to briefly take the floor. ' +
      'In my opinion, we should revise the schedule, because the current version is unrealistic. ' +
      'May I interrupt briefly? — Yes, of course. — I see it similarly. ' +
      'Perhaps we could find a compromise: keep the most important milestones, ' +
      'but plan for more flexibility on the less critical points. ' +
      'Who is in favour? — Majority yes. Then we note that down.',
  },
  'b2-reading-society': {
    title: 'Eine Frage der Gerechtigkeit',
    content:
      'In vielen deutschen Städten wächst die Ungleichheit zwischen verschiedenen Stadtteilen. ' +
      'Einerseits gibt es Viertel mit hervorragender Infrastruktur, andererseits Gebiete, ' +
      'die seit Jahren vernachlässigt werden. ' +
      'Die Frage ist: Wer trägt die Verantwortung? ' +
      'Es wäre zu einfach, nur die Politik zu kritisieren. ' +
      'Gesellschaftliche Probleme entstehen durch viele Faktoren — und sie können nur durch gemeinsames Handeln gelöst werden.',
    translation:
      'In many German cities, inequality between different neighbourhoods is growing. ' +
      'On the one hand there are districts with excellent infrastructure, on the other areas ' +
      'that have been neglected for years. ' +
      'The question is: who bears the responsibility? ' +
      'It would be too simple to only criticise politics. ' +
      'Social problems arise through many factors — and they can only be solved through collective action.',
  },
  'b2-reading-media-tech': {
    title: 'Die KI und der Journalist',
    content:
      'Seit KI-Systeme Texte generieren können, stellen viele Journalisten ihre Rolle in Frage. ' +
      'Einerseits lässt sich nicht leugnen, dass KI schneller und günstiger Inhalte produzieren kann. ' +
      'Andererseits fehlt ihr das, was guten Journalismus ausmacht: kritisches Urteilsvermögen, ' +
      'persönliche Erfahrung und ethische Verantwortung. ' +
      'Es scheint, dass die Wahrheit irgendwo dazwischen liegt. ' +
      'KI ist ein Werkzeug — aber kein Ersatz für den menschlichen Blick hinter die Nachrichten.',
    translation:
      'Since AI systems can generate texts, many journalists are questioning their role. ' +
      'On the one hand it cannot be denied that AI can produce content faster and more cheaply. ' +
      'On the other hand, it lacks what makes good journalism: critical judgement, ' +
      'personal experience and ethical responsibility. ' +
      'It seems that the truth lies somewhere in between. ' +
      'AI is a tool — but not a replacement for the human eye behind the news.',
  },
  'b2-reading-final': {
    title: 'Am Ende des Weges',
    content:
      'Ich habe den B2-Kurs abgeschlossen. Sechzehn Kapitel, hunderte von Sätzen, ' +
      'unzählige Grammatikregeln — aber auch echte Gespräche, echte Texte, echte Gedanken auf Deutsch. ' +
      'B2 bedeutet für mich nicht nur ein Niveau. Es bedeutet, dass ich jetzt komplexe Ideen ausdrücken kann, ' +
      'dass ich formelle Texte lesen und schreiben kann, dass ich in der Lage bin, ' +
      'über Gesellschaft, Technologie und Kultur zu diskutieren. ' +
      'C1 wartet. Und ich bin bereit.',
    translation:
      'I have completed the B2 course. Sixteen chapters, hundreds of sentences, ' +
      'countless grammar rules — but also real conversations, real texts, real thoughts in German. ' +
      'B2 means for me not just a level. It means that I can now express complex ideas, ' +
      'that I can read and write formal texts, that I am able to ' +
      'discuss society, technology and culture. ' +
      'C1 is waiting. And I am ready.',
  },
};

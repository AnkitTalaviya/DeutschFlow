import type { GrammarTopic } from '../../../types/grammar';

type C2PracticeExample = {
  german: string;
  english: string;
  breakdown?: string;
};

type C2Mistake = {
  mistake: string;
  whyWrong: string;
  correctForm: string;
};

export type C2GrammarTopicSeed = {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  whyItMatters: string;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedMinutes: number;
  prerequisites?: string[];
  tags?: string[];
  overview: string;
  coreRule: string;
  detailedExplanation: string[];
  structurePatterns: string[];
  memoryTips: string[];
  commonMistakes: C2Mistake[];
  examples: C2PracticeExample[];
  quickSummary: string[];
  relatedTopics?: string[];
};

function createBlankSentence(sentence: string) {
  const targetedBlank = sentence.replace(
    /\b(?:jedoch|folglich|aufgrund|insofern|gleichwohl|mithin|wurde|sei|könnte|erfolgt|lässt|scheint)\b/i,
    '___'
  );

  if (targetedBlank !== sentence) {
    return targetedBlank;
  }

  return sentence.replace(/\b[A-Za-zÄÖÜäöüß]{3,}\b/, '___');
}

export function createC2Topic(seed: C2GrammarTopicSeed): GrammarTopic {
  const firstMistake = seed.commonMistakes[0];
  const secondMistake = seed.commonMistakes[1] ?? firstMistake;
  const firstExample = seed.examples[0];
  const secondExample = seed.examples[1] ?? firstExample;

  return {
    id: seed.id,
    level: 'C2',
    category: seed.category,
    title: seed.title,
    shortDescription: seed.shortDescription,
    whyItMatters: seed.whyItMatters,
    difficulty: seed.difficulty,
    estimatedMinutes: seed.estimatedMinutes,
    prerequisites: seed.prerequisites,
    lesson: {
      overview: seed.overview,
      coreRule: seed.coreRule,
      detailedExplanation: seed.detailedExplanation,
      structurePatterns: seed.structurePatterns,
      memoryTips: seed.memoryTips,
      commonMistakes: seed.commonMistakes,
      examples: seed.examples,
      comparisons: [
        {
          concept: 'Korrektheit oder stilistische Passung?',
          explanation:
            'Auf C2 können mehrere Formen grammatisch richtig sein. Die anspruchsvolle Wahl ist die, die zu Register, Lesererwartung und Informationsfluss passt.'
        },
        {
          concept: 'Komplexität oder Klarheit?',
          explanation:
            'Dichte Grammatik soll die Bedeutung genauer machen. Versteckt die Komplexität den Punkt, ist eine einfachere Struktur muttersprachlicher.'
        }
      ],
      quickSummary: seed.quickSummary
    },
    practice: {
      quickChecks: [
        {
          question: `Was ist die zentrale C2-Entscheidung bei „${seed.title}“?`,
          answer: seed.coreRule,
          explanation: 'Der C2-Schritt ist, die Struktur nach ihrer stilistischen und kommunikativen Wirkung zu wählen.'
        },
        {
          question: `Welches Risiko solltest du bei „${seed.title}“ vermeiden?`,
          answer: firstMistake.mistake,
          explanation: firstMistake.whyWrong
        },
        {
          question: 'Was soll anspruchsvolle Grammatik vor allem schützen?',
          answer: 'Klarheit, Genauigkeit und die Passung des Registers.',
          explanation: 'C2-Grammatik ist keine Dekoration, sondern gesteuerte Bedeutung.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: createBlankSentence(firstExample.german),
          answer: firstExample.german,
          explanation: 'Vergleiche deine Fassung mit dem Modellsatz und prüfe Konnektor, Fall und Wortstellung.'
        },
        {
          sentence: createBlankSentence(secondExample.german),
          answer: secondExample.german,
          explanation: 'Die fehlende Form trägt Register oder Haltung; ersetze sie nicht mechanisch.'
        }
      ],
      multipleChoice: [
        {
          question: 'Welcher Satz ist das ausgefeiltere C2-Modell?',
          options: [firstExample.german, firstMistake.mistake, secondMistake.mistake],
          correctIndex: 0,
          explanation: 'Der Modellsatz verbindet grammatische Genauigkeit mit einer klaren Register-Entscheidung.'
        },
        {
          question: 'Was ist das beste Prinzip beim Überarbeiten eines C2-Textes?',
          options: ['Den längstmöglichen Satz benutzen', 'Die Struktur wählen, die den Punkt genau macht', 'Alle einfachen Verben vermeiden'],
          correctIndex: 1,
          explanation: 'Muttersprachliches Schreiben wechselt zwischen Dichte und Klarheit.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Formuliere den Gedanken genau und passend zum Register.',
          correctAnswer: secondExample.german,
          explanation: 'Nimm das Modell als Vorbild für die Struktur, nicht als Satz zum blinden Auswendiglernen.'
        },
        {
          prompt: 'Bilde einen knappen C2-Satz zu diesem Thema.',
          correctAnswer: firstExample.german,
          explanation: 'Achte darauf, wie der Satz die wichtige Information nach vorne stellt.'
        }
      ]
    },
    reviewCards: [
      {
        front: `C2-Prinzip: ${seed.title}`,
        back: seed.coreRule
      },
      {
        front: `Stil-Risiko bei ${seed.title}`,
        back: firstMistake.whyWrong
      },
      {
        front: `Modellsatz für ${seed.title}`,
        back: firstExample.german
      }
    ],
    relatedTopics: seed.relatedTopics,
    tags: seed.tags
  };
}

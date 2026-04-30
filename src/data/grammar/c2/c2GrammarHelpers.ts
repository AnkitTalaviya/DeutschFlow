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
          concept: 'Correctness vs. stylistic fit',
          explanation:
            'At C2, several forms may be grammatically correct. The advanced choice is the one that fits register, reader expectation, and information flow.'
        },
        {
          concept: 'Complexity vs. clarity',
          explanation:
            'Dense grammar should make meaning more precise. If complexity hides the point, a simpler structure is more native-like.'
        }
      ],
      quickSummary: seed.quickSummary
    },
    practice: {
      quickChecks: [
        {
          question: `What is the main C2 decision in "${seed.title}"?`,
          answer: seed.coreRule,
          explanation: 'The C2 move is choosing the structure for its stylistic and communicative effect.'
        },
        {
          question: `Which risk should you avoid when using ${seed.title.toLowerCase()}?`,
          answer: firstMistake.mistake,
          explanation: firstMistake.whyWrong
        },
        {
          question: 'What should advanced grammar protect above all?',
          answer: 'Clarity, precision, and register fit.',
          explanation: 'C2 grammar is not decoration; it is controlled meaning.'
        }
      ],
      fillInTheBlank: [
        {
          sentence: createBlankSentence(firstExample.german),
          answer: firstExample.german,
          explanation: 'Compare your version with the model sentence and check connector, case, and word order.'
        },
        {
          sentence: createBlankSentence(secondExample.german),
          answer: secondExample.german,
          explanation: 'The missing form carries register or stance; do not replace it mechanically.'
        }
      ],
      multipleChoice: [
        {
          question: 'Which sentence is the more polished C2 model?',
          options: [firstExample.german, firstMistake.mistake, secondMistake.mistake],
          correctIndex: 0,
          explanation: 'The model sentence combines grammatical accuracy with a clear register choice.'
        },
        {
          question: 'What is the best editing principle for C2 writing?',
          options: ['Use the longest possible sentence', 'Choose the structure that makes the point precise', 'Avoid all simple verbs'],
          correctIndex: 1,
          explanation: 'Native-like writing alternates density and clarity.'
        }
      ],
      sentenceBuild: [
        {
          prompt: 'Reformulate the idea in a precise, register-appropriate way.',
          correctAnswer: secondExample.german,
          explanation: 'Use the model as a reference for structure, not as a phrase to memorize blindly.'
        },
        {
          prompt: 'Create a concise C2 sentence using this topic.',
          correctAnswer: firstExample.german,
          explanation: 'Notice how the sentence foregrounds the important information.'
        }
      ]
    },
    reviewCards: [
      {
        front: `C2 principle: ${seed.title}`,
        back: seed.coreRule
      },
      {
        front: `Style risk in ${seed.title}`,
        back: firstMistake.whyWrong
      },
      {
        front: `Model phrase for ${seed.title}`,
        back: firstExample.german
      }
    ],
    relatedTopics: seed.relatedTopics,
    tags: seed.tags
  };
}

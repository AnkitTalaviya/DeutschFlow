import { GrammarTopic } from '../../../types/grammar';

type A2GrammarTopicInput = Omit<GrammarTopic, 'level' | 'lesson' | 'practice'> & {
  lesson: GrammarTopic['lesson'];
  practice: GrammarTopic['practice'];
};

export function createA2Topic(topic: A2GrammarTopicInput): GrammarTopic {
  return {
    ...topic,
    level: 'A2',
  };
}

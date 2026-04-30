import { GrammarTopic } from '../../../types/grammar';

export type C1GrammarTopicInput = Omit<GrammarTopic, 'level'>;

export function createC1Topic(topic: C1GrammarTopicInput): GrammarTopic {
  return {
    ...topic,
    level: 'C1',
  };
}

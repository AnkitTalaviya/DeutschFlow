import { GrammarTopic } from '../../../types/grammar';

export type B1GrammarTopicInput = Omit<GrammarTopic, 'level'>;

export function createB1Topic(topic: B1GrammarTopicInput): GrammarTopic {
  return {
    ...topic,
    level: 'B1',
  };
}

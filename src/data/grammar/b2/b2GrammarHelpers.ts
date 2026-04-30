import { GrammarTopic } from '../../../types/grammar';

export type B2GrammarTopicInput = Omit<GrammarTopic, 'level'>;

export function createB2Topic(topic: B2GrammarTopicInput): GrammarTopic {
  return {
    ...topic,
    level: 'B2',
  };
}

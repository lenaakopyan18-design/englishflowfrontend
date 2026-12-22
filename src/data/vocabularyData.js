import { ieltsTopicGroupsPart1 } from './ieltsVocabPart1';
import { ieltsTopicGroupsPart2 } from './ieltsVocabPart2';

const ieltsTopicGroups = [...ieltsTopicGroupsPart1, ...ieltsTopicGroupsPart2];

const posLabels = {
  n: 'noun',
  v: 'verb',
  adj: 'adjective',
  adv: 'adverb',
  prep: 'preposition',
  phr: 'phrase',
  idiom: 'idiom',
  'v/n': 'verb / noun',
  'adj/n': 'adjective / noun',
  'adv/adj': 'adverb / adjective',
};

const ieltsWords = ieltsTopicGroups.flatMap((group, gIdx) =>
  group.words.map(([word, pos, meaning, example], wIdx) => ({
    id: `ielts-${gIdx + 1}-${wIdx + 1}`,
    word,
    phonetic: '',
    partOfSpeech: posLabels[pos] || pos,
    level: group.level,
    topic: group.topic,
    usage: group.usage,
    meaning,
    example,
    source: 'IELTS Handbook',
  }))
);

export const vocabularyTopics = [
  'All',
  ...ieltsTopicGroups.map((g) => g.topic),
];

export const ieltsTopicNames = ieltsTopicGroups.map((g) => g.topic);

export const vocabularyWords = ieltsWords;

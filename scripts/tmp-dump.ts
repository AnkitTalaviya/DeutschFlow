import { loadC1GrammarTopics } from '../src/data/grammar/c1/index';

const topics = await loadC1GrammarTopics();
for (const t of topics) {
  const q = (t.practice.multipleChoice?.length ?? 0) + (t.practice.fillInTheBlank?.length ?? 0)
    + (t.practice.sentenceBuild?.length ?? 0);
  if (q >= 14) continue;
  console.log(`\n### ${t.id} — ${t.title} [${t.category}] q=${q}`);
  console.log(`core: ${t.lesson.coreRule}`);
  console.log(`MC: ${t.practice.multipleChoice?.map((x) => x.question).join(' | ')}`);
  console.log(`FB: ${t.practice.fillInTheBlank?.map((x) => `${x.sentence} => ${x.answer}`).join(' | ')}`);
  console.log(`SB: ${t.practice.sentenceBuild?.map((x) => x.correctAnswer).join(' | ')}`);
  console.log(`CK: ${t.practice.quickChecks.map((x) => x.question).join(' | ')}`);
}

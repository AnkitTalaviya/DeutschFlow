import { staleWhileRevalidate } from './contentCache';
import { learningContentApi, type BackendPhrasebookScenario } from '../api/index';

let allScenariosCache: BackendPhrasebookScenario[] | null = null;

async function getAllScenarios(): Promise<BackendPhrasebookScenario[]> {
  if (allScenariosCache) return allScenariosCache;
  return staleWhileRevalidate('phrasebook:all-scenarios', async () => {
    const data = await learningContentApi.phrasebook();
    allScenariosCache = data;
    return data;
  });
}

export async function getPhrasebookItems(category?: string) {
  const scenarios = await getAllScenarios();
  if (!category) {
    return scenarios.flatMap((s) =>
      s.phrases.map((p) => ({ ...p, $id: p.id, phraseId: p.id, phonetic: p.pronunciation })),
    );
  }
  const scenario = scenarios.find((s) => s.id === category);
  return (scenario?.phrases ?? []).map((p) => ({
    ...p,
    $id: p.id,
    phraseId: p.id,
    phonetic: p.pronunciation,
  }));
}

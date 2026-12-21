import { describe, expect, it } from 'vitest';

import { TUTOR_LESSONS } from '../../../../backend/src/content/tutor/lessons.generated';
import { buildTutorLessons } from '../../../../scripts/content/build-tutor-lessons';

describe('the tutor lesson library', () => {
  it('matches the grammar the app teaches (if not: npm run content:tutor)', async () => {
    const current = JSON.parse(JSON.stringify(await buildTutorLessons())) as typeof TUTOR_LESSONS;
    expect(TUTOR_LESSONS.map((l) => l.id)).toEqual(current.map((l) => l.id));
    const stale = current.filter((lesson, i) => JSON.stringify(lesson) !== JSON.stringify(TUTOR_LESSONS[i]));
    expect(stale.map((l) => l.id)).toEqual([]);
  }, 30_000);
});

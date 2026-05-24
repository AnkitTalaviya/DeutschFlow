/** Returns 0 when the stored streak is stale (last study was more than 1 day ago). */
export function effectiveStreak(streak: number, lastStudyDate: string | null | undefined): number {
  if (!lastStudyDate) return 0;
  const today = new Date().toISOString().slice(0, 10);
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  const yesterday = d.toISOString().slice(0, 10);
  return (lastStudyDate === today || lastStudyDate === yesterday) ? streak : 0;
}

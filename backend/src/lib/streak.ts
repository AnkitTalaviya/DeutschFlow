function utcDates() {
  const today = new Date().toISOString().slice(0, 10);
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - 1);
  const yesterday = d.toISOString().slice(0, 10);
  return { today, yesterday };
}

/** Returns 0 when the stored streak is stale (last study was more than 1 day ago). */
export function effectiveStreak(streak: number, lastStudyDate: string | null | undefined): number {
  if (!lastStudyDate) return 0;
  const { today, yesterday } = utcDates();
  return (lastStudyDate === today || lastStudyDate === yesterday) ? streak : 0;
}

/** True when lastStudyDate exists but is older than yesterday — streak needs resetting in DB. */
export function isStreakStale(lastStudyDate: string | null | undefined): boolean {
  if (!lastStudyDate) return false;
  const { today, yesterday } = utcDates();
  return lastStudyDate !== today && lastStudyDate !== yesterday;
}

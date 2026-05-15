export type VersionComparison = 'newer' | 'older' | 'equal';

/**
 * Compares two semver strings (MAJOR.MINOR.PATCH).
 * Returns 'newer' if a > b, 'older' if a < b, 'equal' otherwise.
 */
export function compareVersions(a: string, b: string): VersionComparison {
  const parts = (v: string) =>
    v
      .split('.')
      .slice(0, 3)
      .map(p => Math.max(0, parseInt(p, 10) || 0));

  const [aMaj, aMin, aPat] = parts(a);
  const [bMaj, bMin, bPat] = parts(b);

  if (aMaj !== bMaj) return aMaj > bMaj ? 'newer' : 'older';
  if (aMin !== bMin) return aMin > bMin ? 'newer' : 'older';
  if (aPat !== bPat) return aPat > bPat ? 'newer' : 'older';
  return 'equal';
}

/** Returns true when `version` is >= `minimum`. */
export function meetsMinimum(version: string, minimum: string): boolean {
  const cmp = compareVersions(version, minimum);
  return cmp === 'equal' || cmp === 'newer';
}

/** Returns true when `version` is >= `latest`. */
export function isUpToDate(version: string, latest: string): boolean {
  return meetsMinimum(version, latest);
}

/**
 * German facts the dataset builders have to agree on.
 *
 * This list lived inside the gender builder until the correction builder produced
 * "Der Gehalt wird monatlich überwiesen." as an example of WRONG German. It is not
 * wrong — der Gehalt (content, proportion) is a real word, so the item would have
 * punished a model for being right. Any builder that reasons about a noun's gender
 * needs the same exclusions, so they live here.
 */

/**
 * Nouns whose gender genuinely depends on which word you mean. Every entry was
 * confirmed present in the content database before being listed — this is not a
 * speculative blocklist.
 *
 *   der Leiter (leader) / die Leiter (ladder)      der Teil (portion) / das Teil (part)
 *   das Möbel (item) / die Möbel (furniture)       der See (lake) / die See (sea)
 *   das Schild (sign) / der Schild (shield)        das Tor (gate) / der Tor (fool)
 *   die Steuer (tax) / das Steuer (wheel)          das Gehalt (salary) / der Gehalt (content)
 *   der Moment (instant) / das Moment (factor)     der Kunde (customer) / die Kunde (tidings)
 *   der Laster (truck) / das Laster (vice)         die Weise (manner) / der Weise (wise man)
 *   der Flur (hallway) / die Flur (open field)     der Junge (boy) / das Junge (animal young)
 *   der/das Joghurt, Liter, Meter                  der Bauer (farmer) / das Bauer (birdcage)
 *
 * Asking for "the" article of any of these, or injecting the other one as an "error",
 * scores correct German as wrong. That is a dataset bug, and a dataset bug outranks any
 * model result.
 */
export const AMBIGUOUS_GENDER = new Set([
  'Leiter', 'Teil', 'Möbel', 'See', 'Schild', 'Tor', 'Steuer', 'Gehalt', 'Moment',
  'Kunde', 'Laster', 'Weise', 'Flur', 'Junge', 'Joghurt', 'Liter', 'Meter', 'Bauer',
  'Messer',
]);

/**
 * Stricter check, for compounds. A compound takes its gender from its last element, and
 * while most inherit a single settled gender (das Straßenschild only), some inherit the
 * mess: der Ersatzteil is attested alongside das Ersatzteil.
 *
 * Use this wherever the dataset asserts something is DEFINITELY WRONG — the correction
 * suite injects an error and claims no valid reading exists, so it cannot afford a
 * maybe. The plain set above is enough where the dataset only asserts that the shipped
 * gender is RIGHT, which a compound does not endanger.
 *
 * It over-excludes, and that is the intended direction: losing a few usable sentences
 * costs nothing, while one "error" that is really correct German poisons the
 * false-positive rate this suite exists to measure.
 */
export function hasAmbiguousGender(noun: string): boolean {
  if (AMBIGUOUS_GENDER.has(noun)) return true;

  // Case-insensitively: a compound lowercases its second element, so Straßenschild
  // ends with "schild", not "Schild". Comparing case-sensitively made this whole
  // function a no-op for every compound it was written to catch.
  const lower = noun.toLowerCase();

  return [...AMBIGUOUS_GENDER].some(
    (base) => noun.length > base.length && lower.endsWith(base.toLowerCase()),
  );
}

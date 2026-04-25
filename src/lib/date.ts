function padDatePart(value: number) {
  return String(value).padStart(2, '0');
}

export function getLocalISODate(date = new Date()) {
  return `${date.getFullYear()}-${padDatePart(date.getMonth() + 1)}-${padDatePart(date.getDate())}`;
}

export function getShiftedLocalISODate(daysOffset: number, baseDate = new Date()) {
  const shifted = new Date(baseDate);
  shifted.setDate(shifted.getDate() + daysOffset);
  return getLocalISODate(shifted);
}

export function getDailyVocabularyCacheKey(level: string, date = new Date()) {
  return `daily_vocab_${getLocalISODate(date)}_${level}`;
}

export function getLegacyDailyVocabularyCacheKey(level: string, date = new Date()) {
  return `daily_vocab_${date.toDateString()}_${level}`;
}

export function getDailyVocabularyDocId(level: string, date = new Date()) {
  return `${getLocalISODate(date)}__${level}`;
}

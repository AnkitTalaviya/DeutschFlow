/**
 * Fluency signals measured from a speech-recognition session.
 *
 * Everything here is computed in code, deliberately. Speaking rate, pause length and
 * word count are arithmetic — asking a language model to estimate them from a transcript
 * would be inventing numbers it cannot know, which is exactly what the old speaking
 * feedback did when it asked for "notes on fluency and delivery" from normalised text.
 *
 * The model's job is to interpret these numbers for a learner. Measuring them is not
 * its job.
 *
 * WHAT THIS CANNOT SEE, and says so rather than implying otherwise:
 *
 *   - PRONUNCIATION. The Web Speech API returns words, not phonemes. Nothing here can
 *     tell whether the learner's "ö" was right, and no amount of transcript analysis
 *     will change that. Phoneme scoring needs forced alignment.
 *   - Most hesitation. Recognisers drop "ähm" as noise, so a filler count is a FLOOR,
 *     never a total.
 *   - Exact pause boundaries. Pauses are inferred from gaps between recognition events,
 *     which is approximate and varies by engine.
 */

/** A silence longer than this counts as a pause worth mentioning. */
const PAUSE_THRESHOLD_MS = 1_500;

/** Below this, words-per-minute is arithmetic noise rather than a speaking rate. */
const MIN_DURATION_FOR_RATE_S = 5;

/**
 * Unambiguous hesitation sounds only.
 *
 * "also", "halt", "irgendwie" and "quasi" are deliberately NOT here. They are real
 * German words with real jobs, and counting them as hesitation would flag correct
 * speech as a defect — the same false-positive trap the writing feedback avoids.
 */
const HESITATION = /^(äh+|ähm+|öh+|öhm+|hm+|mhm+|ähem)$/i;

export interface SpeechTimeline {
  /** performance.now()-style ms when recording began. */
  startedAt: number;
  endedAt: number;
  /** ms timestamps at which the recogniser reported speech, interim or final. */
  activityAt: number[];
}

export interface FluencySignals {
  durationSeconds: number;
  wordCount: number;
  /** null when the sample is too short for the number to mean anything. */
  wordsPerMinute: number | null;
  pauseCount: number;
  longestPauseSeconds: number;
  /** Hesitation sounds that survived transcription. A floor, not a total. */
  hesitationMarkers: string[];
  /** Immediately repeated words — "ich ich". Possible, not certain: ASR repeats too. */
  possibleRepetitions: string[];
  /** Plain-language limits, meant to be shown or passed to the model verbatim. */
  caveats: string[];
}

export function countWords(transcript: string): string[] {
  return transcript
    .split(/[\s.,!?;:—–]+/)
    .map((w) => w.trim())
    .filter(Boolean);
}

/** Gaps between consecutive recognition events, in ms, above the pause threshold. */
function findPauses(timeline: SpeechTimeline): number[] {
  const marks = [...timeline.activityAt].sort((a, b) => a - b);
  if (marks.length < 2) return [];

  const gaps: number[] = [];
  for (let i = 1; i < marks.length; i += 1) {
    const gap = marks[i] - marks[i - 1];
    if (gap >= PAUSE_THRESHOLD_MS) gaps.push(gap);
  }
  return gaps;
}

export function analyzeFluency(transcript: string, timeline: SpeechTimeline): FluencySignals {
  const words = countWords(transcript);
  const durationSeconds = Math.max(0, (timeline.endedAt - timeline.startedAt) / 1000);

  const pauses = findPauses(timeline);

  const hesitationMarkers = words.filter((w) => HESITATION.test(w));

  const possibleRepetitions: string[] = [];
  for (let i = 1; i < words.length; i += 1) {
    if (words[i].toLowerCase() === words[i - 1].toLowerCase()) {
      possibleRepetitions.push(words[i]);
    }
  }

  const caveats = [
    'Pronunciation was not assessed. Speech recognition returns words, not sounds.',
    'Hesitation sounds are often removed by the recogniser, so the count is a minimum.',
  ];
  if (timeline.activityAt.length < 2) {
    caveats.push('Pause timing was unavailable for this recording.');
  } else {
    caveats.push('Pause lengths are approximate, inferred from recognition timing.');
  }
  if (durationSeconds < MIN_DURATION_FOR_RATE_S) {
    caveats.push('The recording was too short to judge speaking rate.');
  }

  return {
    durationSeconds: Number(durationSeconds.toFixed(1)),
    wordCount: words.length,
    wordsPerMinute:
      durationSeconds >= MIN_DURATION_FOR_RATE_S && words.length > 0
        ? Math.round((words.length / durationSeconds) * 60)
        : null,
    pauseCount: pauses.length,
    longestPauseSeconds: pauses.length > 0
      ? Number((Math.max(...pauses) / 1000).toFixed(1))
      : 0,
    hesitationMarkers,
    possibleRepetitions,
    caveats,
  };
}

/**
 * Collects timing while a recognition session runs.
 *
 * Deliberately dumb: it records when speech was reported and nothing else, so the
 * component does not accumulate timing logic and the analysis stays testable without a
 * microphone.
 */
export function createFluencyTracker(now: () => number = () => Date.now()) {
  const startedAt = now();
  const activityAt: number[] = [];

  return {
    /** Call on every interim or final recognition result. */
    mark(): void {
      activityAt.push(now());
    },
    finish(): SpeechTimeline {
      return { startedAt, endedAt: now(), activityAt: [...activityAt] };
    },
  };
}

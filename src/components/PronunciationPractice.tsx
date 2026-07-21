import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Mic, MicOff, Volume2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { useLearningSession } from '../hooks/useLearningSession';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { claimDailyReward, PRONUNCIATION_BATCH, recordActivity } from '../lib/progress/activityRewards';
import { getPronunciationWords, type PronunciationDifficulty, type PronunciationItem } from '../data/pronunciationWords';
import type { CEFRLevel } from '../types';

const LEARN_PRONUNCIATION_INTENT_KEY = 'sprako:pronunciation:learnFocus';

interface LearnPronunciationIntent {
  chapterId?: string;
  chapterTitle?: string;
  level?: CEFRLevel;
  focus?: string[];
  items?: PronunciationItem[];
}

function pickRandom<T>(arr: T[], exclude?: T): T {
  if (arr.length <= 1) return arr[0];
  const pool = arr.filter((item) => item !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function PronunciationPractice() {
  const { t } = useTranslation();
  const { profile, user } = useAuth();
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
  const ls = useLearningSession();
  const nativeSpeechRecognition = Capacitor.isNativePlatform();
  const level = (profile?.level as CEFRLevel) ?? 'A1';

  const [difficulty, setDifficulty] = useState<PronunciationDifficulty>('normal');
  const [learnIntent, setLearnIntent] = useState<LearnPronunciationIntent | null>(null);
  const [currentItem, setCurrentItem] = useState(() => {
    const pool = getPronunciationWords(level, 'normal');
    return pickRandom(pool);
  });
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognitionGuesses, setRecognitionGuesses] = useState<string[]>([]);
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const [recognitionSupported, setRecognitionSupported] = useState(nativeSpeechRecognition);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  // Batch Appwrite writes: fire once per PRONUNCIATION_BATCH successes (avoid write spam)
  const pronunciationSuccessRef = useRef(0);
  const pronunciationAwardCountRef = useRef(0);
  // Accumulate XP for the current Appwrite batch
  const batchXpRef = useRef(0);
  const customPool = learnIntent?.items?.length ? learnIntent.items : null;
  const activePool = customPool ?? getPronunciationWords(level, difficulty);

  const loadNext = useCallback((nextDifficulty?: PronunciationDifficulty) => {
    const d = nextDifficulty ?? difficulty;
    const pool = customPool ?? getPronunciationWords(level, d);
    setCurrentItem((prev) => pickRandom(pool, prev));
    setTranscript('');
    setRecognitionGuesses([]);
    setResult(null);
    setRecognitionError(null);
  }, [customPool, difficulty, level]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const rawIntent = window.sessionStorage.getItem(LEARN_PRONUNCIATION_INTENT_KEY);
    if (!rawIntent) {
      return;
    }

    window.sessionStorage.removeItem(LEARN_PRONUNCIATION_INTENT_KEY);

    try {
      const intent = JSON.parse(rawIntent) as LearnPronunciationIntent;
      const items = Array.isArray(intent.items)
        ? intent.items.filter((item) => item?.word && item?.translation)
        : [];

      if (items.length > 0) {
        setLearnIntent({ ...intent, items });
        setCurrentItem(pickRandom(items));
        setDifficulty('normal');
      }
    } catch {
      setLearnIntent(null);
    }
  }, []);

  useEffect(() => {
    if (customPool) {
      return;
    }

    setCurrentItem((current) => (activePool.includes(current) ? current : pickRandom(activePool)));
  }, [activePool, customPool]);

  const switchDifficulty = (next: PronunciationDifficulty) => {
    setDifficulty(next);
    loadNext(next);
  };

  const evaluateTranscript = useCallback((spokenValue: string, guesses: string[] = []) => {
    const cleanedGuesses = Array.from(
      new Set(
        guesses
          .map((guess) => guess.trim().toLowerCase())
          .filter(Boolean),
      ),
    ).slice(0, 3);
    const spoken = (spokenValue.trim().toLowerCase() || cleanedGuesses[0] || '').trim();

    setRecognitionGuesses(cleanedGuesses);

    if (!spoken) {
      setRecognitionError('I could not understand that attempt. Try again a little closer to the microphone.');
      return;
    }

    setTranscript(spoken);
    const target = currentItem.word.toLowerCase();
    const firstTarget = target.split(' ')[0];
    const outcome = spoken.includes(firstTarget) ? 'success' : 'fail';
    setResult(outcome);

    ls.signalInteraction();

    // Award per-attempt XP immediately (shown in toast, capped by attention score)
    const eventType = outcome === 'success' ? 'pronunciation_success' : 'pronunciation_fail';
    const award = ls.trackEvent(eventType);
    if (award) batchXpRef.current += award.finalXp;

    // Write to Appwrite only every PRONUNCIATION_BATCH successes to avoid write spam
    if (outcome === 'success' && user) {
      pronunciationSuccessRef.current += 1;
      const batchesDue = Math.floor(pronunciationSuccessRef.current / PRONUNCIATION_BATCH);
      if (batchesDue > pronunciationAwardCountRef.current) {
        pronunciationAwardCountRef.current = batchesDue;
        if (claimDailyReward(`pronunciation:${batchesDue}`)) {
          const batchXp = batchXpRef.current;
          batchXpRef.current = 0;
          void recordActivity({
            uid: user.uid,
            activityType: 'pronunciation',
            theme: `pronunciation:session:${batchesDue}`,
            xpEarned: batchXp > 0 ? batchXp : 15,
          });
        }
      }
    }
  }, [currentItem.word, ls, user]);

  useEffect(() => {
    if (nativeSpeechRecognition) {
      let cancelled = false;

      SpeechRecognition.available()
        .then(({ available }) => {
          if (cancelled) return;
          setRecognitionSupported(available);
          if (!available) {
            setRecognitionError(t('pronunciation.speechUnavailable'));
          }
        })
        .catch(() => {
          if (cancelled) return;
          setRecognitionSupported(false);
          setRecognitionError(t('pronunciation.speechUnavailable'));
        });

      return () => {
        cancelled = true;
        void SpeechRecognition.stop().catch(() => undefined);
      };
    }

    const WebSpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!WebSpeechRecognition) {
      recognitionRef.current = null;
      setRecognitionSupported(false);
      return;
    }

    setRecognitionSupported(true);

    const recognition = new WebSpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const spoken = event.results[0][0].transcript;
      evaluateTranscript(spoken);
      setIsListening(false);
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      const errorCode = typeof event?.error === 'string' ? event.error : '';
      if (errorCode === 'not-allowed' || errorCode === 'service-not-allowed') {
        setRecognitionError(t('pronunciation.micBlocked'));
        return;
      }

      if (errorCode === 'no-speech') {
        setRecognitionError(t('pronunciation.noSpeechDetected'));
        return;
      }

      setRecognitionError(t('pronunciation.speechFailed'));
    };
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
  }, [evaluateTranscript, nativeSpeechRecognition]);

  const toggleListening = async () => {
    if (nativeSpeechRecognition) {
      if (isListening) {
        await SpeechRecognition.stop().catch(() => undefined);
        setIsListening(false);
        return;
      }

      setTranscript('');
      setRecognitionGuesses([]);
      setResult(null);
      setRecognitionError(null);

      try {
        const { available } = await SpeechRecognition.available();
        if (!available) {
          setRecognitionSupported(false);
          setRecognitionError(t('pronunciation.speechUnavailable'));
          return;
        }

        const currentPermission = await SpeechRecognition.checkPermissions();
        let speechPermission = currentPermission.speechRecognition;

        if (speechPermission !== 'granted') {
          const requestedPermission = await SpeechRecognition.requestPermissions();
          speechPermission = requestedPermission.speechRecognition;
        }

        if (speechPermission !== 'granted') {
          setRecognitionError(t('pronunciation.micBlocked'));
          return;
        }

        setRecognitionSupported(true);
        setIsListening(true);

        const response = await SpeechRecognition.start({
          language: 'de-DE',
          maxResults: 3,
          prompt: 'Sprechen Sie jetzt',
          partialResults: false,
          popup: false,
        });

        evaluateTranscript(response.matches?.[0] ?? '', response.matches ?? []);
      } catch (error) {
        console.error('Native speech recognition failed:', error);
        setRecognitionError(error instanceof Error ? error.message : t('pronunciation.speechFailed'));
      } finally {
        setIsListening(false);
      }
      return;
    }

    if (!recognitionRef.current) {
      setRecognitionSupported(false);
      setRecognitionError(t('pronunciation.speechUnavailableYet'));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      setRecognitionGuesses([]);
      setResult(null);
      setRecognitionError(null);
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
        setRecognitionError(t('pronunciation.speechCouldNotStart'));
      }
    }
  };

  const playAudio = async () => {
    await speak(currentItem.word, { lang: 'de-DE', rate: 0.85 });
  };

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Difficulty toggle */}
      {customPool ? (
        <div className="max-w-sm rounded-2xl bg-df-coral/10 px-4 py-3 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.24em] text-df-coral dark:text-df-coral">
            {t('pronunciation.chapterFocus')}
          </p>
          <p className="mt-1 text-xs font-bold text-df-tx2">
            {learnIntent?.chapterTitle}
          </p>
          {learnIntent?.focus?.length ? (
            <p className="mt-1 text-[11px] font-medium text-df-tx4">
              {learnIntent.focus.join(' · ')}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-df-s2 p-1">
          {(['normal', 'hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => switchDifficulty(d)}
              className={cn(
                'rounded-xl px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all',
                difficulty === d
                  ? 'text-df-coral shadow-sm bg-df-s1 dark:text-df-coral'
                  : 'text-df-tx4 hover:text-df-tx2 dark:hover:text-df-tx4',
              )}
            >
              {d === 'normal' ? t('pronunciation.difficultyNormal') : t('pronunciation.difficultyHard')}
            </button>
          ))}
        </div>
      )}

      {/* Card */}
      <div className="w-full max-w-sm rounded-[2.5rem] border border-df-line p-6 shadow-xl bg-df-s1">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.28em] text-df-tx4">
            {customPool
              ? `${learnIntent?.level ?? level} · ${t('pronunciation.focused')}`
              : `${level} · ${difficulty === 'hard' ? t('pronunciation.difficultyHard') : t('pronunciation.difficultyNormal')}`}
          </p>

          <div className="space-y-2">
            <h2 className="wrap-anywhere text-4xl font-black italic tracking-tight text-df-tx">
              {currentItem.word}
            </h2>
            <p className="text-sm font-bold tracking-[0.18em] text-df-coral dark:text-df-coral">
              [{currentItem.pronunciation}]
            </p>
            <p className="text-xs font-medium text-df-tx4">
              {currentItem.translation}
            </p>
          </div>

          <button
            onClick={() => void playAudio()}
            className="flex items-center gap-2 rounded-2xl border border-df-line bg-df-s2 px-5 py-2.5 text-sm font-bold text-df-coral transition-colors hover:bg-df-coral/10 dark:text-df-coral dark:hover:bg-slate-700"
          >
            <Volume2 size={18} />
            {t('pronunciation.playAudio')}
          </button>

          {(speechError || mobileTip) && (
            <p className={cn(
              'rounded-2xl px-4 py-3 text-xs font-medium',
              speechError
                ? 'bg-df-rose/10 text-df-rose dark:text-df-rose'
                : 'bg-df-s2 text-df-tx3 bg-df-s2/70',
            )}>
              {speechError ?? mobileTip}
            </p>
          )}

          {/* Mic button */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => void toggleListening()}
              disabled={!recognitionSupported}
              className={cn(
                'relative flex h-24 w-24 items-center justify-center rounded-full shadow-lg transition-all',
                !recognitionSupported
                  ? 'cursor-not-allowed bg-slate-300 bg-df-s3'
                  : isListening
                  ? 'bg-red-500'
                  : result === 'success'
                    ? 'bg-df-mint'
                    : result === 'fail'
                      ? 'bg-df-rose/10'
                      : 'bg-df-coral hover:bg-df-coral-dim',
              )}
            >
              {isListening ? <MicOff size={32} className="text-white" /> : <Mic size={32} className="text-white" />}
              {isListening && (
                <motion.div
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="absolute inset-0 rounded-full bg-red-400"
                />
              )}
            </motion.button>
          </div>

          {/* Feedback */}
          <div className="flex flex-col items-center gap-2">
            {isListening && (
              <p className="animate-bounce text-sm font-bold text-df-coral">
                Sprechen Sie jetzt…
              </p>
            )}
            {transcript && !isListening && (
              <div className="w-full max-w-xs rounded-2xl bg-df-s2 px-4 py-3 text-left bg-df-s2/80">
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-df-tx4">
                  {t('pronunciation.iHeard')}
                </p>
                <p className="mt-1 text-sm font-black text-df-tx">
                  "{transcript}"
                </p>
                {recognitionGuesses.length > 1 && (
                  <p className="mt-1 text-[11px] font-medium text-df-tx4">
                    {t('pronunciation.otherGuesses', { guesses: recognitionGuesses.slice(1).map((guess) => `"${guess}"`).join(', ') })}
                  </p>
                )}
              </div>
            )}
            {result === 'success' && (
              <div className="flex items-center gap-2 font-black uppercase tracking-widest text-df-mint dark:text-df-mint">
                <CheckCircle2 size={18} />
                <span className="text-sm">Exzellent!</span>
              </div>
            )}
            {result === 'fail' && (
              <>
                <div className="flex items-center gap-2 font-black uppercase tracking-widest text-df-rose dark:text-df-rose">
                  <XCircle size={18} />
                  <span className="text-sm">Versuchen Sie es noch einmal</span>
                </div>
                <p className="max-w-xs text-xs font-medium text-df-tx4">
                  {t('pronunciation.targetRetry', { word: currentItem.word })}
                </p>
              </>
            )}
            {recognitionError && !isListening && (
              <p className="max-w-xs text-xs font-medium text-df-rose dark:text-df-rose">
                {recognitionError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Next word */}
      <button
        onClick={() => loadNext()}
        className="flex items-center gap-2 rounded-2xl border border-df-line px-6 py-3 text-[10px] font-black uppercase tracking-widest text-df-tx3 shadow-sm transition-all hover:border-df-coral/25 hover:text-df-coral bg-df-s1 dark:hover:text-df-coral"
      >
        {customPool ? t('pronunciation.nextFocusWord') : t('pronunciation.nextWord')}
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

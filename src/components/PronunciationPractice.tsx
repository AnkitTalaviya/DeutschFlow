import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Volume2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { ACTIVITY_XP, claimDailyReward, PRONUNCIATION_BATCH, recordActivity } from '../lib/progress/activityRewards';
import { getPronunciationWords, type PronunciationDifficulty, type PronunciationItem } from '../data/pronunciationWords';
import type { CEFRLevel } from '../types';

const LEARN_PRONUNCIATION_INTENT_KEY = 'deutschflow:pronunciation:learnFocus';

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
  const { profile, user } = useAuth();
  const { speak, error: speechError, mobileTip } = useSpeechSynthesis();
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
  // Track successes to award XP every PRONUNCIATION_BATCH correct answers
  const pronunciationSuccessRef = useRef(0);
  const pronunciationAwardCountRef = useRef(0);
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

    if (outcome === 'success' && user) {
      pronunciationSuccessRef.current += 1;
      const batchesDue = Math.floor(pronunciationSuccessRef.current / PRONUNCIATION_BATCH);
      if (batchesDue > pronunciationAwardCountRef.current) {
        pronunciationAwardCountRef.current = batchesDue;
        // Cap at a few awards per day so it can't be farmed indefinitely
        if (claimDailyReward(`pronunciation:${batchesDue}`)) {
          void recordActivity({
            uid: user.uid,
            activityType: 'pronunciation',
            theme: `pronunciation:session:${batchesDue}`,
            xpEarned: ACTIVITY_XP.pronunciation_session,
          });
        }
      }
    }
  }, [currentItem.word, user]);

  useEffect(() => {
    if (nativeSpeechRecognition) {
      let cancelled = false;

      SpeechRecognition.available()
        .then(({ available }) => {
          if (cancelled) return;
          setRecognitionSupported(available);
          if (!available) {
            setRecognitionError('Speech recognition is not available on this device. You can still use the speaker to practice.');
          }
        })
        .catch(() => {
          if (cancelled) return;
          setRecognitionSupported(false);
          setRecognitionError('Speech recognition is not available on this device. You can still use the speaker to practice.');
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
        setRecognitionError('Microphone permission is blocked. Allow microphone access for DeutschFlow AI in Android app settings.');
        return;
      }

      if (errorCode === 'no-speech') {
        setRecognitionError('I did not hear anything. Try again near the microphone.');
        return;
      }

      setRecognitionError('Speech recognition could not start on this device.');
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
          setRecognitionError('Speech recognition is not available on this device. You can still use the speaker to practice.');
          return;
        }

        const currentPermission = await SpeechRecognition.checkPermissions();
        let speechPermission = currentPermission.speechRecognition;

        if (speechPermission !== 'granted') {
          const requestedPermission = await SpeechRecognition.requestPermissions();
          speechPermission = requestedPermission.speechRecognition;
        }

        if (speechPermission !== 'granted') {
          setRecognitionError('Microphone permission is blocked. Allow microphone access for DeutschFlow AI in Android app settings.');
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
        setRecognitionError(error instanceof Error ? error.message : 'Speech recognition could not start on this device.');
      } finally {
        setIsListening(false);
      }
      return;
    }

    if (!recognitionRef.current) {
      setRecognitionSupported(false);
      setRecognitionError('Speech recognition is not available on this device yet. You can still use the speaker to practice.');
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
        setRecognitionError('Speech recognition could not start. Check microphone permission and try again.');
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
        <div className="max-w-sm rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-4 py-3 text-center dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
          <p className="text-[9px] font-black uppercase tracking-[0.24em] text-[#C9A24E]">
            Chapter Focus
          </p>
          <p className="mt-1 text-xs font-bold text-[#0E2547] dark:text-[#FAF6EC]">
            {learnIntent?.chapterTitle}
          </p>
          {learnIntent?.focus?.length ? (
            <p className="mt-1 text-[11px] font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {learnIntent.focus.join(' · ')}
            </p>
          ) : null}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] p-1 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
          {(['normal', 'hard'] as const).map((d) => (
            <button
              key={d}
              onClick={() => switchDifficulty(d)}
              className={cn(
                'rounded-full px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all',
                difficulty === d
                  ? 'bg-[#0E2547] text-[#FAF6EC] dark:bg-[#C9A24E] dark:text-[#0E2547]'
                  : 'text-[rgba(14,37,71,0.38)] hover:text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.38)] dark:hover:text-[rgba(250,246,236,0.55)]',
              )}
            >
              {d === 'normal' ? 'Normal' : 'Hard'}
            </button>
          ))}
        </div>
      )}

      {/* Card */}
      <div className="w-full max-w-sm rounded-2xl border border-[rgba(14,37,71,0.10)] bg-white p-6 dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A]">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.28em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
            {customPool
              ? `${learnIntent?.level ?? level} · Focused`
              : `${level} · ${difficulty === 'hard' ? 'Hard' : 'Normal'}`}
          </p>

          <div className="space-y-2">
            <h2 className="wrap-anywhere text-4xl font-serif font-semibold tracking-[-0.02em] text-[#0E2547] dark:text-[#FAF6EC]">
              {currentItem.word}
            </h2>
            <p className="text-sm font-bold tracking-[0.18em] text-[#C9A24E]">
              [{currentItem.pronunciation}]
            </p>
            <p className="text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
              {currentItem.translation}
            </p>
          </div>

          <button
            onClick={() => void playAudio()}
            className="flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-5 py-2.5 text-sm font-bold text-[#0E2547] transition-colors hover:border-[#C9A24E] hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[#FAF6EC] dark:hover:border-[#C9A24E] dark:hover:text-[#C9A24E]"
          >
            <Volume2 size={18} />
            Play audio
          </button>

          {(speechError || mobileTip) && (
            <p className={cn(
              'rounded-2xl px-4 py-3 text-xs font-medium',
              speechError
                ? 'border border-[#B3232A]/20 bg-[#B3232A]/10 text-[#B3232A] dark:bg-[#B3232A]/20 dark:text-red-300'
                : 'border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] text-[rgba(14,37,71,0.55)] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547] dark:text-[rgba(250,246,236,0.55)]',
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
                'relative flex h-24 w-24 items-center justify-center rounded-full transition-all',
                !recognitionSupported
                  ? 'cursor-not-allowed bg-[rgba(14,37,71,0.10)] dark:bg-[rgba(250,246,236,0.10)]'
                  : isListening
                  ? 'bg-[#B3232A]'
                  : result === 'success'
                    ? 'bg-[#3B7A4D]'
                    : result === 'fail'
                      ? 'bg-[#B3232A]'
                      : 'bg-[#0E2547] hover:opacity-90 dark:bg-[#C9A24E]',
              )}
            >
              {isListening ? <MicOff size={32} className="text-white" /> : <Mic size={32} className={cn('text-white', !recognitionSupported && 'dark:text-[#0E2547]')} />}
              {isListening && (
                <motion.div
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ repeat: Infinity, duration: 1.4 }}
                  className="absolute inset-0 rounded-full bg-[#B3232A]/60"
                />
              )}
            </motion.button>
          </div>

          {/* Feedback */}
          <div className="flex flex-col items-center gap-2">
            {isListening && (
              <p className="animate-bounce text-sm font-bold text-[#C9A24E]">
                Sprechen Sie jetzt…
              </p>
            )}
            {transcript && !isListening && (
              <div className="w-full max-w-xs rounded-2xl border border-[rgba(14,37,71,0.10)] bg-[#FAF6EC] px-4 py-3 text-left dark:border-[rgba(250,246,236,0.10)] dark:bg-[#0E2547]">
                <p className="text-[9px] font-black uppercase tracking-[0.22em] text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                  I heard
                </p>
                <p className="mt-1 text-sm font-black text-[#0E2547] dark:text-[#FAF6EC]">
                  "{transcript}"
                </p>
                {recognitionGuesses.length > 1 && (
                  <p className="mt-1 text-[11px] font-medium text-[rgba(14,37,71,0.38)] dark:text-[rgba(250,246,236,0.38)]">
                    Other guesses: {recognitionGuesses.slice(1).map((guess) => `"${guess}"`).join(', ')}
                  </p>
                )}
              </div>
            )}
            {result === 'success' && (
              <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[#3B7A4D] dark:text-emerald-300">
                <CheckCircle2 size={18} />
                <span className="text-sm">Exzellent!</span>
              </div>
            )}
            {result === 'fail' && (
              <>
                <div className="flex items-center gap-2 font-black uppercase tracking-widest text-[#B3232A] dark:text-red-300">
                  <XCircle size={18} />
                  <span className="text-sm">Versuchen Sie es noch einmal</span>
                </div>
                <p className="max-w-xs text-xs font-medium text-[rgba(14,37,71,0.55)] dark:text-[rgba(250,246,236,0.55)]">
                  Target: "{currentItem.word}". Try matching the first sound and rhythm.
                </p>
              </>
            )}
            {recognitionError && !isListening && (
              <p className="max-w-xs text-xs font-medium text-[#B3232A] dark:text-red-300">
                {recognitionError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Next word */}
      <button
        onClick={() => loadNext()}
        className="flex items-center gap-2 rounded-full border border-[rgba(14,37,71,0.10)] bg-white px-6 py-3 text-[10px] font-black uppercase tracking-widest text-[rgba(14,37,71,0.55)] transition-all hover:border-[#C9A24E] hover:text-[#C9A24E] dark:border-[rgba(250,246,236,0.10)] dark:bg-[#16315A] dark:text-[rgba(250,246,236,0.55)] dark:hover:border-[#C9A24E] dark:hover:text-[#C9A24E]"
      >
        {customPool ? 'Next focus word' : 'Next word'}
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

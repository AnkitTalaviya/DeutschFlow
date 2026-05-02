import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Volume2, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';
import { getPronunciationWords, type PronunciationDifficulty } from '../data/pronunciationWords';
import type { CEFRLevel } from '../types';

function pickRandom<T>(arr: T[], exclude?: T): T {
  if (arr.length <= 1) return arr[0];
  const pool = arr.filter((item) => item !== exclude);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function PronunciationPractice() {
  const { profile } = useAuth();
  const level = (profile?.level as CEFRLevel) ?? 'A1';

  const [difficulty, setDifficulty] = useState<PronunciationDifficulty>('normal');
  const [currentItem, setCurrentItem] = useState(() => {
    const pool = getPronunciationWords(level, 'normal');
    return pickRandom(pool);
  });
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const recognitionRef = useRef<any>(null);

  const loadNext = useCallback((nextDifficulty?: PronunciationDifficulty) => {
    const d = nextDifficulty ?? difficulty;
    const pool = getPronunciationWords(level, d);
    setCurrentItem((prev) => pickRandom(pool, prev));
    setTranscript('');
    setResult(null);
  }, [difficulty, level]);

  const switchDifficulty = (next: PronunciationDifficulty) => {
    setDifficulty(next);
    loadNext(next);
  };

  useEffect(() => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'de-DE';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const spoken = event.results[0][0].transcript.trim().toLowerCase();
      setTranscript(spoken);
      const target = currentItem.word.toLowerCase();
      const firstTarget = target.split(' ')[0];
      setResult(spoken.includes(firstTarget) ? 'success' : 'fail');
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
  }, [currentItem]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      setResult(null);
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const playAudio = () => {
    const utterance = new SpeechSynthesisUtterance(currentItem.word);
    utterance.lang = 'de-DE';
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Difficulty toggle */}
      <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-100 p-1 dark:bg-slate-800">
        {(['normal', 'hard'] as const).map((d) => (
          <button
            key={d}
            onClick={() => switchDifficulty(d)}
            className={cn(
              'rounded-xl px-6 py-2.5 text-[10px] font-black uppercase tracking-widest transition-all',
              difficulty === d
                ? 'bg-white text-indigo-600 shadow-sm dark:bg-slate-900 dark:text-indigo-300'
                : 'text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300',
            )}
          >
            {d === 'normal' ? 'Normal' : 'Hard'}
          </button>
        ))}
      </div>

      {/* Card */}
      <div className="w-full max-w-sm rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-[9px] font-black uppercase tracking-[0.28em] text-slate-400 dark:text-slate-500">
            {level} · {difficulty === 'hard' ? 'Hard' : 'Normal'}
          </p>

          <div className="space-y-2">
            <h2 className="wrap-anywhere text-4xl font-black italic tracking-tight text-slate-900 dark:text-white">
              {currentItem.word}
            </h2>
            <p className="text-sm font-bold tracking-[0.18em] text-indigo-400 dark:text-indigo-500">
              [{currentItem.pronunciation}]
            </p>
            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
              {currentItem.translation}
            </p>
          </div>

          <button
            onClick={playAudio}
            className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-slate-50 px-5 py-2.5 text-sm font-bold text-indigo-600 transition-colors hover:bg-indigo-50 dark:border-slate-700 dark:bg-slate-800 dark:text-indigo-300 dark:hover:bg-slate-700"
          >
            <Volume2 size={18} />
            Play audio
          </button>

          {/* Mic button */}
          <div className="relative my-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleListening}
              className={cn(
                'relative flex h-24 w-24 items-center justify-center rounded-full shadow-lg transition-all',
                isListening
                  ? 'bg-red-500'
                  : result === 'success'
                    ? 'bg-emerald-500'
                    : result === 'fail'
                      ? 'bg-rose-500'
                      : 'bg-indigo-600 hover:bg-indigo-700',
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
          <div className="h-12 flex flex-col items-center justify-center gap-1">
            {isListening && (
              <p className="animate-bounce text-sm font-bold text-indigo-600 dark:text-indigo-400">
                Sprechen Sie jetzt…
              </p>
            )}
            {transcript && !isListening && (
              <p className="text-xs font-medium italic text-slate-400 dark:text-slate-500">
                "{transcript}"
              </p>
            )}
            {result === 'success' && (
              <div className="flex items-center gap-2 font-black uppercase tracking-widest text-emerald-500 dark:text-emerald-400">
                <CheckCircle2 size={18} />
                <span className="text-sm">Exzellent!</span>
              </div>
            )}
            {result === 'fail' && (
              <div className="flex items-center gap-2 font-black uppercase tracking-widest text-rose-500 dark:text-rose-400">
                <XCircle size={18} />
                <span className="text-sm">Versuchen Sie es noch einmal</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Next word */}
      <button
        onClick={() => loadNext()}
        className="flex items-center gap-2 rounded-2xl border border-slate-100 bg-white px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 shadow-sm transition-all hover:border-indigo-200 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-indigo-400"
      >
        Next word
        <ArrowRight size={14} />
      </button>
    </div>
  );
}

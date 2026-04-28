import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Mic, MicOff, Volume2, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export function PronunciationPractice({ word, pronunciation, onComplete }: { word: string, pronunciation?: string, onComplete?: () => void }) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<'success' | 'fail' | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = 'de-DE';
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const speechToText = event.results[0][0].transcript;
        setTranscript(speechToText);
        
        // Simple fuzzy match
        const isCorrect = speechToText.toLowerCase().includes(word.toLowerCase().split(' ')[0]);
        setResult(isCorrect ? 'success' : 'fail');
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech Error:", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, [word]);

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
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'de-DE';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-xl space-y-8 flex flex-col items-center text-center max-w-sm mx-auto transition-colors duration-300">
      <div className="space-y-2">
        <p className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Listen & Repeat</p>
        <h2 className="text-4xl font-black italic tracking-tight text-slate-900 dark:text-white break-all hyphens-auto w-full">{word}</h2>
        {pronunciation && (
          <p className="text-sm font-bold text-indigo-400 dark:text-indigo-500 uppercase tracking-[0.2em] animate-pulse break-words w-full">
            [{pronunciation}]
          </p>
        )}
        <button onClick={playAudio} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors flex items-center justify-center mx-auto space-x-2">
          <Volume2 size={24} />
          <span className="font-bold">Play Native Audio</span>
        </button>
      </div>

      <div className="relative">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={toggleListening}
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-lg",
            isListening ? "bg-red-500 animate-pulse" : "bg-indigo-600 hover:bg-indigo-700",
            result === 'success' ? "bg-emerald-500" : result === 'fail' ? "bg-rose-500" : ""
          )}
        >
          {isListening ? <MicOff size={32} className="text-white" /> : <Mic size={32} className="text-white" />}
          
          {isListening && (
            <motion.div 
              initial={{ scale: 1 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute inset-0 bg-red-500 rounded-full"
            />
          )}
        </motion.button>
      </div>

      <div className="h-16 flex flex-col items-center justify-center">
        {isListening && <p className="text-indigo-600 dark:text-indigo-400 font-bold animate-bounce">Sprechen Sie jetzt...</p>}
        {transcript && <p className="text-slate-400 dark:text-slate-500 italic font-medium">"{transcript}"</p>}
        {result === 'success' && (
          <div className="flex items-center text-emerald-500 dark:text-emerald-400 font-black uppercase tracking-widest space-x-2">
            <CheckCircle2 size={20} />
            <span>Exzellent!</span>
          </div>
        )}
        {result === 'fail' && (
          <div className="flex items-center text-rose-500 dark:text-rose-400 font-black uppercase tracking-widest space-x-2">
            <XCircle size={20} />
            <span>Versuchen Sie es noch einmal</span>
          </div>
        )}
      </div>

      {result && (
        <button 
          onClick={() => {
            setResult(null);
            setTranscript('');
          }}
          className="flex items-center space-x-2 text-slate-400 dark:text-slate-500 font-bold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          <RefreshCw size={16} />
          <span>Retry</span>
        </button>
      )}
    </div>
  );
}

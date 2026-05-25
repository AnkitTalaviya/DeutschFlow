/**
 * State machine for a Sprechen voice conversation session.
 *
 * Phases:
 *   idle       → ready to listen
 *   listening  → Capacitor STT is active
 *   processing → POST /turn in flight
 *   speaking   → TTS is playing character reply
 *   result     → conversation ended, transcript available
 *   error      → recoverable error (user can retry the turn)
 */

import { useCallback, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { SpeechRecognition } from '@capacitor-community/speech-recognition';
import { useSpeechSynthesis } from './useSpeechSynthesis';
import { conversationApi } from '../lib/api/index.js';
import type { CorrectionNote, ConversationTurnRow, ConversationEndResult } from '../lib/api/index.js';
import { ApiError } from '../lib/api/client.js';

export type ConversationPhase =
  | 'idle'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'result'
  | 'error';

export interface ConversationTurn {
  role:       'user' | 'character';
  text:       string;
  correction: CorrectionNote | null;
}

export interface UseConversationReturn {
  phase:          ConversationPhase;
  turns:          ConversationTurn[];
  turnCount:      number;
  maxTurns:       number;
  lastUserText:   string;
  errorMessage:   string | null;
  result:         ConversationEndResult | null;
  sessionId:      string | null;
  startListening: () => Promise<void>;
  stopListening:  () => Promise<void>;
  endConversation: () => Promise<void>;
  resetError:     () => void;
  sttSupported:   boolean;
}

export function useConversation(sessionId: string | null): UseConversationReturn {
  const [phase,        setPhase]        = useState<ConversationPhase>('idle');
  const [turns,        setTurns]        = useState<ConversationTurn[]>([]);
  const [turnCount,    setTurnCount]    = useState(0);
  const [maxTurns,     setMaxTurns]     = useState(20);
  const [lastUserText, setLastUserText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result,       setResult]       = useState<ConversationEndResult | null>(null);

  const { speak, stop: stopTTS } = useSpeechSynthesis();
  const isNative = Capacitor.isNativePlatform();
  const isBusy   = useRef(false); // prevent double-tap
  const startMsRef = useRef<number>(0);

  const handleTranscript = useCallback(async (userText: string) => {
    if (!sessionId || !userText.trim()) {
      setPhase('idle');
      return;
    }

    setLastUserText(userText);
    setPhase('processing');

    try {
      const res = await conversationApi.turn(sessionId, userText.trim());

      // Add both turns to local state
      setTurns(prev => [
        ...prev,
        { role: 'user',      text: userText,    correction: null },
        { role: 'character', text: res.reply,   correction: res.correction?.hasError ? res.correction : null },
      ]);
      setTurnCount(res.turnCount);
      setMaxTurns(res.maxTurns);

      // Auto-end if limit reached
      if (res.turnCount >= res.maxTurns) {
        setPhase('speaking');
        await speak(res.reply, { lang: 'de-DE' });
        setPhase('result');
        return;
      }

      // Speak character reply, then return to idle
      setPhase('speaking');
      await speak(res.reply, { lang: 'de-DE' });
      setPhase('idle');
    } catch (err) {
      const msg = err instanceof ApiError
        ? (err.status === 429 ? 'Conversation turn limit reached.' : err.message)
        : 'Turn failed. Please try again.';
      setErrorMessage(msg);
      setPhase('error');

      if (err instanceof ApiError && err.status === 429) {
        // Auto-trigger end on limit
        setPhase('result');
      }
    }
  }, [sessionId, speak]);

  const startListening = useCallback(async () => {
    if (isBusy.current || !sessionId) return;
    if (phase !== 'idle' && phase !== 'error') return;

    isBusy.current = true;
    setErrorMessage(null);
    startMsRef.current = Date.now();

    try {
      if (isNative) {
        const { available } = await SpeechRecognition.available();
        if (!available) {
          setErrorMessage('Speech recognition is not available on this device.');
          setPhase('idle');
          isBusy.current = false;
          return;
        }

        const perm = await SpeechRecognition.checkPermissions();
        let speechPerm = perm.speechRecognition;
        if (speechPerm !== 'granted') {
          const req = await SpeechRecognition.requestPermissions();
          speechPerm = req.speechRecognition;
        }
        if (speechPerm !== 'granted') {
          setErrorMessage('Microphone permission is required for voice conversations.');
          setPhase('idle');
          isBusy.current = false;
          return;
        }

        setPhase('listening');
        await SpeechRecognition.start({
          language:        'de-DE',
          maxResults:      1,
          prompt:          'Sprechen Sie auf Deutsch…',
          partialResults:  false,
          popup:           false,
        });

        await SpeechRecognition.addListener('partialResults', async (data: { matches?: string[] }) => {
          const text = data.matches?.[0]?.trim() ?? '';
          if (text) {
            await SpeechRecognition.stop().catch(() => undefined);
            isBusy.current = false;
            void handleTranscript(text);
          }
        });
      } else {
        // Web Speech API fallback
        const WebSpeech = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
        if (!WebSpeech) {
          setErrorMessage('Speech recognition is not available in this browser.');
          setPhase('idle');
          isBusy.current = false;
          return;
        }

        setPhase('listening');
        const recognition = new WebSpeech();
        recognition.lang = 'de-DE';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event: any) => {
          const text = (event.results[0][0].transcript as string).trim();
          isBusy.current = false;
          void handleTranscript(text);
        };
        recognition.onerror = () => {
          setErrorMessage('Could not understand that. Please try again.');
          setPhase('idle');
          isBusy.current = false;
        };
        recognition.onend = () => {
          if (isBusy.current) {
            setPhase('idle');
            isBusy.current = false;
          }
        };
        recognition.start();
      }
    } catch {
      setErrorMessage('Could not start microphone. Please try again.');
      setPhase('idle');
      isBusy.current = false;
    }
  }, [phase, sessionId, isNative, handleTranscript]);

  const stopListening = useCallback(async () => {
    if (isNative) {
      await SpeechRecognition.stop().catch(() => undefined);
    }
    setPhase('idle');
    isBusy.current = false;
  }, [isNative]);

  const endConversation = useCallback(async () => {
    if (!sessionId) return;
    await stopTTS();
    setPhase('processing');
    try {
      const durationSeconds = startMsRef.current
        ? Math.floor((Date.now() - startMsRef.current) / 1000)
        : 0;
      const res = await conversationApi.end(sessionId, durationSeconds);
      setResult(res);
      setPhase('result');
    } catch {
      setResult({ xpAwarded: 0, sessionId: sessionId ?? '', mistakeCount: 0, vocabSavedToReview: 0 });
      setPhase('result');
    }
  }, [sessionId, stopTTS]);

  const resetError = useCallback(() => {
    setErrorMessage(null);
    setPhase('idle');
  }, []);

  return {
    phase,
    turns,
    turnCount,
    maxTurns,
    lastUserText,
    errorMessage,
    result,
    sessionId,
    startListening,
    stopListening,
    endConversation,
    resetError,
    sttSupported: isNative || ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window),
  };
}

export type { CorrectionNote, ConversationTurnRow };

import { useCallback, useMemo, useState } from 'react';
import { getStoredAudioRate } from '../lib/preferences';

export function useSpeechSynthesis() {
  const [error, setError] = useState<string | null>(null);

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const mobileTip = useMemo(() => {
    if (typeof navigator === 'undefined') {
      return '';
    }

    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    return isMobile
      ? 'If audio is quiet on mobile, raise your media volume and turn off silent or vibrate mode.'
      : '';
  }, []);

  const speak = useCallback(
    (text: string, options?: { lang?: string; rate?: number; pitch?: number; volume?: number }) => {
      if (!supported) {
        setError('Speech playback is not available on this device.');
        return false;
      }

      const value = text.trim();
      if (!value) {
        return false;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(value);
        utterance.lang = options?.lang ?? 'de-DE';
        utterance.rate = options?.rate ?? getStoredAudioRate();
        utterance.pitch = options?.pitch ?? 1;
        utterance.volume = options?.volume ?? 1;
        utterance.onend = () => setError(null);
        utterance.onerror = () => setError('Speech playback could not start right now.');
        window.speechSynthesis.speak(utterance);
        return true;
      } catch (speechError) {
        console.error('Speech synthesis failed:', speechError);
        setError('Speech playback could not start right now.');
        return false;
      }
    },
    [supported],
  );

  const stop = useCallback(() => {
    if (supported) {
      window.speechSynthesis.cancel();
    }
  }, [supported]);

  return {
    supported,
    error,
    mobileTip,
    speak,
    stop,
  };
}

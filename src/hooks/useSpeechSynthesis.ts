import { useCallback, useMemo, useState } from 'react';
import { getStoredAudioRate } from '../lib/preferences';

export function useSpeechSynthesis() {
  const [error, setError] = useState<string | null>(null);

  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const mobileTip = useMemo(() => {
    if (typeof navigator === 'undefined') return '';
    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);
    return isMobile
      ? 'If audio is quiet on your phone, raise the media volume and turn off silent mode.'
      : '';
  }, []);

  const speak = useCallback(
    async (text: string, options?: { lang?: string; rate?: number; pitch?: number; volume?: number }) => {
      const value = text.trim();
      if (!value) {
        return false;
      }

      const lang = options?.lang ?? 'de-DE';
      const rate = options?.rate ?? getStoredAudioRate();
      const pitch = options?.pitch ?? 1;
      const volume = options?.volume ?? 1;
      setError(null);

      if (!supported) {
        setError('Speech playback is not available in this browser.');
        return false;
      }

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(value);
        utterance.lang = lang;
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = volume;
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

  const stop = useCallback(async () => {
    if (supported) window.speechSynthesis.cancel();
  }, [supported]);

  return {
    supported,
    error,
    mobileTip,
    speak,
    stop,
  };
}

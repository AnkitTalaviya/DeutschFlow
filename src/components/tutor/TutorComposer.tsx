import { useLayoutEffect, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUp } from 'lucide-react';

/** Matches the limit in backend/src/routes/tutor.ts. */
const MAX_LENGTH = 1000;

interface TutorComposerProps {
  inputRef: RefObject<HTMLTextAreaElement | null>;
  value:    string;
  onChange: (value: string) => void;
  onSend:   () => void;
  busy:     boolean;
  note:     string;
}

export function TutorComposer({ inputRef, value, onChange, onSend, busy, note }: TutorComposerProps) {
  const { t } = useTranslation();

  // Grow with the text, up to about six lines.
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [inputRef, value]);

  const ready = value.trim().length > 0 && !busy;

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (ready) onSend(); }}
      className="bg-df-s2 pb-3 pt-2"
    >
      <div className="flex items-end gap-2 rounded-[20px] border border-df-line bg-df-s1 p-1.5 pl-4 transition-colors focus-within:border-df-indigo">
        <textarea
          ref={inputRef}
          rows={1}
          value={value}
          maxLength={MAX_LENGTH}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            // On a touch keyboard Enter is how you start a new line.
            if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;
            if (window.matchMedia('(pointer: coarse)').matches) return;
            e.preventDefault();
            if (ready) onSend();
          }}
          placeholder={t('tutor.placeholder')}
          aria-label={t('tutor.placeholder')}
          // The pill around it shows focus; the global ring would draw a second box inside.
          style={{ outline: 'none' }}
          // 16px: anything smaller makes iOS zoom the page on focus.
          className="min-h-10 flex-1 resize-none bg-transparent py-2 font-body text-[16px] leading-6 text-df-tx placeholder:text-df-tx4"
        />
        <button
          type="submit"
          disabled={!ready}
          aria-label={t('tutor.send')}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-df-coral text-white transition-opacity disabled:opacity-35"
        >
          <ArrowUp size={19} />
        </button>
      </div>
      <p className="mt-1.5 text-center font-body text-[12px] text-df-tx3">{note}</p>
    </form>
  );
}

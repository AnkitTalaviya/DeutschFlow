import { useState } from 'react';
import { CloudOff, Loader2, RotateCw } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProfileLoadErrorProps {
  message: string;
  onRetry: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

/**
 * Shown when the session is valid but the profile could not be fetched.
 *
 * This case used to fall through to the consent gate, which was a dead end: with
 * no profile there is no accepted-ToS version to check, and accepting calls the
 * same API that had just failed. A signed-in learner could be stuck there until
 * they cleared site data. Retry and sign-out are the two ways out.
 */
export function ProfileLoadError({ message, onRetry, onSignOut }: ProfileLoadErrorProps) {
  const [retrying, setRetrying] = useState(false);

  const handleRetry = async () => {
    if (retrying) return;
    setRetrying(true);
    try {
      await onRetry();
    } finally {
      setRetrying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-df-bg px-5">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-df-s2">
        <CloudOff size={26} className="text-df-tx3" />
      </div>

      <h1 className="text-center text-2xl font-black tracking-tight text-df-tx">
        We couldn’t load your profile
      </h1>
      <p className="mt-2 max-w-xs text-center text-sm font-medium text-df-tx4">
        You’re still signed in — this is on our side, not yours. Your streak, XP
        and vocabulary are safe.
      </p>

      <p
        role="alert"
        className="mt-5 max-w-sm rounded-2xl border border-df-line bg-df-s1 px-4 py-3 text-center text-xs font-medium text-df-tx3"
      >
        {message}
      </p>

      <button
        type="button"
        onClick={() => void handleRetry()}
        disabled={retrying}
        className={cn(
          'mt-7 flex w-full max-w-sm items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black tracking-wide transition-all duration-200',
          retrying
            ? 'cursor-not-allowed bg-df-s2 text-df-tx3'
            : 'bg-[#FF6B47] text-white shadow-[0_4px_20px_rgba(255,107,71,0.4)] active:scale-[0.97]',
        )}
      >
        {retrying ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Trying again…
          </>
        ) : (
          <>
            <RotateCw size={16} />
            Try again
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => void onSignOut()}
        className="mt-3 text-xs font-black uppercase tracking-widest text-df-tx3 transition-opacity hover:opacity-70"
      >
        Sign out
      </button>
    </div>
  );
}

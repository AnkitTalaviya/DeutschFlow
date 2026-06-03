import { useState } from 'react';
import { Check, Shield, FileText, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { PrivacyPolicyPage } from './legal/PrivacyPolicyPage';
import { TermsOfServicePage } from './legal/TermsOfServicePage';

interface ConsentGateProps {
  onAccept: () => Promise<void>;
}

type Viewing = 'privacy' | 'terms' | null;

export function ConsentGate({ onAccept }: ConsentGateProps) {
  const [privacyChecked, setPrivacyChecked] = useState(false);
  const [tosChecked, setTosChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [viewing, setViewing] = useState<Viewing>(null);

  // ── Inline legal readers ────────────────────────────────────────────────────
  if (viewing === 'privacy') {
    return <PrivacyPolicyPage onBack={() => setViewing(null)} />;
  }
  if (viewing === 'terms') {
    return <TermsOfServicePage onBack={() => setViewing(null)} />;
  }

  const canAccept = privacyChecked && tosChecked;

  const handleAccept = async () => {
    if (!canAccept || loading) return;
    setLoading(true);
    try {
      await onAccept();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 px-5">
      {/* Logo */}
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[1.4rem] bg-[#FF6B47] shadow-[0_4px_32px_rgba(255,107,71,0.5)]">
        <span className="text-2xl font-black text-white" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>S</span>
      </div>

      {/* Heading */}
      <h1 className="text-center text-2xl font-black tracking-tight text-white">
        Before you continue
      </h1>
      <p className="mt-2 max-w-xs text-center text-sm font-medium text-slate-400">
        Please review and accept our policies to use Sprako AI.
      </p>

      {/* Consent rows */}
      <div className="mt-8 w-full max-w-sm space-y-3">
        <ConsentRow
          icon={<Shield size={18} className="text-indigo-400" />}
          iconBg="bg-indigo-950/60"
          label="Privacy Policy"
          description="How we collect and protect your data"
          checked={privacyChecked}
          onToggle={() => setPrivacyChecked((v) => !v)}
          onViewDoc={() => setViewing('privacy')}
        />
        <ConsentRow
          icon={<FileText size={18} className="text-slate-400" />}
          iconBg="bg-slate-800"
          label="Terms of Service"
          description="Rules and rights for using the app"
          checked={tosChecked}
          onToggle={() => setTosChecked((v) => !v)}
          onViewDoc={() => setViewing('terms')}
        />
      </div>

      {/* Accept button */}
      <button
        type="button"
        onClick={() => void handleAccept()}
        disabled={!canAccept || loading}
        className={cn(
          'mt-8 flex w-full max-w-sm items-center justify-center gap-2 rounded-2xl py-4 text-sm font-black tracking-wide transition-all duration-200',
          canAccept && !loading
            ? 'bg-[#FF6B47] text-white shadow-[0_4px_20px_rgba(255,107,71,0.4)] active:scale-[0.97]'
            : 'cursor-not-allowed bg-slate-800 text-slate-500',
        )}
      >
        {loading ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Saving…
          </>
        ) : (
          'Accept & Continue'
        )}
      </button>

      {/* Fine print */}
      <p className="mt-4 max-w-xs text-center text-[11px] font-medium leading-relaxed text-slate-600">
        You must accept both policies to use Sprako AI. You can review them again
        anytime from Du → Legal.
      </p>
    </div>
  );
}

interface ConsentRowProps {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
  onViewDoc: () => void;
}

function ConsentRow({ icon, iconBg, label, description, checked, onToggle, onViewDoc }: ConsentRowProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-2xl border p-4 transition-colors duration-150',
        checked
          ? 'border-[#FF6B47]/40 bg-[rgba(255,107,71,0.07)]'
          : 'border-slate-800 bg-slate-900',
      )}
    >
      {/* Checkbox */}
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors duration-150',
          checked
            ? 'border-[#FF6B47] bg-[#FF6B47]'
            : 'border-slate-600 bg-transparent',
        )}
        aria-checked={checked}
        role="checkbox"
        aria-label={`Accept ${label}`}
      >
        {checked && <Check size={13} className="text-white" strokeWidth={3} />}
      </button>

      {/* Icon + text — tap to toggle */}
      <button
        type="button"
        onClick={onToggle}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <div className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl', iconBg)}>
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-black text-white">
            I accept the {label}
          </p>
          <p className="text-xs font-medium text-slate-500">{description}</p>
        </div>
      </button>

      {/* Read link */}
      <button
        type="button"
        onClick={onViewDoc}
        className="ml-1 flex shrink-0 items-center gap-0.5 text-[10px] font-black uppercase tracking-widest text-[#FF6B47] transition-opacity hover:opacity-70"
        aria-label={`Read ${label}`}
      >
        Read
        <ChevronRight size={11} />
      </button>
    </div>
  );
}

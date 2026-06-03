import type { ReactNode } from 'react';
import { ArrowLeft } from 'lucide-react';

interface LegalDocPageProps {
  title: string;
  lastUpdated: string;
  onBack: () => void;
  children: ReactNode;
}

export function LegalDocPage({ title, lastUpdated, onBack, children }: LegalDocPageProps) {
  return (
    <div className="min-h-screen bg-df-bg">
      {/* Sticky header */}
      <div className="sticky top-0 z-10 border-b border-df-line bg-df-bg/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-df-tx4 transition-colors hover:text-[#FF6B47]"
          >
            <ArrowLeft size={14} />
            Back
          </button>
          <div className="flex-1 text-center">
            <p className="text-xs font-black text-df-tx">{title}</p>
          </div>
          {/* spacer to balance the back button */}
          <div className="w-10" />
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-2xl space-y-8 px-4 py-6 pb-32">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-df-tx">{title}</h1>
          <p className="mt-1 text-xs font-medium text-df-tx4">Last updated: {lastUpdated}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-sm font-black uppercase tracking-widest text-[#FF6B47]">{title}</h2>
      <div className="space-y-2 text-sm font-medium leading-relaxed text-df-tx2">{children}</div>
    </section>
  );
}

export function LegalSubSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <h3 className="text-sm font-black text-df-tx">{title}</h3>
      <div className="space-y-1.5 text-sm font-medium leading-relaxed text-df-tx2">{children}</div>
    </div>
  );
}

export function LegalTable({ rows }: { rows: [string, string][] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-df-line">
      {rows.map(([label, value], i) => (
        <div
          key={i}
          className={`flex gap-3 px-4 py-3 ${i !== rows.length - 1 ? 'border-b border-df-line' : ''} ${i % 2 === 0 ? 'bg-df-s1' : 'bg-df-s2'}`}
        >
          <span className="w-40 shrink-0 text-xs font-black text-df-tx">{label}</span>
          <span className="min-w-0 text-xs font-medium leading-relaxed text-df-tx3">{value}</span>
        </div>
      ))}
    </div>
  );
}

export function LegalBullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1 pl-4">
      {items.map((item, i) => (
        <li key={i} className="list-disc text-sm font-medium leading-relaxed text-df-tx2">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function LegalHighlight({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-[#FF6B47]/20 bg-[rgba(255,107,71,0.07)] px-4 py-3 text-sm font-medium leading-relaxed text-df-tx2">
      {children}
    </div>
  );
}

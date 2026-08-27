/**
 * Header and footer for the public, signed-out site.
 *
 * The signed-out visitor and the signed-in learner get very different chrome:
 * this one is a wide marketing bar with anchors and a sign-in call to action,
 * where the app uses a sidebar and a tab bar. Keeping them in separate
 * components means neither has to carry `if (user)` branches.
 */
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../../assets/icon-mark.svg?url';
import { ThemeToggle } from '../ThemeToggle';
import { cn } from '../../lib/utils';

export interface MarketingNavItem {
  label: string;
  href: string;
}

const NAV: MarketingNavItem[] = [
  { label: 'Method', href: '#method' },
  { label: 'Features', href: '#features' },
  { label: 'Levels', href: '#levels' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function Wordmark({ className }: { className?: string }) {
  return (
    <a href="/" className={cn('flex items-center gap-2.5 shrink-0', className)}>
      <img src={logo} alt="" aria-hidden className="h-8 w-8 object-contain" />
      <span className="font-display text-xl tracking-tight text-df-tx">
        Sprako<span className="text-df-coral">.</span>
      </span>
    </a>
  );
}

interface MarketingHeaderProps {
  onSignIn: () => void;
  signingIn?: boolean;
}

export function MarketingHeader({ onSignIn, signingIn }: MarketingHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // The header is transparent over the hero and gains a background once the
  // page scrolls under it, so the hero art is never cut by a hard bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // A fixed-position menu over a scrolling page reads as broken; lock the body
  // while it is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
        scrolled
          ? 'border-b border-df-line bg-df-bg/85 backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Wordmark />

        <nav className="hidden flex-1 items-center gap-1 md:flex" aria-label="Site">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-df-tx3 transition-colors hover:bg-df-s1 hover:text-df-tx"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <button
            onClick={onSignIn}
            disabled={signingIn}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-df-tx2 transition-colors hover:bg-df-s1 hover:text-df-tx disabled:opacity-60"
          >
            Sign in
          </button>
          <button
            onClick={onSignIn}
            disabled={signingIn}
            className="rounded-xl bg-df-coral px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-df-coral/25 transition-all hover:bg-[#ff7f5f] active:scale-[0.97] disabled:opacity-60"
          >
            {signingIn ? 'Opening…' : 'Start free'}
          </button>
        </div>

        <div className="ml-auto flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="rounded-lg p-2 text-df-tx2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-df-line bg-df-bg px-5 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col" aria-label="Site">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-df-line-soft py-3.5 text-base font-medium text-df-tx2"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => { setMenuOpen(false); onSignIn(); }}
            className="mt-5 w-full rounded-xl bg-df-coral py-3.5 text-base font-semibold text-white"
          >
            Start free
          </button>
        </div>
      )}
    </header>
  );
}

const FOOTER_GROUPS: Array<{ title: string; links: MarketingNavItem[] }> = [
  {
    title: 'Learn',
    links: [
      { label: 'The method', href: '#method' },
      { label: 'A1 to C2 levels', href: '#levels' },
      { label: 'Speaking practice', href: '#speaking' },
      { label: 'Grammar library', href: '#features' },
    ],
  },
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'FAQ', href: '#faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Terms of service', href: '/terms' },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-df-line bg-df-bg">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-4 text-sm leading-relaxed text-df-tx3">
              German that survives contact with Germany. Built for adults who
              want the grammar explained, not gamified away.
            </p>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-df-tx4">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-df-tx3 transition-colors hover:text-df-coral"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-df-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-df-tx4">
            © {new Date().getFullYear()} Sprako. Made for German learners.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-df-tx5">
            A1 · A2 · B1 · B2 · C1 · C2
          </p>
        </div>
      </div>
    </footer>
  );
}

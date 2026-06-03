import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SPLASH_DURATION = 4800;
const SKIP_DELAY = 1800;

const css = `
  @keyframes sk-fade-in  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes sk-rise {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes sk-scale-in {
    from { opacity: 0; transform: scale(0.82); }
    to   { opacity: 1; transform: scale(1); }
  }
  @keyframes sk-line-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes sk-pulse-glow {
    0%   { filter: drop-shadow(0 0 12px rgba(255,107,71,0.55)); }
    50%  { filter: drop-shadow(0 0 32px rgba(255,107,71,0.85)); }
    100% { filter: drop-shadow(0 0 12px rgba(255,107,71,0.55)); }
  }
  @keyframes sk-flutter {
    0%   { opacity: 0; transform: translate(-20px, 4px) rotate(-6deg); }
    60%  { opacity: 1; transform: translate(1px, -1px) rotate(1deg); }
    100% { opacity: 1; transform: translate(0, 0) rotate(0); }
  }
  @keyframes sk-open-left  { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes sk-open-right { from { transform: scaleX(0); } to { transform: scaleX(1); } }

  .sk-s-mark {
    opacity: 0;
    animation:
      sk-scale-in   0.7s 0.2s  cubic-bezier(.2,.8,.3,1.2) forwards,
      sk-pulse-glow 2.4s 1.0s  ease-in-out infinite;
  }
  .sk-flag { opacity: 0; transform-box: fill-box; transform-origin: 0 50%;
    animation: sk-flutter 0.6s cubic-bezier(.2,.7,.3,1.2) forwards; }
  .sk-flag.b1 { animation-delay: 0.95s; }
  .sk-flag.b2 { animation-delay: 1.08s; }
  .sk-flag.b3 { animation-delay: 1.21s; }

  .sk-book-l { transform-box: fill-box; transform: scaleX(0); transform-origin: 100% 50%;
    animation: sk-open-left  0.8s 1.55s cubic-bezier(.3,.8,.3,1) forwards; }
  .sk-book-r { transform-box: fill-box; transform: scaleX(0); transform-origin: 0% 50%;
    animation: sk-open-right 0.8s 1.70s cubic-bezier(.3,.8,.3,1) forwards; }

  .sk-word   { opacity: 0; animation: sk-rise     0.7s 2.5s  cubic-bezier(.2,.7,.3,1) forwards; }
  .sk-rule-l { transform-box: fill-box; transform: scaleX(0); transform-origin: 100% 50%;
    animation: sk-line-grow 0.45s 3.1s ease-out forwards; }
  .sk-rule-r { transform-box: fill-box; transform: scaleX(0); transform-origin: 0% 50%;
    animation: sk-line-grow 0.45s 3.1s ease-out forwards; }
  .sk-ai-txt { opacity: 0; animation: sk-fade-in  0.45s 3.3s ease-out forwards; }
  .sk-tag    { opacity: 0; animation: sk-rise     0.6s  3.6s cubic-bezier(.2,.7,.3,1) forwards; }
  .sk-ver    { opacity: 0; animation: sk-fade-in  0.5s  4.2s ease-out forwards; }
`;

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(true);
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setCanSkip(true), SKIP_DELAY);
    const t2 = setTimeout(() => setVisible(false), SPLASH_DURATION);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden select-none"
          style={{ background: 'radial-gradient(ellipse at 40% 35%, #1a1020 0%, #0B0B0F 65%)' }}
          onClick={canSkip ? () => setVisible(false) : undefined}
        >
          {/* eslint-disable-next-line react/no-danger */}
          <style dangerouslySetInnerHTML={{ __html: css }} />

          <svg
            className="w-[min(86vw,84vh)] h-auto block"
            viewBox="0 0 720 880"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Sprako AI"
          >
            {/* ── S lettermark ── */}
            <g transform="translate(360 210)" className="sk-s-mark">
              {/* Glow layer */}
              <text
                x="0" y="0"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="'Fraunces', 'Georgia', serif"
                fontWeight="900"
                fontSize="260"
                fill="none"
                stroke="#FF6B47"
                strokeWidth="8"
                opacity="0.2"
              >S</text>
              {/* Main S */}
              <text
                x="0" y="0"
                textAnchor="middle"
                dominantBaseline="central"
                fontFamily="'Fraunces', 'Georgia', serif"
                fontWeight="900"
                fontSize="260"
                fill="#FF6B47"
              >S</text>
            </g>

            {/* ── German flag stripes ── */}
            <g transform="translate(528 126)">
              <path className="sk-flag b1" fill="#1a1a1a" d="M 0 0 C 16 -5, 50 -5, 72 0 L 72 8 C 50 3, 16 3, 0 8 Z" />
              <path className="sk-flag b2" fill="#D8232A" d="M 3 11 C 19 6, 53 6, 75 11 L 75 19 C 53 14, 19 14, 3 19 Z" />
              <path className="sk-flag b3" fill="#C9A24E" d="M 6 22 C 22 17, 56 17, 78 22 L 78 30 C 56 25, 22 25, 6 30 Z" />
            </g>

            {/* ── Open book ── */}
            <g transform="translate(180 355)">
              <path fill="#FF6B47" opacity="0.15" d="M 178 14 L 182 14 L 182 80 L 178 80 Z" />
              <g className="sk-book-l">
                <path fill="#FF6B47" opacity="0.45" d="M 10 26 C 60 18, 118 14, 178 16 L 178 80 C 128 76, 68 80, 22 90 Z" />
                <path fill="#FF6B47" opacity="0.28" d="M 24 18 C 72 12, 128 8, 178 10 L 178 17 C 128 15, 72 19, 24 25 Z" />
              </g>
              <g className="sk-book-r">
                <path fill="#FF6B47" opacity="0.28" d="M 350 26 C 300 18, 242 14, 182 16 L 182 80 C 232 76, 292 80, 338 90 Z" />
                <path fill="#FF6B47" opacity="0.18" d="M 336 18 C 288 12, 232 8, 182 10 L 182 17 C 232 15, 288 19, 336 25 Z" />
              </g>
            </g>

            {/* ── Wordmark ── */}
            <g transform="translate(360 510)" className="sk-word">
              <text
                x="0" y="0" textAnchor="middle"
                fontFamily="'Fraunces', Georgia, serif"
                fontWeight="700" fontSize="88" letterSpacing="-1"
                fill="#F4F4F7"
              >Sprako</text>
            </g>

            {/* ── AI badge ── */}
            <g transform="translate(360 568)">
              <line className="sk-rule-l" x1="-72" y1="0" x2="-22" y2="0" stroke="#FF6B47" strokeWidth="1.5" />
              <line className="sk-rule-r" x1="22"  y1="0" x2="72"  y2="0" stroke="#FF6B47" strokeWidth="1.5" />
              <text
                className="sk-ai-txt"
                x="0" y="7" textAnchor="middle"
                fontFamily="'Inter', sans-serif"
                fontWeight="700" fontSize="22"
                fill="#FF6B47" letterSpacing="7"
              >AI</text>
            </g>

            {/* ── Tagline ── */}
            <g transform="translate(360 628)" className="sk-tag">
              <text
                x="0" y="0" textAnchor="middle"
                fontFamily="'Inter', sans-serif"
                fontWeight="500" fontSize="17"
                fill="#5C5C68" letterSpacing="5"
              >LERNEN · VERSTEHEN · ANWENDEN</text>
            </g>

            {/* ── Version ── */}
            <g transform="translate(360 820)" className="sk-ver">
              <text
                x="0" y="0" textAnchor="middle"
                fontFamily="'Inter', sans-serif"
                fontWeight="500" fontSize="10"
                fill="#5C5C68" letterSpacing="5"
              >SPRAKO AI</text>
            </g>
          </svg>

          {/* Tap to skip */}
          <AnimatePresence>
            {canSkip && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-10 text-[11px] font-semibold uppercase tracking-[0.32em]"
                style={{ color: 'rgba(92,92,104,0.7)' }}
              >
                {t('splash.tapToContinue')}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SPLASH_DURATION = 5800;
const SKIP_DELAY = 2000;

const css = `
  @keyframes dfs-draw {
    from { stroke-dashoffset: var(--dfs-len, 4000); }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes dfs-fade-out { from { opacity: 1; } to { opacity: 0; } }
  @keyframes dfs-fade-in  { from { opacity: 0; } to { opacity: 1; } }
  @keyframes dfs-rise {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes dfs-open-left  { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes dfs-open-right { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes dfs-flutter {
    0%   { opacity: 0; transform: translate(-30px, 6px) rotate(-8deg); }
    60%  { opacity: 1; transform: translate(2px, -2px) rotate(2deg); }
    100% { opacity: 1; transform: translate(0, 0) rotate(0); }
  }
  @keyframes dfs-line-grow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  @keyframes dfs-glint {
    0%   { transform: translateX(-120%) skewX(-22deg); opacity: 0; }
    20%  { opacity: 0.55; }
    100% { transform: translateX(220%) skewX(-22deg); opacity: 0; }
  }

  .dfs-outline {
    fill: none; stroke: #0E2547; stroke-width: 1.5;
    --dfs-len: 1900;
    stroke-dasharray: var(--dfs-len);
    stroke-dashoffset: var(--dfs-len);
    animation:
      dfs-draw 1.4s 0.15s cubic-bezier(.65,.05,.35,1) forwards,
      dfs-fade-out 0.5s 1.5s ease-out forwards;
  }
  .dfs-fill, .dfs-serifs { opacity: 0; animation: dfs-fade-in 0.7s 1.05s ease-out forwards; }

  .dfs-flag { opacity: 0; transform-box: fill-box; transform-origin: 0 50%;
    animation: dfs-flutter 0.7s cubic-bezier(.2,.7,.3,1.2) forwards; }
  .dfs-flag.b1 { animation-delay: 1.65s; }
  .dfs-flag.b2 { animation-delay: 1.78s; }
  .dfs-flag.b3 { animation-delay: 1.91s; }

  .dfs-gate {
    opacity: 0; transform-box: fill-box; transform-origin: 50% 100%;
    animation: dfs-rise 0.8s 2.05s cubic-bezier(.2,.7,.3,1) forwards;
  }
  .dfs-page-l { transform-box: fill-box; transform: scaleX(0); transform-origin: 100% 50%;
    animation: dfs-open-left  0.9s 2.7s  cubic-bezier(.3,.8,.3,1) forwards; }
  .dfs-page-r { transform-box: fill-box; transform: scaleX(0); transform-origin: 0% 50%;
    animation: dfs-open-right 0.9s 2.85s cubic-bezier(.3,.8,.3,1) forwards; }

  .dfs-word    { opacity: 0; animation: dfs-rise     0.8s 3.7s  cubic-bezier(.2,.7,.3,1) forwards; }
  .dfs-rule-l  { transform-box: fill-box; transform: scaleX(0); transform-origin: 100% 50%;
    animation: dfs-line-grow 0.5s 4.4s ease-out forwards; }
  .dfs-rule-r  { transform-box: fill-box; transform: scaleX(0); transform-origin: 0% 50%;
    animation: dfs-line-grow 0.5s 4.4s ease-out forwards; }
  .dfs-ai-txt  { opacity: 0; animation: dfs-fade-in  0.5s 4.6s  ease-out forwards; }
  .dfs-tag     { opacity: 0; animation: dfs-rise     0.7s 4.95s ease-out forwards; }
  .dfs-ver     { opacity: 0; animation: dfs-fade-in  0.6s 5.5s  ease-out forwards; }

  .dfs-glint {
    fill: rgba(255,224,160,0.7);
    animation: dfs-glint 1.6s 2.0s ease-out forwards;
    transform-origin: left center;
  }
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
          style={{ background: 'radial-gradient(ellipse at top, #FAF6EC 0%, #F2E9D2 100%)' }}
          onClick={canSkip ? () => setVisible(false) : undefined}
        >
          {/* eslint-disable-next-line react/no-danger */}
          <style dangerouslySetInnerHTML={{ __html: css }} />

          <svg
            className="w-[min(86vw,84vh)] h-auto block"
            viewBox="0 0 720 880"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="DeutschFlow AI"
          >
            {/* ── D letterform + flag ── */}
            <g transform="translate(220 60)">
              {/* D outline — draws on, then fades as fill arrives */}
              <path
                className="dfs-outline"
                d="M 28 16 L 28 304 L 36 304 L 36 296 L 150 296
                   C 232 296, 268 232, 268 160
                   C 268 88, 232 24, 150 24
                   L 36 24 L 36 16 Z
                   M 70 64 L 150 64
                   C 206 64, 228 112, 228 160
                   C 228 208, 206 256, 150 256
                   L 70 256 Z"
              />
              {/* D filled with gold glint */}
              <g className="dfs-fill">
                <path
                  fill="#0E2547" fillRule="evenodd"
                  d="M 28 16 L 28 304 L 36 304 L 36 296 L 150 296
                     C 232 296, 268 232, 268 160
                     C 268 88, 232 24, 150 24
                     L 36 24 L 36 16 Z
                     M 70 64 L 150 64
                     C 206 64, 228 112, 228 160
                     C 228 208, 206 256, 150 256
                     L 70 256 Z"
                />
                <defs>
                  <clipPath id="dfsClip">
                    <path fillRule="evenodd" d="M 28 16 L 28 304 L 36 304 L 36 296 L 150 296
                       C 232 296, 268 232, 268 160
                       C 268 88, 232 24, 150 24
                       L 36 24 L 36 16 Z
                       M 70 64 L 150 64
                       C 206 64, 228 112, 228 160
                       C 228 208, 206 256, 150 256
                       L 70 256 Z" />
                  </clipPath>
                </defs>
                <g clipPath="url(#dfsClip)">
                  <rect className="dfs-glint" x="0" y="0" width="80" height="320" />
                </g>
              </g>
              {/* Serifs */}
              <g className="dfs-serifs" fill="#0E2547">
                <path d="M 14 16 L 78 16 L 78 30 L 60 30 C 50 30, 42 24, 36 16 Z" />
                <path d="M 14 304 L 78 304 L 78 290 L 60 290 C 50 290, 42 296, 36 304 Z" />
              </g>
              {/* Brandenburg gate inside D counter */}
              <g transform="translate(78 116)">
                <g className="dfs-gate" fill="#0E2547">
                  <rect x="6"   y="118" width="168" height="10" />
                  <rect x="2"   y="128" width="176" height="6"  />
                  <rect x="18"  y="36"  width="16"  height="82" />
                  <rect x="50"  y="36"  width="16"  height="82" />
                  <rect x="82"  y="36"  width="16"  height="82" />
                  <rect x="114" y="36"  width="16"  height="82" />
                  <rect x="146" y="36"  width="16"  height="82" />
                  <rect x="6"   y="26"  width="168" height="10" />
                  <rect x="22"  y="10"  width="136" height="16" />
                  <rect x="70"  y="2"   width="40"  height="6"  />
                  <rect x="62"  y="-8"  width="3"   height="10" />
                  <rect x="70"  y="-10" width="3"   height="12" />
                  <rect x="78"  y="-10" width="3"   height="12" />
                  <rect x="86"  y="-10" width="3"   height="12" />
                  <rect x="100" y="-12" width="4"   height="14" />
                </g>
              </g>
              {/* German flag stripes */}
              <g transform="translate(42 70)">
                <path className="dfs-flag b1" fill="#0A0A0A" d="M 0 0 C 20 -6, 60 -6, 90 0 L 90 10 C 60 4, 20 4, 0 10 Z" />
                <path className="dfs-flag b2" fill="#D8232A" d="M 4 14 C 24 8, 64 8, 94 14 L 94 24 C 64 18, 24 18, 4 24 Z" />
                <path className="dfs-flag b3" fill="#C9A24E" d="M 8 28 C 28 22, 68 22, 98 28 L 98 38 C 68 32, 28 32, 8 38 Z" />
              </g>
            </g>

            {/* ── Open book ── */}
            <g transform="translate(180 320)">
              <path fill="#0E2547" opacity="0.35" d="M 178 14 L 182 14 L 182 96 L 178 96 Z" />
              <g className="dfs-page-l">
                <path fill="#0E2547"           d="M 8 30 C 60 22, 120 18, 178 20 L 180 96 C 130 92, 70 96, 20 106 Z" />
                <path fill="#0E2547" opacity="0.85" d="M 22 22 C 70 16, 130 12, 178 14 L 178 22 C 130 20, 70 24, 22 30 Z" />
                <path fill="#0E2547" opacity="0.7"  d="M 40 14 C 90 10, 140 8, 178 10 L 178 16 C 140 14, 90 16, 40 20 Z" />
              </g>
              <g className="dfs-page-r">
                <path fill="#C9A24E"           d="M 352 30 C 300 22, 240 18, 182 20 L 180 96 C 230 92, 290 96, 340 106 Z" />
                <path fill="#C9A24E" opacity="0.85" d="M 338 22 C 290 16, 230 12, 182 14 L 182 22 C 230 20, 290 24, 338 30 Z" />
                <path fill="#C9A24E" opacity="0.7"  d="M 320 14 C 270 10, 220 8, 182 10 L 182 16 C 220 14, 270 16, 320 20 Z" />
              </g>
            </g>

            {/* ── Wordmark ── */}
            <g transform="translate(360 530)">
              <g className="dfs-word">
                <text
                  x="0" y="0" textAnchor="middle"
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  fontWeight="600" fontSize="104" letterSpacing="-1"
                >
                  <tspan fill="#0E2547">Deutsch</tspan>
                  <tspan fill="#C9A24E" fontStyle="italic" fontWeight="500" dx="2">Flow</tspan>
                </text>
              </g>
            </g>

            {/* ── AI badge ── */}
            <g transform="translate(360 590)">
              <line className="dfs-rule-l" x1="-90" y1="0" x2="-30" y2="0" stroke="#C9A24E" strokeWidth="2" />
              <line className="dfs-rule-r" x1="30"  y1="0" x2="90"  y2="0" stroke="#C9A24E" strokeWidth="2" />
              <text
                className="dfs-ai-txt"
                x="0" y="8" textAnchor="middle"
                fontFamily="'Inter', sans-serif"
                fontWeight="600" fontSize="28"
                fill="#C9A24E" letterSpacing="8"
              >AI</text>
            </g>

            {/* ── Tagline ── */}
            <g transform="translate(360 650)">
              <g className="dfs-tag">
                <text
                  x="0" y="0" textAnchor="middle"
                  fontFamily="'Inter', sans-serif"
                  fontWeight="500" fontSize="22"
                  fill="#0E2547" letterSpacing="6"
                >LERNEN · VERSTEHEN · ANWENDEN</text>
              </g>
            </g>

            {/* ── Version ── */}
            <g transform="translate(360 820)">
              <text
                className="dfs-ver"
                x="0" y="0" textAnchor="middle"
                fontFamily="'Inter', sans-serif"
                fontWeight="500" fontSize="11"
                fill="#0E2547" letterSpacing="5" opacity="0.4"
              >DEUTSCHFLOW AI</text>
            </g>
          </svg>

          {/* Tap to skip hint */}
          <AnimatePresence>
            {canSkip && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-10 text-[11px] font-semibold uppercase tracking-[0.32em]"
                style={{ color: 'rgba(14,37,71,0.35)' }}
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

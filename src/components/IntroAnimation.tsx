import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { EDITORIAL_ASSETS } from '../utils/storage';

interface IntroAnimationProps {
  visible: boolean;
  firstLine: string;
  secondLine: string;
  title: string;
  onComplete: () => void;
}

const CONSTRUCTION_LINES = [
  'grid.columns = 12',
  'surface.canvas = "#080808"',
  'surface.accent = "#FF421A"',
  'display.family = "Bodoni Moda"',
  'viewport.mount("portfolio")',
];

export function IntroAnimation({
  visible,
  firstLine,
  secondLine,
  title,
  onComplete,
}: IntroAnimationProps) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      onComplete();
      return;
    }

    setPhase(1);
    setProgress(8);

    const t1 = window.setTimeout(() => {
      setPhase(2);
      setProgress(38);
    }, 1150);

    const t2 = window.setTimeout(() => {
      setPhase(3);
      setProgress(76);
    }, 2650);

    const t3 = window.setTimeout(() => {
      setPhase(4);
      setProgress(100);
    }, 4350);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 5200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tDone);
    };
  }, [visible, reduced, onComplete]);

  if (reduced) return null;

  const line1Chars = (firstLine || 'PATHABOYINA').split('');
  const line2Chars = (secondLine || 'ABHISHEK').split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening portfolio animation"
          className="fixed inset-0 z-[100] bg-[#080808] overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0 0 100% 0)',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          {/* SVG Architectural Construction Grid */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1440 900"
          >
            {/* Outer architectural frame */}
            <motion.rect
              x="36"
              y="36"
              width="1368"
              height="828"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Vertical grid dividers */}
            {[264, 576, 864, 1176].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="36"
                x2={x}
                y2="864"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: phase >= 1 ? 1 : 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.1 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            ))}
            {/* Horizontal hairline sweep */}
            <motion.line
              x1="36"
              y1="96"
              x2="1404"
              y2="96"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase >= 2 ? 1 : 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Orange accent vector rule */}
            <motion.line
              x1="36"
              y1="450"
              x2="1404"
              y2="450"
              stroke="var(--accent)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0.95 }}
              animate={{
                pathLength: phase >= 2 ? 1 : 0,
                opacity: phase >= 3 ? 0.18 : 0.9,
              }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Diagonal precision guideline */}
            <motion.line
              x1="1080"
              y1="36"
              x2="1404"
              y2="864"
              stroke="rgba(255,66,26,0.35)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase >= 2 ? 1 : 0 }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>

          {/* Subtle Skip Intro Control (Top Right) */}
          <div className="relative z-20 flex items-center justify-between px-6 md:px-12 pt-8 md:pt-12">
            <motion.div
              className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] text-[#A0A0A0]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            >
              <span>0{phase}</span>
              <span aria-hidden="true">/</span>
              <span>04</span>
              <span className="hidden sm:inline text-white/40">
                {phase === 1 && 'INITIALIZING'}
                {phase === 2 && 'CONSTRUCTING LAYOUT'}
                {phase === 3 && 'ASSEMBLING TYPE'}
                {phase === 4 && 'READY'}
              </span>
            </motion.div>

            <button
              type="button"
              onClick={onComplete}
              className="px-4 py-2 text-xs tracking-wide text-white/85 hover:text-white border border-white/20 hover:border-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skip Intro
            </button>
          </div>

          {/* Center Composition */}
          <div className="relative z-10 flex flex-col justify-center h-[calc(100%-156px)] px-6 md:px-16">
            {/* Phase 1 & 2: Technical Construction Lines & Masked Artwork Aperture */}
            <AnimatePresence mode="wait">
              {phase <= 2 && (
                <motion.div
                  key="construction"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto w-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -18, transition: { duration: 0.35 } }}
                >
                  <div className="lg:col-span-7 space-y-5">
                    <motion.p
                      className="font-mono-tech text-[11px] tracking-[0.18em] text-accent"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      17.3850° N · 78.4867° E · {new Date().getFullYear()}
                    </motion.p>
                    <div className="space-y-2.5 pt-2">
                      {CONSTRUCTION_LINES.map((line, i) => (
                        <motion.div
                          key={line}
                          className="font-mono-tech text-xs md:text-sm text-white/75 flex items-center gap-4"
                          initial={{ opacity: 0, x: -16 }}
                          animate={{
                            opacity: phase === 1 && i > 1 ? 0.25 : 1,
                            x: 0,
                          }}
                          transition={{
                            duration: 0.45,
                            delay: i * 0.14,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <span className="text-white/30 text-[11px]">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span>{line}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Masked Sculpture Reveal */}
                  <div className="lg:col-span-5 hidden sm:flex justify-end">
                    <motion.div
                      className="w-60 md:w-72 aspect-[3/4] bg-[#111111] overflow-hidden border border-white/15"
                      initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0.5 }}
                      animate={{
                        clipPath:
                          phase >= 2 ? 'inset(0% 0 0 0)' : 'inset(72% 0 0 0)',
                        opacity: phase >= 2 ? 1 : 0.4,
                      }}
                      transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <img
                        src={EDITORIAL_ASSETS.heroSculpture}
                        alt=""
                        aria-hidden="true"
                        className="w-full h-full object-cover scale-105"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {/* Phase 3 & 4: Oversized Character-by-Character Editorial Reveal */}
              {phase >= 3 && (
                <motion.div
                  key="reveal"
                  className="max-w-7xl mx-auto w-full relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Layered subtle art image behind second edge */}
                  <motion.div
                    className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-56 lg:w-72 aspect-[3/4] overflow-hidden border border-white/12 opacity-65"
                    initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.08 }}
                    animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                    transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <img
                      src={EDITORIAL_ASSETS.heroSculpture}
                      alt=""
                      aria-hidden="true"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  <div className="relative z-10">
                    <div className="overflow-hidden">
                      <h1 className="font-display text-[clamp(2.4rem,9vw,7.4rem)] leading-[0.94] tracking-[-0.02em] text-white flex flex-wrap">
                        {line1Chars.map((ch, idx) => (
                          <motion.span
                            key={`l1-${idx}`}
                            className="inline-block"
                            initial={{ y: '112%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            transition={{
                              duration: 0.62,
                              delay: idx * 0.032,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {ch === ' ' ? '\u00A0' : ch}
                          </motion.span>
                        ))}
                      </h1>
                    </div>

                    <div className="overflow-hidden mt-1 md:mt-2 flex items-baseline gap-4">
                      <span className="font-display italic text-[clamp(2.4rem,9vw,7.4rem)] leading-[0.94] tracking-[-0.02em] text-accent flex flex-wrap">
                        {line2Chars.map((ch, idx) => (
                          <motion.span
                            key={`l2-${idx}`}
                            className="inline-block"
                            initial={{ y: '112%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            transition={{
                              duration: 0.68,
                              delay: 0.24 + idx * 0.038,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {ch === ' ' ? '\u00A0' : ch}
                          </motion.span>
                        ))}
                      </span>
                    </div>

                    <motion.div
                      className="mt-8 flex items-center gap-5"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, delay: 0.6 }}
                    >
                      <span className="h-[1px] w-14 bg-accent" aria-hidden="true" />
                      <span className="text-xs md:text-sm tracking-[0.18em] uppercase text-[#A0A0A0]">
                        {title}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Progress Hairline */}
          <div className="relative z-20 px-6 md:px-12 pb-8 md:pb-12">
            <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#A0A0A0] mb-3">
              <span>{firstLine} {secondLine}</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>
            <div className="h-[1px] w-full bg-white/12 overflow-hidden">
              <motion.div
                className="h-full bg-accent origin-left"
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

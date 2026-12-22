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

const SEQUENCE_LINES = [
  'Initializing editorial grid and typographic scale',
  'Calibrating surface hierarchy and natural contrast',
  'Assembling portfolio sections and project showcase',
  'Preparing interactive navigation and contact flow',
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
    setProgress(15);

    const t1 = window.setTimeout(() => {
      setPhase(2);
      setProgress(48);
    }, 950);

    const t2 = window.setTimeout(() => {
      setPhase(3);
      setProgress(84);
    }, 2150);

    const t3 = window.setTimeout(() => {
      setPhase(4);
      setProgress(100);
    }, 3650);

    const tDone = window.setTimeout(() => {
      onComplete();
    }, 4350);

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
          className="fixed inset-0 z-[100] bg-canvas overflow-hidden select-none"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -18,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          {/* Minimal architectural SVG grid and hairline border */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1440 900"
          >
            <motion.rect
              x="32"
              y="32"
              width="1376"
              height="836"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: phase >= 1 ? 1 : 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
            {[360, 720, 1080].map((x, idx) => (
              <motion.line
                key={x}
                x1={x}
                y1="32"
                x2={x}
                y2="868"
                stroke="var(--border-subtle)"
                strokeWidth="0.75"
                strokeDasharray="4 6"
                initial={{ pathLength: 0, opacity: 0.45 }}
                animate={{ pathLength: phase >= 1 ? 1 : 0, opacity: phase >= 3 ? 0.2 : 0.55 }}
                transition={{ duration: 0.85, delay: 0.08 * idx }}
              />
            ))}
            <motion.line
              x1="32"
              y1="450"
              x2="1408"
              y2="450"
              stroke="var(--accent)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0.7 }}
              animate={{ pathLength: phase >= 2 ? 1 : 0, opacity: phase >= 3 ? 0 : 0.45 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>

          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between px-6 md:px-14 pt-10 md:pt-12">
            <motion.div
              className="flex items-center gap-4 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-secondary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <span className="text-accent font-medium tabular-nums">0{phase} / 04</span>
              <span className="hidden sm:inline">
                {phase === 1 && 'Initialization'}
                {phase === 2 && 'Grid Construction'}
                {phase === 3 && 'Identity Reveal'}
                {phase === 4 && 'Ready'}
              </span>
            </motion.div>

            <button
              type="button"
              onClick={onComplete}
              className="px-4 py-2 text-xs font-medium tracking-wide text-primary bg-surface border border-strong hover:border-accent hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Skip Intro
            </button>
          </div>

          {/* Center Stage */}
          <div className="relative z-10 flex flex-col justify-center h-[calc(100%-164px)] px-6 md:px-16">
            <AnimatePresence mode="wait">
              {phase <= 2 && (
                <motion.div
                  key="setup"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto w-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
                >
                  <div className="lg:col-span-7 space-y-6">
                    <motion.p
                      className="font-mono-tech text-[11px] font-medium tracking-[0.16em] uppercase text-accent"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45 }}
                    >
                      Portfolio Edition
                    </motion.p>

                    <div className="space-y-4 pt-1">
                      {SEQUENCE_LINES.map((line, i) => (
                        <motion.div
                          key={line}
                          className="text-sm md:text-[15px] text-primary flex items-baseline gap-5 pb-3 hairline-b"
                          initial={{ opacity: 0, x: -14 }}
                          animate={{
                            opacity: phase === 1 && i > 1 ? 0.32 : 1,
                            x: 0,
                          }}
                          transition={{
                            duration: 0.42,
                            delay: i * 0.12,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          <span className="font-mono-tech text-xs text-accent tabular-nums shrink-0">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-secondary">{line}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Masked architectural preview */}
                  <div className="lg:col-span-5 hidden sm:flex justify-end">
                    <motion.div
                      className="w-60 md:w-72 aspect-[3/4] bg-canvas-alt overflow-hidden border border-subtle"
                      initial={{ clipPath: 'inset(100% 0 0 0)', opacity: 0.5 }}
                      animate={{
                        clipPath: phase >= 2 ? 'inset(0% 0 0 0)' : 'inset(62% 0 0 0)',
                        opacity: phase >= 2 ? 1 : 0.45,
                      }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <img
                        src={EDITORIAL_ASSETS.heroSculpture}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              )}

              {phase >= 3 && (
                <motion.div
                  key="title-drop"
                  className="max-w-7xl mx-auto w-full relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.div
                    className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-56 lg:w-72 aspect-[3/4] overflow-hidden border border-subtle bg-canvas-alt"
                    initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.05 }}
                    animate={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <img
                      src={EDITORIAL_ASSETS.heroSculpture}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>

                  <div className="relative z-10">
                    <div className="overflow-hidden">
                      <h1 className="font-display text-[clamp(2.8rem,8.4vw,7.4rem)] leading-[0.98] tracking-[-0.025em] text-primary flex flex-wrap">
                        {line1Chars.map((ch, idx) => (
                          <motion.span
                            key={`l1-${idx}`}
                            className="inline-block"
                            initial={{ y: '110%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            transition={{
                              duration: 0.52,
                              delay: idx * 0.024,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {ch === ' ' ? '\u00A0' : ch}
                          </motion.span>
                        ))}
                      </h1>
                    </div>

                    <div className="overflow-hidden mt-1">
                      <span className="font-display italic text-[clamp(2.8rem,8.4vw,7.4rem)] leading-[0.98] tracking-[-0.02em] text-accent flex flex-wrap">
                        {line2Chars.map((ch, idx) => (
                          <motion.span
                            key={`l2-${idx}`}
                            className="inline-block"
                            initial={{ y: '110%', opacity: 0 }}
                            animate={{ y: '0%', opacity: 1 }}
                            transition={{
                              duration: 0.55,
                              delay: 0.16 + idx * 0.028,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {ch === ' ' ? '\u00A0' : ch}
                          </motion.span>
                        ))}
                      </span>
                    </div>

                    <motion.div
                      className="mt-8 flex items-center gap-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.48 }}
                    >
                      <span className="h-px w-10 bg-accent" aria-hidden="true" />
                      <span className="text-xs md:text-sm font-medium tracking-[0.14em] uppercase text-secondary">
                        {title}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-20 px-6 md:px-14 pb-10 md:pb-12">
            <div className="flex items-center justify-between font-mono-tech text-[11px] text-secondary mb-2.5">
              <span>
                {firstLine} {secondLine}
              </span>
              <span className="text-accent font-medium tabular-nums">
                {String(progress).padStart(3, '0')}%
              </span>
            </div>
            <div className="h-px w-full bg-canvas-alt overflow-hidden relative">
              <div className="absolute inset-0 bg-[var(--border-subtle)]" />
              <motion.div
                className="relative h-full bg-accent origin-left"
                animate={{ scaleX: progress / 100 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

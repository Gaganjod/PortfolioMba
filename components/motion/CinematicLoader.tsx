'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export function CinematicLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    // Only play full cinematic sequence once per browser session
    const seen = sessionStorage.getItem('ds_universe_intro_seen');
    if (seen === '1') {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        sessionStorage.setItem('ds_universe_intro_seen', '1');
        setTimeout(() => setVisible(false), 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="cinematic-loader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#040711] px-6 select-none"
          aria-hidden="true"
        >
          {/* Subtle ambient radial light */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.18)_0%,rgba(4,7,17,0)_60%)]" />

          <div className="relative flex flex-col items-center">
            {/* Orbital Precision Monogram */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <motion.div
                initial={{ rotate: 0, scale: 0.9, opacity: 0 }}
                animate={{ rotate: 360, scale: 1, opacity: 1 }}
                transition={{ duration: 2.2, ease: 'linear', repeat: Infinity }}
                className="absolute inset-0 rounded-full border border-blue-500/25 border-t-cyan-400/90"
              />
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: -360 }}
                transition={{ duration: 3.4, ease: 'linear', repeat: Infinity }}
                className="absolute inset-2 rounded-full border border-slate-500/15 border-b-blue-400/80"
              />
              <span className="font-display text-xl font-bold tracking-[0.2em] text-slate-100">
                DS
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-7 flex flex-col items-center gap-2 text-center"
            >
              <p className="font-mono-tabular text-[11px] tracking-[0.3em] text-cyan-400/90 uppercase">
                Initializing Financial Universe
              </p>
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-40 overflow-hidden rounded-full bg-slate-800/90">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-[width] duration-75"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <span className="font-mono-tabular w-10 text-right text-xs text-slate-300">
                  {progress}%
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={() => {
                sessionStorage.setItem('ds_universe_intro_seen', '1');
                setVisible(false);
              }}
              className="mt-8 text-[11px] tracking-[0.22em] text-slate-500 uppercase transition hover:text-slate-300"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

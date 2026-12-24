import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { profile } from '../data/portfolio';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic for snappy studio feel
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-[#020204] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[#c2a4ff]/[0.16] blur-[120px]"
          />

          {/* Subtle background marquee */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden opacity-[0.06] select-none"
          >
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="flex whitespace-nowrap text-[14vw] font-bold tracking-tight uppercase text-[#eae5ec]"
            >
              <span className="pr-12">
                {profile.name} · Developer · Builder ·
              </span>
              <span className="pr-12">
                {profile.name} · Developer · Builder ·
              </span>
            </motion.div>
          </div>

          <div className="relative flex flex-col items-center gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-3 px-6 py-2.5 rounded-full border border-[#c084fc]/35 bg-[#090610]/85 backdrop-blur-md"
            >
              <span className="w-2 h-2 rounded-full bg-[#c2a4ff] animate-pulse" />
              <span className="font-mono text-xs tracking-[0.26em] uppercase text-[#eae5ec]">
                {profile.monogram} — Loading Portfolio
              </span>
            </motion.div>

            <div className="text-7xl sm:text-8xl font-light font-mono tracking-tight text-[#eae5ec] tabular-nums">
              {String(progress).padStart(2, '0')}
              <span className="text-[#c2a4ff] text-3xl sm:text-4xl ml-1">%</span>
            </div>

            <div className="w-56 sm:w-72 h-px bg-white/[0.12] overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-[#7c4dff] via-[#c2a4ff] to-[#eae5ec]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

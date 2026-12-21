import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [percent, setPercent] = useState<number>(0);
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    const duration = reducedMotion ? 520 : 760;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const raw = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 3);
      const nextVal = Math.round(eased * 100);
      setPercent(nextVal);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 100);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="vietlam-preloader"
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#0A0A0C] px-6 py-8 sm:px-12 sm:py-10 text-[#F8F8F7] select-none"
          initial={{ y: '0%', opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.4 } }
              : {
                  y: '-100%',
                  transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
                }
          }
        >
          {/* Top precision telemetry */}
          <div className="flex items-center justify-between font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-white/45">
            <span>VIET LAM · WORKSHOP</span>
            <span>TOLERANCE ±0.5MM</span>
          </div>

          {/* Center wordmark + precision amber/steel hairline wipe */}
          <div className="mx-auto w-full max-w-xl">
            <div className="flex items-end justify-between mb-4">
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl sm:text-3xl font-bold tracking-[0.22em] uppercase text-[#F8F8F7]"
                >
                  VIET LAM
                </motion.div>
              </div>
              <div className="font-mono-tabular text-3xl sm:text-4xl font-medium text-white">
                {String(percent).padStart(2, '0')}
                <span className="text-[#E86A28] text-xl ml-0.5">%</span>
              </div>
            </div>

            {/* Precision hairline progress track */}
            <div className="relative h-[1px] w-full bg-white/15 overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-white/70 via-[#F28C48] to-[#E86A28]"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono-tabular text-[10px] tracking-[0.18em] uppercase text-white/40">
              <span>METALWORK &amp; ARCHITECTURAL INTERIORS</span>
              <span>HUẾ · VIETNAM</span>
            </div>
          </div>

          {/* Bottom hairline footer */}
          <div className="flex items-center justify-between font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-white/35">
            <span>CNC · STEEL · TIMBER</span>
            <span>LOADING ARCHIVE</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

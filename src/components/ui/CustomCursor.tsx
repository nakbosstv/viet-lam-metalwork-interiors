import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { siteConfig } from '../../data/siteConfig';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export const CustomCursor: React.FC = () => {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const smoothX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reducedMotion) {
      setEnabled(false);
      return;
    }

    const media = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateEnabled = () => setEnabled(media.matches);
    updateEnabled();
    media.addEventListener('change', updateEnabled);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const isTrigger = Boolean(target?.closest('[data-cursor="view-piece"]'));
      setActive(isTrigger);
    };

    const onLeaveWindow = () => setActive(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeaveWindow);

    return () => {
      media.removeEventListener('change', updateEnabled);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeaveWindow);
    };
  }, [mouseX, mouseY, reducedMotion]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none select-none will-change-transform"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      initial={false}
      animate={{
        opacity: active ? 1 : 0,
        scale: active ? 1 : 0.72,
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0C]/92 border border-white/20 px-4 py-2 text-[11px] font-medium tracking-[0.08em] uppercase text-white shadow-[0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
        <span>{t(siteConfig.ui.viewPieceCursor)}</span>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#F28C48]" />
      </div>
    </motion.div>
  );
};

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
  stop: () => void;
  start: () => void;
  scrollYRef: React.MutableRefObject<number>;
  scrollProgressRef: React.MutableRefObject<number>;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const scrollYRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const updateNativeScrollRefs = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollYRef.current = y;
      scrollProgressRef.current = Math.min(Math.max(y / docHeight, 0), 1);
    };

    if (prefersReducedMotion) {
      updateNativeScrollRefs();
      window.addEventListener('scroll', updateNativeScrollRefs, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateNativeScrollRefs);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      infinite: false,
    });

    lenisRef.current = lenis;

    const onLenisScroll = ({
      scroll,
      progress,
    }: {
      scroll: number;
      progress: number;
    }) => {
      scrollYRef.current = scroll;
      scrollProgressRef.current = progress;
      ScrollTrigger.update();
    };

    lenis.on('scroll', onLenisScroll);

    // Ensure touch/mobile inertial scrolling always updates scrollYRef & ScrollTrigger in sync
    const onNativeScroll = () => {
      updateNativeScrollRefs();
      ScrollTrigger.update();
    };
    window.addEventListener('scroll', onNativeScroll, { passive: true });

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', onNativeScroll);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(tickerCallback);
      lenis.off('scroll', onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = -72) => {
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset,
          duration: 1.25,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: 'auto' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior: 'auto' });
        }
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: 'auto' });
      }
    },
    [prefersReducedMotion]
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
    document.documentElement.classList.add('lenis-stopped');
  }, []);

  const start = useCallback(() => {
    document.documentElement.classList.remove('lenis-stopped');
    lenisRef.current?.start();
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      scrollTo,
      stop,
      start,
      scrollYRef,
      scrollProgressRef,
    }),
    [scrollTo, stop, start]
  );

  return (
    <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>
  );
};

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  }
  return ctx;
}

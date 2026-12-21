import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MaskedText } from './ui/MaskedText';

gsap.registerPlugin(ScrollTrigger);

export const ProcessSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const progressBarXRef = useRef<HTMLDivElement>(null);
  const progressBarYRef = useRef<HTMLDivElement>(null);
  const [litSteps, setLitSteps] = useState<number>(1);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const progressState = { value: 0 };

      gsap.to(progressState, {
        value: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          end: 'bottom 64%',
          scrub: 0.45,
          onUpdate: (self) => {
            const p = self.progress;
            if (progressBarXRef.current) {
              progressBarXRef.current.style.transform = `scaleX(${p})`;
            }
            if (progressBarYRef.current) {
              progressBarYRef.current.style.transform = `scaleY(${p})`;
            }
            const activeCount = p < 0.12 ? 1 : p < 0.45 ? 2 : p < 0.78 ? 3 : 4;
            setLitSteps(activeCount);
          },
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative w-full bg-[#0A0A0C] text-[#F8F8F7] border-b border-white/10 overflow-hidden"
    >
      {/* Subtle architectural dark grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cad-grid-dark opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#E86A28]" />
              <span className="font-mono-tabular text-[11px] font-medium tracking-[0.18em] uppercase text-white/60">
                {t(siteConfig.process.eyebrow)}
              </span>
            </div>
            <MaskedText
              key={`process-title-${lang}`}
              as="h2"
              lines={[t(siteConfig.process.title)]}
              className="text-[clamp(2rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-editorial text-[#F8F8F7] max-w-[20ch]"
            />
          </div>
          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-white/55">
            {t(siteConfig.process.subtitle)}
          </p>
        </div>

        {/* Scroll-Animated Warm Amber Progress Hairline (Horizontal Desktop + Vertical Mobile) */}
        <div className="mt-14 lg:mt-16 relative">
          {/* Desktop Horizontal Hairline */}
          <div className="hidden lg:block relative h-[1px] w-full bg-white/12 mb-10">
            <div
              ref={progressBarXRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-[#E86A28] via-[#F28C48] to-[#E86A28] shadow-[0_0_14px_rgba(232,106,40,0.7)] will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Mobile Vertical Hairline Spine */}
          <div className="lg:hidden absolute left-[7px] top-3 bottom-3 w-[1.5px] bg-white/12">
            <div
              ref={progressBarYRef}
              className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-[#E86A28] via-[#F28C48] to-[#E86A28] shadow-[0_0_14px_rgba(232,106,40,0.75)] will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {/* 4 Process Steps */}
          <div className="grid grid-cols-1 gap-6 pl-7 lg:pl-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {siteConfig.process.steps.map((step, idx) => {
              const isLit = idx < litSteps;
              return (
                <div
                  key={step.index}
                  className={`relative rounded-xl border p-6 transition-all duration-500 ${
                    isLit
                      ? 'border-[#E86A28]/45 bg-[#111114] shadow-[0_12px_36px_rgba(0,0,0,0.35)]'
                      : 'border-white/10 bg-[#111114]/45'
                  }`}
                >
                  {/* Step Node & Amber Glow Dot */}
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-all duration-500 ${
                          isLit
                            ? 'bg-[#E86A28] shadow-[0_0_12px_#E86A28]'
                            : 'bg-white/20'
                        }`}
                      />
                      <span
                        className={`font-mono-tabular text-sm font-medium transition-colors duration-500 ${
                          isLit ? 'text-[#F28C48]' : 'text-white/40'
                        }`}
                      >
                        STEP {step.index}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-white/30">
                      0{idx + 1}/04
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-[19px] font-semibold leading-snug tracking-editorial text-white">
                    {t(step.title)}
                  </h3>

                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">
                    {t(step.description)}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <span className="font-mono-tabular text-[11px] text-white/75">
                      → {t(step.deliverable)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { HeroCanvas } from './three/HeroCanvas';
import { MaskedText } from './ui/MaskedText';
import { MagneticButton } from './ui/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ ready }) => {
  const { lang, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { xPercent: 0, yPercent: 0, scale: 1 },
          {
            xPercent: -6,
            yPercent: -14,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { yPercent: 0, scale: 1.04 },
          {
            yPercent: 12,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0D0D10] text-[#F8F8F7] pt-[84px]"
    >
      {/* Layer 1: Monochrome Architectural Steel & Timber Editorial Backdrop */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={siteConfig.hero.backdropImage}
          alt=""
          className="h-full w-full object-cover object-[center_26%] opacity-[0.46] saturate-[0.65] contrast-115"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.opacity = '0';
          }}
        />
        {/* Deep obsidian-to-silver atmospheric editorial contrast overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0C]/94 via-[#0D0D10]/72 to-[#0D0D10]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0C]/75 via-transparent to-[#0A0A0C]" />
        {/* Warm amber CNC/welding flare glow */}
        <div className="absolute right-[10%] top-[18%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,106,40,0.22)_0%,rgba(242,140,72,0.06)_42%,transparent_72%)] blur-2xl" />
        <div className="absolute left-[-8%] bottom-[16%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(221,220,216,0.1)_0%,transparent_65%)] blur-3xl" />
      </div>

      {/* Layer 2: Interactive Three.js Procedural Amber/Steel Particle Ring */}
      <HeroCanvas className="absolute inset-0 z-[1]" />

      {/* Subtle architectural hairline coordinate guides */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[68px] bottom-0 z-[2] mx-auto max-w-[1440px] border-x border-white/[0.06]"
      />

      {/* Layer 3: Asymmetric Editorial Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pt-10 pb-8 sm:px-8 lg:px-12 lg:pt-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Eyebrow + Masked Kinetic Headline + Craft Line + Dual Magnetic CTAs */}
          <div className="lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#E86A28]" />
              <span className="font-mono-tabular text-[11px] font-medium tracking-[0.2em] uppercase text-[#DDDCD8]">
                {t(siteConfig.hero.eyebrow)}
              </span>
            </motion.div>

            <MaskedText
              key={`hero-headline-${lang}-${ready}`}
              as="h1"
              immediate={ready}
              delay={0.12}
              stagger={0.09}
              lines={siteConfig.hero.headlineLines[lang]}
              className="text-[clamp(2.05rem,5.4vw,4.85rem)] font-semibold leading-[1.06] tracking-editorial text-[#F8F8F7] max-w-[16ch]"
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.75, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex items-center gap-3 text-sm sm:text-[15px] text-[#DDDCD8]/80"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-[#E86A28] shadow-[0_0_12px_#E86A28]" />
              <span className="font-normal tracking-[-0.01em]">
                {t(siteConfig.hero.craftLine)}
              </span>
            </motion.div>

            {/* Dual Magnetic Pill CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={() => scrollTo('#contact', -64)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F8F8F7] px-7 py-3.5 text-[13px] font-semibold tracking-[-0.01em] text-[#0A0A0C] transition-colors duration-300 hover:bg-[#E86A28] hover:text-white"
              >
                <span>{t(siteConfig.hero.primaryCta)}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollTo('#works', -64)}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-[13px] font-medium tracking-[-0.01em] text-[#F8F8F7] backdrop-blur-md transition-all duration-300 hover:border-white/45 hover:bg-white/[0.1]"
              >
                <span>{t(siteConfig.hero.secondaryCta)}</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#F28C48] transition-transform duration-300 group-hover:translate-y-0.5" />
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Floating Frosted Glass Technical Card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 xl:col-span-4"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#111114]/65 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Top warm amber precision accent edge */}
              <div className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-[#E86A28]/70 to-transparent" />

              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
                  <Sparkles className="h-3.5 w-3.5 text-[#E86A28]" />
                  {t(siteConfig.hero.glassCard.badge)}
                </span>
                <span className="shrink-0 whitespace-nowrap font-mono-tabular text-[10px] tracking-[0.16em] text-white/45">
                  {siteConfig.hero.glassCard.code}
                </span>
              </div>

              <p className="mt-3.5 text-[13px] leading-relaxed text-[#DDDCD8]/75">
                {t(siteConfig.hero.glassCard.subtitle)}
              </p>

              <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                {siteConfig.hero.glassCard.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2.5 text-xs"
                  >
                    <span className="text-white/50">{t(spec.label)}</span>
                    <span className="font-mono-tabular font-medium text-[#F8F8F7]">
                      {t(spec.value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Edge: Scroll-Scrubbed Edge-to-Edge VIET LAM Display Watermark */}
      <div className="relative z-10 w-full overflow-hidden border-t border-white/10 pt-3 pb-10 sm:pb-3">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12 mb-1 font-mono-tabular text-[10px] tracking-[0.18em] uppercase text-white/40">
          <span>{siteConfig.brand.established}</span>
          <button
            type="button"
            onClick={() => scrollTo('#workshop', -64)}
            className="inline-flex items-center gap-1.5 hover:text-[#F28C48] transition-colors"
          >
            <span>{t(siteConfig.hero.scrollHint)}</span>
            <ArrowDown className="h-3 w-3" />
          </button>
        </div>

        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="select-none whitespace-nowrap text-center font-sans font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-white/[0.085] will-change-transform"
          style={{ fontSize: 'clamp(4.2rem, 17.5vw, 17.5rem)' }}
        >
          VIET LAM
        </div>
      </div>
    </section>
  );
};

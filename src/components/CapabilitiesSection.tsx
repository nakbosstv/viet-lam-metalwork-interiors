import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig, type CategoryId } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { MaskedText } from './ui/MaskedText';
import { ShowcaseImage } from './ui/ShowcaseImage';

interface CapabilitiesSectionProps {
  onSelectCategoryForLookbook: (category: CategoryId) => void;
}

const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({ value, suffix }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const prevValueRef = useRef<number>(value);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      prevValueRef.current = value;
      return;
    }

    const from = prevValueRef.current;
    const to = value;
    prevValueRef.current = value;
    if (from === to) {
      setDisplay(to);
      return;
    }

    const duration = 520;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, reducedMotion]);

  return (
    <span className="font-mono-tabular">
      {display}
      <span className="text-[#E86A28]">{suffix}</span>
    </span>
  );
};

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectCategoryForLookbook,
}) => {
  const { lang, t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const items = siteConfig.capabilities.items;
  const activeItem = items[activeIndex] ?? items[0];

  const handleJumpToLookbook = (categoryId: Exclude<CategoryId, 'all'>) => {
    onSelectCategoryForLookbook(categoryId);
    scrollTo('#works', -64);
  };

  return (
    <section
      id="craft"
      className="relative w-full bg-[#F8F8F7] text-[#111111] border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* Top Header */}
        <div className="mb-14 flex flex-col gap-6 border-b border-[#E5E5E5] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#E86A28]" />
              <span className="font-mono-tabular text-[11px] font-medium tracking-[0.18em] uppercase text-[#525252]">
                {t(siteConfig.capabilities.eyebrow)}
              </span>
            </div>
            <MaskedText
              key={`cap-title-${lang}`}
              as="h2"
              lines={[t(siteConfig.capabilities.title)]}
              className="text-[clamp(2rem,3.6vw,3.35rem)] font-semibold leading-[1.08] tracking-editorial text-[#111111]"
            />
          </div>

          <p className="max-w-md text-sm sm:text-[15px] leading-relaxed text-[#737373]">
            {t(siteConfig.capabilities.subtitle)}
          </p>
        </div>

        {/* Main Interactive Split: Left 5 Hairline Rows | Right Sticky Dark Obsidian Preview Panel */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: 5 Hairline-Divided Interactive Rows */}
          <div className="lg:col-span-7 divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className={`group relative cursor-pointer py-7 sm:py-8 px-2 sm:px-4 transition-colors duration-400 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E86A28] ${
                    isActive ? 'bg-white' : 'bg-transparent hover:bg-white/60'
                  }`}
                >
                  {/* Active Amber Left Accent Bar */}
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-400 ${
                      isActive ? 'bg-[#E86A28] opacity-100' : 'bg-transparent opacity-0'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <span
                        className={`font-mono-tabular text-xs sm:text-sm pt-1.5 transition-colors duration-300 ${
                          isActive ? 'text-[#E86A28] font-semibold' : 'text-[#737373]'
                        }`}
                      >
                        {item.index}
                      </span>

                      <div>
                        <h3
                          className={`text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-editorial transition-colors duration-300 ${
                            isActive ? 'text-[#111111]' : 'text-[#525252] group-hover:text-[#111111]'
                          }`}
                        >
                          {t(item.title)}
                        </h3>

                        <p
                          className={`mt-2.5 max-w-xl text-sm leading-relaxed transition-colors duration-300 ${
                            isActive ? 'text-[#525252]' : 'text-[#737373]'
                          }`}
                        >
                          {t(item.summary)}
                        </p>

                        {/* Material pills */}
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {item.materials.map((mat, mIdx) => (
                            <span
                              key={mIdx}
                              className={`inline-flex items-center rounded-full border px-3 py-1 font-mono-tabular text-[11px] transition-colors ${
                                isActive
                                  ? 'border-[#111111]/15 bg-[#F8F8F7] text-[#111111]'
                                  : 'border-[#E5E5E5] bg-transparent text-[#737373]'
                              }`}
                            >
                              {t(mat)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleJumpToLookbook(item.id);
                      }}
                      aria-label={`${t(item.title)} — ${lang === 'vi' ? 'Xem mẫu trưng bày' : 'View lookbook samples'}`}
                      className={`mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white hover:bg-[#E86A28] hover:border-[#E86A28]'
                          : 'border-[#E5E5E5] text-[#737373] group-hover:border-[#111111] group-hover:text-[#111111]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Mobile Inline Obsidian Preview with Smooth Clip-Path & Counter Animation (< lg) */}
                  <div className="lg:hidden">
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={`mobile-preview-${item.id}`}
                          initial={
                            reducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0, marginTop: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                          exit={
                            reducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0, marginTop: 0 }
                          }
                          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="overflow-hidden rounded-xl bg-[#111114] text-white border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
                            <motion.div
                              initial={
                                reducedMotion
                                  ? false
                                  : { clipPath: 'inset(14% 0% 0% 0%)', scale: 1.05 }
                              }
                              animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                              className="aspect-[16/10] w-full overflow-hidden"
                            >
                              <ShowcaseImage
                                src={item.image}
                                alt={t(item.imageAlt)}
                                code={`CRAFT · ${item.index}`}
                                revealOnScroll={false}
                                className="h-full w-full"
                              />
                            </motion.div>
                            <div className="flex items-center justify-between gap-3 p-4 border-t border-white/10">
                              <div className="min-w-0">
                                <span className="block font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-[#F28C48]">
                                  {t(item.tolerance)}
                                </span>
                                <span className="mt-1 block text-xs text-white/65">
                                  {t(item.statLabel)}
                                </span>
                              </div>
                              <span className="shrink-0 text-3xl font-semibold text-white">
                                <AnimatedCounter
                                  value={item.statNumber}
                                  suffix={item.statSuffix}
                                />
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Dark Obsidian Preview Panel (#111114) */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-[96px]">
            <div className="overflow-hidden rounded-2xl bg-[#111114] text-[#F8F8F7] border border-white/10 shadow-[0_28px_70px_rgba(0,0,0,0.22)]">
              {/* Panel Top Metadata Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-white/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
                  {t(siteConfig.capabilities.panelMetaLabel)} · {activeItem.index}
                </span>
                <button
                  type="button"
                  onClick={() => handleJumpToLookbook(activeItem.id)}
                  className="inline-flex items-center gap-1 font-mono-tabular text-[11px] tracking-[0.1em] uppercase text-[#F28C48] hover:text-white transition-colors"
                >
                  <span>{lang === 'vi' ? 'Xem mẫu' : 'View Works'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Clip-Path Morphing Visual Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0C]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.id}
                    initial={
                      reducedMotion
                        ? { opacity: 1 }
                        : { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.25, scale: 1.05 }
                    }
                    animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { clipPath: 'inset(0% 0% 14% 0%)', opacity: 0.2, scale: 0.98 }
                    }
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ShowcaseImage
                      src={activeItem.image}
                      alt={t(activeItem.imageAlt)}
                      code={`CRAFT · ${activeItem.index}`}
                      revealOnScroll={false}
                      className="h-full w-full"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#111114] via-[#111114]/40 to-transparent" />
              </div>

              {/* Technical Spec & Oversized Animated Stat */}
              <div className="p-6">
                <p className="font-mono-tabular text-[11px] tracking-[0.12em] uppercase text-[#F28C48]">
                  {t(activeItem.tolerance)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeItem.materials.map((mat, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-white/80"
                    >
                      {t(mat)}
                    </span>
                  ))}
                </div>

                {/* Oversized Animated Counter Block */}
                <div className="mt-7 flex items-end justify-between border-t border-white/10 pt-5">
                  <div>
                    <div className="text-[clamp(2.8rem,4.5vw,4.25rem)] font-semibold leading-none tracking-tight text-white">
                      <AnimatedCounter
                        value={activeItem.statNumber}
                        suffix={activeItem.statSuffix}
                      />
                    </div>
                    <p className="mt-2 text-xs text-white/55">{t(activeItem.statLabel)}</p>
                  </div>

                  <div className="text-right">
                    <span className="block font-mono-tabular text-lg font-medium text-white/90">
                      150<span className="text-[#E86A28]">+</span>
                    </span>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/40 max-w-[130px]">
                      {t(siteConfig.capabilities.totalProjectsLabel)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

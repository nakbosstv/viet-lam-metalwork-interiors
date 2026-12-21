import React from 'react';
import { ArrowRight, Move3D } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { WorkshopWireframeCanvas } from './three/WorkshopWireframeCanvas';
import { MagneticButton } from './ui/MagneticButton';

export const WorkshopSection: React.FC = () => {
  const { t } = useLanguage();
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="workshop"
      className="relative w-full bg-white text-[#111111] border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* Section Eyebrow Header */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#E86A28]" />
            <span className="font-mono-tabular text-[11px] font-medium tracking-[0.18em] uppercase text-[#525252]">
              {t(siteConfig.workshop.eyebrow)}
            </span>
          </div>
          <span className="font-mono-tabular text-[11px] tracking-[0.14em] uppercase text-[#737373]">
            01 / 05 · ARCHITECTURE &amp; METALWORK
          </span>
        </div>

        {/* Pure White 2-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Procedural 3D Wireframe Steel Truss & Staircase Canvas */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#E5E5E5] bg-[#F8F8F7] bg-cad-grid">
              {/* Top CAD Technical Bar */}
              <div className="flex items-center justify-between border-b border-[#E5E5E5] bg-white/80 px-4 py-3 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E86A28]" />
                  <span className="font-mono-tabular text-[10px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-[#111111]">
                    {siteConfig.workshop.cadLabel}
                  </span>
                </div>
                <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-[#737373]">
                  3D · WEBGL
                </span>
              </div>

              {/* Interactive Three.js Wireframe Stage */}
              <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full">
                {/* Architectural Corner Hairline Ticks */}
                <span className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-[#111111]/30" />
                <span className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[#111111]/30" />
                <span className="pointer-events-none absolute left-4 bottom-4 h-3 w-3 border-l border-b border-[#111111]/30" />
                <span className="pointer-events-none absolute right-4 bottom-4 h-3 w-3 border-r border-b border-[#111111]/30" />

                <WorkshopWireframeCanvas className="h-full w-full" />

                {/* Floating Subtle Interaction Pill */}
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5E5] bg-white/90 px-3 py-1.5 font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-[#525252] backdrop-blur-sm">
                    <Move3D className="h-3.5 w-3.5 text-[#E86A28]" />
                    {t(siteConfig.ui.dragOrbitHint)}
                  </span>
                  <span className="hidden sm:inline-block font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-[#737373] bg-white/80 px-2.5 py-1 rounded-full border border-[#E5E5E5]">
                    {t(siteConfig.workshop.cadSublabel)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Lumora-Style Mixed-Weight Editorial Statement + 4 Tactile Material Swatches */}
          <div className="lg:col-span-6">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-[clamp(1.45rem,2.45vw,2.15rem)] leading-[1.35] tracking-editorial">
                <span className="font-semibold text-[#111111]">
                  {t(siteConfig.workshop.editorialLead)}{' '}
                </span>
                <span className="font-normal text-[#737373]">
                  {t(siteConfig.workshop.editorialBody)}
                </span>
              </p>
            </motion.div>

            {/* 4 Tactile Material Swatches */}
            <div className="mt-11 border-t border-[#E5E5E5] pt-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono-tabular text-[11px] font-medium tracking-[0.16em] uppercase text-[#737373]">
                  {t(siteConfig.workshop.materialsHeading)}
                </span>
                <span className="font-mono-tabular text-[11px] text-[#737373]">04</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {siteConfig.workshop.materials.map((mat, index) => (
                  <motion.div
                    key={mat.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex items-center gap-4 rounded-xl border border-[#E5E5E5] bg-[#F8F8F7] p-3.5 transition-all duration-300 hover:border-[#111111]/30 hover:bg-white"
                  >
                    {/* Tactile Finish Swatch Chip */}
                    <div
                      className="relative h-12 w-12 shrink-0 rounded-lg border border-black/10 shadow-inner transition-transform duration-500 ease-editorial group-hover:scale-105"
                      style={{ background: mat.swatchStyle }}
                    >
                      <span
                        className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full ring-1 ring-white/50"
                        style={{ backgroundColor: mat.accentDot }}
                      />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono-tabular text-[10px] tracking-[0.14em] text-[#737373]">
                        {mat.code}
                      </span>
                      <h3 className="text-[14px] font-semibold tracking-[-0.01em] text-[#111111] truncate">
                        {t(mat.name)}
                      </h3>
                      <p className="text-[12px] text-[#737373] truncate">{t(mat.spec)}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Magnetic CTA Pill */}
            <div className="mt-10">
              <MagneticButton
                onClick={() => scrollTo('#craft', -64)}
                className="group inline-flex items-center gap-3 rounded-full bg-[#0A0A0C] px-7 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#E86A28]"
              >
                <span>{t(siteConfig.workshop.cta)}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

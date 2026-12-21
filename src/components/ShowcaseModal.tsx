import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Layers, MessageCircle, Ruler, Sparkles, X } from 'lucide-react';
import { siteConfig, type ShowcaseItem } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { ShowcaseImage } from './ui/ShowcaseImage';

interface ShowcaseModalProps {
  piece: ShowcaseItem | null;
  onClose: () => void;
  onInquirePiece: (piece: ShowcaseItem) => void;
}

export const ShowcaseModal: React.FC<ShowcaseModalProps> = ({
  piece,
  onClose,
  onInquirePiece,
}) => {
  const { t } = useLanguage();
  const { stop, start } = useSmoothScroll();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!piece) return;

    stop();
    const prevActive = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      start();
      prevActive?.focus?.();
    };
  }, [piece, onClose, start, stop]);

  const categoryLabel = piece
    ? siteConfig.showcase.filters.find((f) => f.id === piece.category)?.label
    : null;

  return (
    <AnimatePresence>
      {piece && (
        <motion.div
          key="showcase-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0C]/82 p-3 sm:p-6 md:p-10 backdrop-blur-md"
        >
          <motion.div
            key={piece.id}
            data-lenis-prevent
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[88vh] w-full max-w-5xl grid-cols-1 overflow-y-auto modal-scroll rounded-2xl border border-white/15 bg-[#111114] text-[#F8F8F7] shadow-[0_32px_90px_rgba(0,0,0,0.65)] md:grid-cols-12 md:overflow-hidden"
          >
            {/* Floating Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t(siteConfig.ui.closeModal)}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0C]/80 text-white backdrop-blur-md transition-colors hover:border-[#E86A28] hover:bg-[#E86A28] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Large Museum-Grade Photography */}
            <div className="relative bg-[#0A0A0C] md:col-span-5 lg:col-span-6 md:min-h-[480px]">
              <div className="h-[240px] sm:h-[290px] md:h-full w-full">
                <ShowcaseImage
                  src={piece.image}
                  alt={t(piece.title)}
                  code={piece.code}
                  revealOnScroll={false}
                  priority
                  className="h-full w-full"
                />
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full border border-white/15 bg-[#0A0A0C]/80 px-3 py-1 font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-white backdrop-blur-md">
                  {piece.code} · {piece.year}
                </span>
                <span className="rounded-full border border-white/15 bg-[#0A0A0C]/80 px-3 py-1 font-mono-tabular text-[11px] text-white/80 backdrop-blur-md">
                  {t(piece.location)}
                </span>
              </div>
            </div>

            {/* Right Column: Craft Specifications & Always-Visible Direct Consultation Actions */}
            <div className="flex flex-col md:col-span-7 lg:col-span-6 md:max-h-[88vh] md:overflow-hidden">
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto modal-scroll p-5 sm:p-7 pb-4"
              >
                {categoryLabel && (
                  <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-[#F28C48]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
                    <span>{t(categoryLabel)}</span>
                  </div>
                )}

                <h3
                  id="showcase-modal-title"
                  className="mt-2.5 pr-10 text-xl sm:text-2xl font-semibold leading-tight tracking-editorial text-white"
                >
                  {t(piece.title)}
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#DDDCD8]/80">
                  {t(piece.description)}
                </p>

                {/* Technical Craft Specification List */}
                <div className="mt-5 space-y-3.5 border-t border-white/10 pt-4">
                  <div>
                    <div className="mb-2 flex items-center gap-2 font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-white/45">
                      <Layers className="h-3.5 w-3.5 text-[#E86A28]" />
                      <span>{t(siteConfig.showcase.modal.materialsLabel)}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {piece.materials.map((mat, i) => (
                        <span
                          key={i}
                          className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-xs text-white/90"
                        >
                          {t(mat)}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-3.5 sm:grid-cols-2">
                    <div>
                      <div className="mb-1 flex items-center gap-1.5 font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-white/45">
                        <Sparkles className="h-3 w-3 text-[#E86A28]" />
                        <span>{t(siteConfig.showcase.modal.finishLabel)}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-white/85">{t(piece.finish)}</p>
                    </div>

                    <div>
                      <div className="mb-1 flex items-center gap-1.5 font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-white/45">
                        <Compass className="h-3 w-3 text-[#E86A28]" />
                        <span>{t(siteConfig.showcase.modal.applicationLabel)}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-white/85">
                        {t(piece.application)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-3.5">
                    <div className="mb-1 flex items-center gap-1.5 font-mono-tabular text-[10px] tracking-[0.14em] uppercase text-white/45">
                      <Ruler className="h-3 w-3 text-[#E86A28]" />
                      <span>{t(siteConfig.showcase.modal.dimensionsLabel)}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-white/85">
                      {t(piece.dimensionsNote)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Pinned Bottom Bespoke Note + Direct Contact CTAs */}
              <div className="shrink-0 border-t border-white/10 bg-[#0D0D10]/90 px-5 py-4 sm:px-7 sm:py-5">
                <p className="mb-3 text-[11.5px] text-white/55">
                  {t(siteConfig.showcase.modal.bespokeNote)}
                </p>

                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={siteConfig.contact.zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E86A28] px-5 py-3 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#F28C48]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{t(siteConfig.showcase.modal.zaloCta)}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onInquirePiece(piece)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[#0A0A0C]"
                  >
                    <span>{t(siteConfig.showcase.modal.inquireCta)}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

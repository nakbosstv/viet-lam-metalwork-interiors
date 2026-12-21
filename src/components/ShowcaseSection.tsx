import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers, Package } from 'lucide-react';
import { siteConfig, type CategoryId, type ShowcaseItem } from '../data/siteConfig';
import { catalogConfig } from '../data/catalogConfig';
import { useLanguage } from '../context/LanguageContext';
import { MaskedText } from './ui/MaskedText';
import { ShowcaseImage } from './ui/ShowcaseImage';
import { MagneticButton } from './ui/MagneticButton';

interface ShowcaseSectionProps {
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  onSelectPiece: (piece: ShowcaseItem) => void;
  onOpenCatalog: () => void;
}

export const ShowcaseSection: React.FC<ShowcaseSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectPiece,
  onOpenCatalog,
}) => {
  const { lang, t } = useLanguage();

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return siteConfig.showcase.items;
    return siteConfig.showcase.items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const categoryLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const f of siteConfig.showcase.filters) {
      map[f.id] = t(f.label);
    }
    return map;
  }, [t]);

  return (
    <section
      id="works"
      className="relative w-full bg-white text-[#111111] border-b border-[#E5E5E5]"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-32">
        {/* Editorial Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#E86A28]" />
              <span className="font-mono-tabular text-[11px] font-medium tracking-[0.18em] uppercase text-[#525252]">
                {t(siteConfig.showcase.eyebrow)}
              </span>
            </div>
            <MaskedText
              key={`works-title-${lang}`}
              as="h2"
              lines={[t(siteConfig.showcase.title)]}
              className="text-[clamp(2rem,3.8vw,3.45rem)] font-semibold leading-[1.08] tracking-editorial text-[#111111] max-w-[20ch]"
            />
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#737373]">
              {t(siteConfig.showcase.subtitle)}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F8F8F7] px-3.5 py-1.5 font-mono-tabular text-[10px] tracking-[0.08em] uppercase text-[#525252]">
              <Layers className="h-3.5 w-3.5 text-[#E86A28] shrink-0" />
              <span>{t(siteConfig.showcase.pureShowcaseNote)}</span>
            </div>
          </div>
        </div>

        {/* Filter Bar with Framer Motion layoutId Active Pill */}
        <div className="mt-12 border-y border-[#E5E5E5] py-4">
          <div
            role="tablist"
            aria-label="Filter bespoke metalwork pieces"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pr-4 md:flex-wrap md:overflow-visible md:pr-0 pb-0.5"
          >
            {siteConfig.showcase.filters.map((filter) => {
              const isSelected = activeCategory === filter.id;
              const count =
                filter.id === 'all'
                  ? siteConfig.showcase.items.length
                  : siteConfig.showcase.items.filter((i) => i.category === filter.id).length;

              return (
                <button
                  key={filter.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`relative isolate shrink-0 rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isSelected
                      ? 'text-white'
                      : 'text-[#525252] hover:bg-[#F5F5F4] hover:text-[#111111]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="showcase-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[#0A0A0C]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{t(filter.label)}</span>
                    <span
                      className={`font-mono-tabular text-[10px] ${
                        isSelected ? 'text-[#F28C48]' : 'text-[#8C8C8C]'
                      }`}
                    >
                      {String(count).padStart(2, '0')}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid — Strictly Pure Showcase (Zero Prices / Cart) */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-12"
        >
          {filteredItems.map((piece, idx) => {
            // Preserve each photo's native portrait/landscape aspect ratio even when filtered
            const spanClass =
              activeCategory === 'all' ? piece.colSpanClass : 'md:col-span-6 lg:col-span-6';
            const aspectClass =
              activeCategory === 'all'
                ? piece.aspectClass
                : piece.aspectClass === 'aspect-[4/3]'
                  ? 'aspect-[4/3]'
                  : 'aspect-[4/5]';

            return (
              <motion.article
                key={piece.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                whileTap={{ scale: 0.985 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col ${spanClass}`}
              >
                <button
                  type="button"
                  data-cursor="view-piece"
                  onClick={() => onSelectPiece(piece)}
                  className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A28] rounded-xl active:opacity-95"
                >
                  {/* Visual Frame with Clip-Path Reveal & Metallic Light-Sheen Hover */}
                  <div
                    className={`card-sheen relative w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#141418] ${aspectClass}`}
                  >
                    <ShowcaseImage
                      src={piece.image}
                      alt={t(piece.title)}
                      code={piece.code}
                      delay={Math.min((idx % 3) * 0.08, 0.2)}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-editorial group-hover:scale-[1.045] group-active:scale-[1.03]"
                    />

                    {/* Subtle Dark Top/Bottom Edge Gradients for Crisp Badges */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />

                    {/* Top Monospace Catalog Code & Year */}
                    <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between">
                      <span className="rounded-full bg-[#0A0A0C]/75 border border-white/15 px-3 py-1 font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-white backdrop-blur-md">
                        {piece.code}
                      </span>
                      <span className="rounded-full bg-white/90 px-3 py-1 font-mono-tabular text-[10px] font-medium tracking-[0.06em] text-[#111111] backdrop-blur-md">
                        {categoryLabelMap[piece.category]}
                      </span>
                    </div>

                    {/* Bottom Material Spec Pill + Mobile "Xem mẫu" Cue */}
                    <div className="pointer-events-none absolute bottom-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
                      <span className="truncate rounded-full bg-[#0A0A0C]/75 border border-white/15 px-3 py-1 text-[11px] text-white/90 backdrop-blur-md">
                        {t(piece.materials[0])}
                      </span>
                      <span className="inline-flex h-8 shrink-0 items-center justify-center gap-1 rounded-full bg-white/95 px-2.5 lg:w-8 lg:px-0 text-[#0A0A0C] transition-all duration-300 group-hover:bg-[#E86A28] group-hover:text-white">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.06em] lg:hidden">
                          {t(siteConfig.ui.viewPieceCursor)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                      </span>
                    </div>
                  </div>

                  {/* Editorial Card Metadata Below Image */}
                  <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-4">
                    <div>
                      <h3 className="text-[18px] sm:text-[20px] font-semibold leading-snug tracking-editorial text-[#111111] transition-colors duration-300 group-hover:text-[#E86A28]">
                        {t(piece.title)}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#737373] line-clamp-2">
                        {t(piece.subtitle)}
                      </p>
                    </div>
                    <div className="shrink-0 text-right font-mono-tabular text-[11px] text-[#737373]">
                      <span className="block text-[#111111]">{piece.year}</span>
                      <span className="block mt-0.5">{t(piece.location)}</span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Editorial Bridge Banner to "Phụ kiện & Cửa lắp ghép" Catalog */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0C] text-[#F8F8F7] relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cad-grid-dark opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-60px] top-[-60px] h-[260px] w-[260px] rounded-full bg-[radial-gradient(circle,rgba(232,106,40,0.22)_0%,transparent_70%)] blur-2xl"
          />
          <div className="relative z-10 flex flex-col gap-6 p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono-tabular text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#F28C48]">
                <Package className="h-3.5 w-3.5 text-[#E86A28]" />
                <span>{t(catalogConfig.eyebrow)}</span>
              </div>
              <h3 className="mt-3 text-2xl sm:text-3xl font-semibold leading-tight tracking-editorial text-white">
                {lang === 'vi'
                  ? 'Cần mua lẻ hoa văn sắt rèn, tấm CNC, cửa cổng hoặc khung lắp ghép?'
                  : 'Looking for forged iron motifs, CNC panels, prefab doors & steel kits?'}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                {lang === 'vi'
                  ? 'Xem bảng giá tham khảo trực tiếp tại Xưởng Viết Lâm — chọn nhiều mẫu, quy cách & số lượng rồi chốt đơn gửi thẳng Zalo và Gmail.'
                  : 'Browse reference workshop rates, choose variants & quantities, and send your itemized order directly via Zalo & Gmail.'}
              </p>
            </div>

            <div className="shrink-0">
              <MagneticButton
                onClick={onOpenCatalog}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E86A28] px-7 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#F28C48]"
              >
                <span>
                  {lang === 'vi'
                    ? 'Mở danh mục Phụ kiện & Cửa'
                    : 'Open Parts & Doors Catalog'}
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

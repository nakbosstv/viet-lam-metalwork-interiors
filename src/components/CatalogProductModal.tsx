import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Clock,
  Layers,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  catalogConfig,
  formatVnd,
  type CatalogProduct,
} from '../data/catalogConfig';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useCart } from '../context/CartContext';
import { ShowcaseImage } from './ui/ShowcaseImage';

interface CatalogProductModalProps {
  product: CatalogProduct | null;
  initialVariantId?: string;
  onClose: () => void;
}

export const CatalogProductModal: React.FC<CatalogProductModalProps> = ({
  product,
  initialVariantId,
  onClose,
}) => {
  const { lang, t } = useLanguage();
  const { stop, start } = useSmoothScroll();
  const { addItem, openDrawer } = useCart();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [qty, setQty] = useState<number>(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedVariantId(initialVariantId || product.variants[0]?.id || '');
    setQty(1);
    setJustAdded(false);

    stop();
    const prevActive = document.activeElement as HTMLElement | null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      start();
      prevActive?.focus?.();
    };
  }, [product, initialVariantId, onClose, start, stop]);

  const activeVariant =
    product?.variants.find((v) => v.id === selectedVariantId) ?? product?.variants[0];

  const categoryMeta = product
    ? catalogConfig.categories.find((c) => c.id === product.category)
    : null;

  const handleAdd = () => {
    if (!product || !activeVariant) return;
    addItem(product.id, activeVariant.id, qty);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleAddAndOpenOrder = () => {
    if (!product || !activeVariant) return;
    addItem(product.id, activeVariant.id, qty);
    onClose();
    window.setTimeout(() => openDrawer(), 120);
  };

  return (
    <AnimatePresence>
      {product && activeVariant && (
        <motion.div
          key="catalog-product-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="catalog-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[105] flex items-center justify-center bg-[#0A0A0C]/82 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            key={product.id}
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-5xl grid-cols-1 overflow-y-auto modal-scroll rounded-2xl border border-white/15 bg-[#111114] text-[#F8F8F7] shadow-[0_32px_90px_rgba(0,0,0,0.65)] md:grid-cols-12 md:overflow-hidden"
          >
            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={t(siteConfig.ui.closeModal)}
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0A0A0C]/85 text-white backdrop-blur-md transition-colors hover:border-[#E86A28] hover:bg-[#E86A28]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Column: Real Product Photograph */}
            <div className="relative bg-[#0A0A0C] md:col-span-5 lg:col-span-6 md:min-h-[480px]">
              <div className="h-[240px] sm:h-[300px] md:h-full w-full">
                <ShowcaseImage
                  src={product.image}
                  alt={t(product.name)}
                  code={product.sku}
                  revealOnScroll={false}
                  priority
                  className="h-full w-full"
                />
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="rounded-full border border-white/15 bg-[#0A0A0C]/85 px-3 py-1 font-mono-tabular text-[11px] tracking-[0.16em] uppercase text-white backdrop-blur-md">
                  {product.sku}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0A0C]/85 px-3 py-1 font-mono-tabular text-[10px] text-white/85 backdrop-blur-md">
                  <Clock className="h-3 w-3 text-[#E86A28]" />
                  {t(product.leadTime)}
                </span>
              </div>
            </div>

            {/* Right Column: Technical Specs, Variant Selector & Add-to-Order */}
            <div className="flex flex-col md:col-span-7 lg:col-span-6 md:max-h-[90vh] md:overflow-hidden">
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto modal-scroll p-5 sm:p-7 pb-4"
              >
                {categoryMeta && (
                  <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] tracking-[0.14em] uppercase text-[#F28C48]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
                    <span>
                      {categoryMeta.code} · {t(categoryMeta.label)}
                    </span>
                  </div>
                )}

                <h3
                  id="catalog-modal-title"
                  className="mt-2 pr-10 text-xl sm:text-2xl font-semibold leading-tight tracking-editorial text-white"
                >
                  {t(product.name)}
                </h3>

                {/* Price readout */}
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  {activeVariant.price !== null ? (
                    <>
                      <span className="font-mono-tabular text-2xl sm:text-[26px] font-semibold text-[#F28C48]">
                        {formatVnd(activeVariant.price)}
                      </span>
                      <span className="text-xs text-white/55">/ {t(activeVariant.unit)}</span>
                    </>
                  ) : (
                    <span className="font-mono-tabular text-lg font-semibold text-[#F28C48]">
                      {t(catalogConfig.contactForPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-3 text-[13.5px] leading-relaxed text-[#DDDCD8]/80">
                  {t(product.description)}
                </p>

                {/* Variant Selector */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <span className="mb-2.5 block font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-white/50">
                    {lang === 'vi' ? 'Chọn quy cách / Hoàn thiện' : 'Select Variant / Finish'}
                  </span>
                  <div className="space-y-2">
                    {product.variants.map((variant) => {
                      const selected = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                            selected
                              ? 'border-[#E86A28] bg-[#E86A28]/12 text-white'
                              : 'border-white/12 bg-white/[0.03] text-white/75 hover:border-white/30'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 text-xs sm:text-[13px] font-medium">
                            <span
                              className={`h-3.5 w-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                selected ? 'border-[#E86A28]' : 'border-white/35'
                              }`}
                            >
                              {selected && (
                                <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
                              )}
                            </span>
                            <span>{t(variant.label)}</span>
                          </span>
                          <span className="shrink-0 font-mono-tabular text-xs font-semibold text-[#F28C48]">
                            {variant.price !== null
                              ? `${formatVnd(variant.price)}/${t(variant.unit)}`
                              : t(catalogConfig.contactForPrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Technical Spec Points */}
                <div className="mt-5 border-t border-white/10 pt-4">
                  <div className="mb-2 flex items-center gap-2 font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-white/45">
                    <Layers className="h-3.5 w-3.5 text-[#E86A28]" />
                    <span>{lang === 'vi' ? 'Thông số & Vật tư' : 'Specifications'}</span>
                  </div>
                  <ul className="space-y-1.5">
                    {product.specs.map((spec, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-white/80"
                      >
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-[#E86A28] shrink-0" />
                        <span>{t(spec)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Pinned Action Bar */}
              <div className="shrink-0 border-t border-white/10 bg-[#0D0D10]/95 px-5 py-4 sm:px-7 sm:py-5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="inline-flex h-9 w-9 items-center justify-center text-white/80 hover:text-white"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[36px] text-center font-mono-tabular text-sm font-semibold text-white">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(999, q + 1))}
                      aria-label="Increase quantity"
                      className="inline-flex h-9 w-9 items-center justify-center text-white/80 hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {activeVariant.price !== null && (
                    <div className="text-right">
                      <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-white/45">
                        {lang === 'vi' ? 'Tạm tính' : 'Subtotal'}
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-white">
                        {formatVnd(activeVariant.price * qty)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-3 text-[13px] font-medium text-white transition-colors hover:bg-white hover:text-[#0A0A0C]"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 text-[#E86A28]" />
                        <span>{lang === 'vi' ? 'Đã thêm vào đơn!' : 'Added to order!'}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" />
                        <span>{lang === 'vi' ? 'Thêm vào đơn hàng' : 'Add to Order'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleAddAndOpenOrder}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E86A28] px-4 py-3 text-[13px] font-semibold text-white transition-colors hover:bg-[#F28C48]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{lang === 'vi' ? 'Chốt đơn gửi Zalo / Gmail' : 'Order via Zalo / Email'}</span>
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

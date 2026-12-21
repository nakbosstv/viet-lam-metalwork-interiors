import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Eye,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  catalogConfig,
  formatVnd,
  type CatalogCategoryId,
  type CatalogProduct,
} from '../data/catalogConfig';
import { siteConfig } from '../data/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useCart } from '../context/CartContext';
import { BrandMark } from './ui/BrandMark';
import { CatalogProductModal } from './CatalogProductModal';

interface CatalogViewProps {
  onBackToShowcase: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({ onBackToShowcase }) => {
  const { lang, t } = useLanguage();
  const {
    totalQuantity,
    knownSubtotal,
    hasQuoteOnlyItems,
    addItem,
    openDrawer,
    getItemQuantity,
  } = useCart();

  const [activeCategory, setActiveCategory] = useState<CatalogCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [rowQuantities, setRowQuantities] = useState<Record<string, number>>({});
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [detailProduct, setDetailProduct] = useState<{
    product: CatalogProduct;
    variantId: string;
  } | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return catalogConfig.products.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = [
        p.sku,
        p.name.vi,
        p.name.en,
        p.shortSpec.vi,
        p.shortSpec.en,
        ...p.variants.map((v) => `${v.label.vi} ${v.label.en}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta =
    catalogConfig.categories.find((c) => c.id === activeCategory) ??
    catalogConfig.categories[0];

  const getSelectedVariant = (product: CatalogProduct) => {
    const vid = selectedVariants[product.id];
    return product.variants.find((v) => v.id === vid) ?? product.variants[0];
  };

  const getRowQty = (productId: string) => rowQuantities[productId] ?? 1;

  const setRowQty = (productId: string, next: number) => {
    setRowQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, Math.min(999, next)),
    }));
  };

  const handleAddRowToCart = (product: CatalogProduct) => {
    const variant = getSelectedVariant(product);
    const qty = getRowQty(product.id);
    addItem(product.id, variant.id, qty);
    setRecentlyAddedId(`${product.id}__${variant.id}`);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) =>
        curr === `${product.id}__${variant.id}` ? null : curr
      );
    }, 1400);
  };

  return (
    <div className="min-h-screen w-full bg-[#F8F8F7] text-[#111111]">
      {/* Compact Editorial Dark Obsidian Header Band */}
      <section className="relative overflow-hidden bg-[#0A0A0C] pt-[68px] text-[#F8F8F7] border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cad-grid-dark opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-[-40px] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(232,106,40,0.22)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToShowcase}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/80 transition-colors hover:border-[#E86A28] hover:text-[#F28C48]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{lang === 'vi' ? 'Quay lại trang Công trình' : 'Back to Showcase'}</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={siteConfig.contact.hotlineHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 font-mono-tabular text-white/85 hover:border-[#E86A28] hover:text-[#F28C48] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#E86A28]" />
                <span>{siteConfig.contact.hotlineDisplay}</span>
              </a>
              <a
                href={siteConfig.contact.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E86A28] px-3.5 py-1.5 font-semibold text-white hover:bg-[#F28C48] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Zalo</span>
              </a>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#E86A28]" />
                <span className="font-mono-tabular text-[10.5px] font-medium tracking-[0.18em] uppercase text-[#DDDCD8]">
                  {t(catalogConfig.eyebrow)}
                </span>
              </div>

              <h1 className="text-[clamp(1.85rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-editorial text-white">
                {t(catalogConfig.title)}
              </h1>

              <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-white/65">
                {t(catalogConfig.subtitle)}
              </p>
            </div>

            {/* Live Search + Order Summary Trigger */}
            <div className="lg:col-span-5 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t(catalogConfig.searchPlaceholder)}
                  aria-label={t(catalogConfig.searchPlaceholder)}
                  className="w-full rounded-full border border-white/15 bg-white/[0.06] py-3 pl-10 pr-9 text-[13px] text-white placeholder:text-white/40 backdrop-blur-md focus:border-[#E86A28] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={openDrawer}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#F8F8F7] px-5 py-3 text-[13px] font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E86A28] hover:text-white"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>{t(catalogConfig.orderBtnLabel)}</span>
                <span className="inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-full bg-[#E86A28] px-1.5 font-mono-tabular text-[11px] font-bold text-white">
                  {totalQuantity}
                </span>
              </button>
            </div>
          </div>

          {/* Transparent Reference Pricing Disclaimer */}
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-white/65">
            <Info className="h-4 w-4 shrink-0 text-[#E86A28]" />
            <span>{t(catalogConfig.priceDisclaimer)}</span>
          </div>
        </div>
      </section>

      {/* Main Two-Column Catalog Workspace */}
      <section
        id="catalog-body"
        className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12 pb-28"
      >
        {/* Mobile Horizontal Category Pills (< lg) */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:hidden">
          {catalogConfig.categories.map((cat) => {
            const selected = activeCategory === cat.id;
            const count =
              cat.id === 'all'
                ? catalogConfig.products.length
                : catalogConfig.products.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white'
                    : 'border-[#E5E5E5] bg-white text-[#525252] hover:border-[#111111]/40'
                }`}
              >
                <span className="font-mono-tabular text-[10px] text-[#E86A28]">{cat.code}</span>
                <span>{t(cat.label)}</span>
                <span className="font-mono-tabular text-[10px] opacity-60">
                  {String(count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Desktop Sticky Category Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-[88px] space-y-4">
            <div className="overflow-hidden rounded-2xl border border-[#E5E5E5] bg-white">
              <div className="border-b border-[#E5E5E5] px-5 py-4">
                <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.16em] uppercase text-[#525252]">
                  {lang === 'vi' ? 'DANH MỤC XƯỞNG' : 'WORKSHOP CATALOG'}
                </span>
              </div>

              <div className="divide-y divide-[#E5E5E5]">
                {catalogConfig.categories.map((cat) => {
                  const selected = activeCategory === cat.id;
                  const count =
                    cat.id === 'all'
                      ? catalogConfig.products.length
                      : catalogConfig.products.filter((p) => p.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`group relative flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors ${
                        selected
                          ? 'bg-[#0A0A0C] text-white'
                          : 'bg-white text-[#3F3F46] hover:bg-[#F8F8F7] hover:text-[#111111]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono-tabular text-[10px] font-bold ${
                            selected
                              ? 'bg-[#E86A28] text-white'
                              : 'bg-[#F4F4F5] text-[#525252] group-hover:bg-[#E5E5E5]'
                          }`}
                        >
                          {cat.code}
                        </span>
                        <span className="text-[13px] font-medium leading-snug">{t(cat.label)}</span>
                      </span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          selected ? 'text-[#F28C48]' : 'text-[#737373]'
                        }`}
                      >
                        {String(count).padStart(2, '0')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct Workshop Consultation Helper Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-[#111114] p-5 text-white">
              <span className="font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-[#F28C48]">
                {lang === 'vi' ? 'ĐẶT GIA CÔNG RIÊNG' : 'CUSTOM FABRICATION'}
              </span>
              <h3 className="mt-2 text-base font-semibold tracking-editorial">
                {lang === 'vi'
                  ? 'Cần cắt CNC hoặc uốn sắt theo bản vẽ riêng?'
                  : 'Need custom CNC cutting or forged dimensions?'}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/60">
                {lang === 'vi'
                  ? 'Gửi kích thước hoặc ảnh mẫu qua Zalo — xưởng Viết Lâm báo giá trực tiếp không qua trung gian.'
                  : 'Send your measurements or photo via Zalo for direct workshop pricing.'}
              </p>
              <a
                href={siteConfig.contact.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E86A28] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#F28C48] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Zalo · {siteConfig.contact.hotlineDisplay}</span>
              </a>
            </div>
          </aside>

          {/* Right Main Structured Product Table / List */}
          <div className="lg:col-span-9">
            {/* Active Category Title Strip */}
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-[#E5E5E5] pb-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-editorial text-[#111111]">
                  {activeCategoryMeta.code !== 'ALL' && (
                    <span className="mr-2 font-mono-tabular text-[#E86A28]">
                      {activeCategoryMeta.code}.
                    </span>
                  )}
                  {t(activeCategoryMeta.label)}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#737373]">
                  {t(activeCategoryMeta.subtitle)}
                </p>
              </div>

              <span className="font-mono-tabular text-xs text-[#525252]">
                {filteredProducts.length} {lang === 'vi' ? 'sản phẩm' : 'items'}
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-[#E5E5E5] bg-white p-12 text-center">
                <p className="text-sm font-medium text-[#111111]">
                  {lang === 'vi'
                    ? 'Không tìm thấy phụ kiện nào khớp với từ khóa của bạn.'
                    : 'No items match your search query.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                  className="mt-4 rounded-full bg-[#0A0A0C] px-5 py-2 text-xs font-semibold text-white hover:bg-[#E86A28] transition-colors"
                >
                  {lang === 'vi' ? 'Xem tất cả sản phẩm' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => {
                  const variant = getSelectedVariant(product);
                  const qty = getRowQty(product.id);
                  const inCartQty = getItemQuantity(product.id, variant.id);
                  const isJustAdded = recentlyAddedId === `${product.id}__${variant.id}`;

                  return (
                    <motion.article
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32 }}
                      className={`group overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                        inCartQty > 0
                          ? 'border-[#E86A28]/60 shadow-[0_8px_28px_rgba(232,106,40,0.08)]'
                          : 'border-[#E5E5E5] hover:border-[#111111]/30'
                      }`}
                    >
                      <div className="grid grid-cols-1 gap-4 p-4 sm:p-5 md:grid-cols-12 md:items-center">
                        {/* Thumbnail with click-to-inspect */}
                        <div className="md:col-span-3">
                          <button
                            type="button"
                            onClick={() =>
                              setDetailProduct({ product, variantId: variant.id })
                            }
                            className="relative block aspect-[4/3] md:aspect-square w-full overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#141418] text-left group/img"
                          >
                            <img
                              src={product.image}
                              alt={t(product.name)}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover/img:scale-105"
                            />
                            <span className="absolute top-2.5 left-2.5 rounded-full bg-[#0A0A0C]/80 px-2.5 py-0.5 font-mono-tabular text-[10px] tracking-[0.14em] text-white backdrop-blur-sm">
                              {product.sku}
                            </span>
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-[#111111] shadow-sm transition-colors group-hover/img:bg-[#E86A28] group-hover/img:text-white">
                              <Eye className="h-3 w-3" />
                              <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                            </span>
                          </button>
                        </div>

                        {/* Middle Info + Inline Variant Selector */}
                        <div className="md:col-span-6 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {product.badge && (
                              <span className="rounded-full bg-[#E86A28]/12 px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold uppercase tracking-[0.08em] text-[#E86A28]">
                                {t(product.badge)}
                              </span>
                            )}
                            {inCartQty > 0 && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#0A0A0C] px-2.5 py-0.5 font-mono-tabular text-[10px] font-semibold text-[#F28C48]">
                                <Check className="h-3 w-3" />
                                {lang === 'vi'
                                  ? `Trong đơn: ${inCartQty}`
                                  : `In order: ${inCartQty}`}
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setDetailProduct({ product, variantId: variant.id })
                            }
                            className="text-left block"
                          >
                            <h3 className="text-base sm:text-[18px] font-semibold leading-snug tracking-editorial text-[#111111] group-hover:text-[#E86A28] transition-colors">
                              {t(product.name)}
                            </h3>
                          </button>

                          <p className="text-xs sm:text-[13px] leading-relaxed text-[#737373]">
                            {t(product.shortSpec)}
                          </p>

                          {/* Inline Variant Radio Pills */}
                          <div className="pt-1 flex flex-wrap gap-1.5">
                            {product.variants.map((v) => {
                              const isSel = v.id === variant.id;
                              return (
                                <button
                                  key={v.id}
                                  type="button"
                                  onClick={() =>
                                    setSelectedVariants((prev) => ({
                                      ...prev,
                                      [product.id]: v.id,
                                    }))
                                  }
                                  className={`rounded-lg border px-2.5 py-1.5 text-[11.5px] font-medium transition-all ${
                                    isSel
                                      ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white'
                                      : 'border-[#E5E5E5] bg-[#F8F8F7] text-[#525252] hover:border-[#111111]/40 hover:text-[#111111]'
                                  }`}
                                >
                                  {t(v.label)}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Right Pricing, Quantity Stepper & Add CTA */}
                        <div className="md:col-span-3 flex flex-col justify-between gap-3 border-t border-[#E5E5E5] pt-3.5 md:border-t-0 md:border-l md:pt-0 md:pl-4">
                          <div>
                            <span className="block font-mono-tabular text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                              {lang === 'vi' ? 'Đơn giá tham khảo' : 'Reference Price'}
                            </span>
                            {variant.price !== null ? (
                              <div className="mt-0.5 flex items-baseline gap-1">
                                <span className="font-mono-tabular text-lg sm:text-xl font-bold text-[#E86A28]">
                                  {formatVnd(variant.price)}
                                </span>
                                <span className="text-[11px] text-[#737373]">
                                  /{t(variant.unit)}
                                </span>
                              </div>
                            ) : (
                              <div className="mt-0.5 font-mono-tabular text-sm font-bold text-[#111111]">
                                {t(catalogConfig.contactForPrice)}
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 md:flex-col md:items-stretch">
                            {/* Stepper */}
                            <div className="inline-flex items-center justify-between rounded-full border border-[#E5E5E5] bg-[#F8F8F7] px-1">
                              <button
                                type="button"
                                onClick={() => setRowQty(product.id, qty - 1)}
                                aria-label="Decrease quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#525252] hover:text-[#111111]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-[30px] text-center font-mono-tabular text-xs font-semibold text-[#111111]">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => setRowQty(product.id, qty + 1)}
                                aria-label="Increase quantity"
                                className="inline-flex h-8 w-8 items-center justify-center text-[#525252] hover:text-[#111111]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleAddRowToCart(product)}
                              className={`flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-semibold transition-colors ${
                                isJustAdded
                                  ? 'bg-[#E86A28] text-white'
                                  : 'bg-[#0A0A0C] text-white hover:bg-[#E86A28]'
                              }`}
                            >
                              {isJustAdded ? (
                                <>
                                  <Check className="h-3.5 w-3.5 shrink-0" />
                                  <span>{lang === 'vi' ? 'Đã thêm' : 'Added'}</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5 shrink-0" />
                                  <span>{lang === 'vi' ? 'Chọn mua' : 'Add'}</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Compact Obsidian Footer for Catalog View */}
      <footer className="bg-[#0A0A0C] text-[#F8F8F7] border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 pb-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <BrandMark tone="light" compact />
              <p className="flex items-center gap-2 text-xs text-white/55">
                <MapPin className="h-3.5 w-3.5 text-[#E86A28] shrink-0" />
                <span>{t(siteConfig.contact.address)}</span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tabular">
              <a
                href={siteConfig.contact.hotlineHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-[#E86A28] hover:text-[#F28C48]"
              >
                <Phone className="h-3 w-3 text-[#E86A28]" />
                {siteConfig.contact.hotlineDisplay}
              </a>
              <a
                href={siteConfig.contact.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-[#E86A28] hover:text-[#F28C48]"
              >
                Zalo <ArrowUpRight className="h-3 w-3" />
              </a>
              <a
                href={siteConfig.contact.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-white/80 hover:border-[#E86A28] hover:text-[#F28C48]"
              >
                Facebook <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="mt-6 border-t border-white/[0.08] pt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] text-white/45">
              <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[10px] uppercase tracking-[0.14em] text-white/65">
                <Code2 className="h-3.5 w-3.5 text-[#E86A28]" />
                <span>{t(siteConfig.developerCredit.badge)}</span>
              </span>
              <span className="text-white/20">·</span>
              <span>{t(siteConfig.developerCredit.prompt)}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-[11px]">
              <a
                href={siteConfig.developerCredit.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-white/75 hover:border-[#E86A28]/60 hover:text-[#F28C48]"
              >
                <Phone className="h-3 w-3 text-[#E86A28]" />
                {siteConfig.developerCredit.phoneDisplay}
              </a>
              <a
                href={siteConfig.developerCredit.emailHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-1 text-white/75 hover:border-[#E86A28]/60 hover:text-[#F28C48]"
              >
                <Mail className="h-3 w-3 text-[#E86A28]" />
                {siteConfig.developerCredit.email}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom Quick-Order Floating Bar when Cart Has Items */}
      {totalQuantity > 0 && (
        <div className="fixed bottom-4 inset-x-3 sm:inset-x-4 z-40 mx-auto max-w-2xl">
          <div className="flex items-center justify-between gap-2.5 sm:gap-3 rounded-full border border-white/15 bg-[#0A0A0C]/95 px-3.5 py-2 sm:px-5 sm:py-3 text-white shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-[#E86A28] font-mono-tabular text-xs font-bold text-white">
                {totalQuantity}
              </span>
              <div className="min-w-0">
                <span className="block text-[10px] sm:text-[11px] text-white/55 truncate">
                  {lang === 'vi' ? 'Tạm tính' : 'Estimated'}
                </span>
                <span className="block whitespace-nowrap font-mono-tabular text-[13px] sm:text-base font-bold text-[#F28C48]">
                  {knownSubtotal > 0
                    ? `${formatVnd(knownSubtotal)}${hasQuoteOnlyItems ? '+' : ''}`
                    : t(catalogConfig.contactForPrice)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-full bg-[#F8F8F7] px-3.5 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-[13px] font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E86A28] hover:text-white"
            >
              <span className="sm:hidden">{lang === 'vi' ? 'Chốt đơn' : 'Order'}</span>
              <span className="hidden sm:inline">
                {lang === 'vi' ? 'Xem & Chốt đơn' : 'Review Order'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      <CatalogProductModal
        product={detailProduct?.product ?? null}
        initialVariantId={detailProduct?.variantId}
        onClose={() => setDetailProduct(null)}
      />
    </div>
  );
};

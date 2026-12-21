import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Package, Phone, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { catalogConfig } from '../data/catalogConfig';
import { useLanguage } from '../context/LanguageContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { useCart } from '../context/CartContext';
import { BrandMark } from './ui/BrandMark';
import { MagneticButton } from './ui/MagneticButton';

export type AppView = 'showcase' | 'catalog';

interface NavbarProps {
  activeView: AppView;
  onNavigateView: (view: AppView, sectionId?: string) => void;
}

function formatVietnamTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const vn = new Date(utc + 7 * 3600000);
    return vn.toTimeString().slice(0, 8);
  }
}

export const Navbar: React.FC<NavbarProps> = ({ activeView, onNavigateView }) => {
  const { lang, setLang, t } = useLanguage();
  const { stop, start } = useSmoothScroll();
  const { totalQuantity, openDrawer } = useCart();

  const [vnTime, setVnTime] = useState<string>(() => formatVietnamTime());
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVnTime(formatVietnamTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (activeView === 'catalog') {
      setActiveSection('catalog');
      const evaluateCatalogTone = () => {
        const y = window.scrollY || 0;
        setIsScrolled(y > 24);
        const catalogBody = document.getElementById('catalog-body');
        if (catalogBody) {
          setIsOverLight(catalogBody.getBoundingClientRect().top <= 34);
        } else {
          setIsOverLight(false);
        }
      };
      evaluateCatalogTone();
      window.addEventListener('scroll', evaluateCatalogTone, { passive: true });
      window.addEventListener('resize', evaluateCatalogTone);
      return () => {
        window.removeEventListener('scroll', evaluateCatalogTone);
        window.removeEventListener('resize', evaluateCatalogTone);
      };
    }

    const sections = ['hero', 'workshop', 'craft', 'works', 'process', 'contact'];
    const lightSections = new Set(['workshop', 'craft', 'works']);

    const evaluateNavbarTone = () => {
      const y = window.scrollY || 0;
      setIsScrolled(y > 28);

      const probeY = 34;
      let current = 'hero';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }

      setActiveSection(current === 'process' ? 'works' : current);
      setIsOverLight(lightSections.has(current));
    };

    evaluateNavbarTone();
    window.addEventListener('scroll', evaluateNavbarTone, { passive: true });
    window.addEventListener('resize', evaluateNavbarTone);
    return () => {
      window.removeEventListener('scroll', evaluateNavbarTone);
      window.removeEventListener('resize', evaluateNavbarTone);
    };
  }, [activeView]);

  useEffect(() => {
    if (mobileOpen) {
      stop();
    } else {
      start();
    }
    return () => start();
  }, [mobileOpen, start, stop]);

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateView('showcase', sectionId);
  };

  const handleOpenCatalog = () => {
    setMobileOpen(false);
    onNavigateView('catalog');
  };

  const navBg = isOverLight
    ? 'bg-white/92 border-[#E5E5E5] text-[#111111]'
    : isScrolled
      ? 'bg-[#0A0A0C]/90 border-white/10 text-[#F8F8F7]'
      : 'bg-[#0A0A0C]/50 border-white/10 text-[#F8F8F7]';

  const showCartPill = activeView === 'catalog' || totalQuantity > 0;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 border-b backdrop-blur-md transition-colors duration-200 ${navBg}`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Left: Wordmark + Steel-joint Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleSectionClick('hero');
            }}
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#E86A28] rounded-sm"
            aria-label={t(siteConfig.brand.fullName)}
          >
            <BrandMark tone={isOverLight ? 'dark' : 'light'} />
          </a>

          {/* Center: Minimal Editorial Links + Dedicated "Phụ kiện & Cửa" Tab */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
            {siteConfig.nav.map((item) => {
              const isActive = activeView === 'showcase' && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSectionClick(item.id)}
                  className={`relative py-1 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300 ${
                    isOverLight
                      ? isActive
                        ? 'text-[#111111]'
                        : 'text-[#666666] hover:text-[#111111]'
                      : isActive
                        ? 'text-white'
                        : 'text-white/60 hover:text-white'
                  }`}
                >
                  {t(item.label)}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-0.5 inset-x-0 h-[1.5px] bg-[#E86A28]"
                    />
                  )}
                </button>
              );
            })}

            {/* Catalog / Storefront Switch Tab */}
            <button
              type="button"
              onClick={handleOpenCatalog}
              className={`relative inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-semibold tracking-[-0.01em] transition-all duration-300 ${
                activeView === 'catalog'
                  ? 'border-[#E86A28] bg-[#E86A28] text-white'
                  : isOverLight
                    ? 'border-[#E86A28]/40 bg-[#E86A28]/[0.07] text-[#111111] hover:bg-[#E86A28] hover:text-white'
                    : 'border-[#E86A28]/50 bg-[#E86A28]/15 text-[#F8F8F7] hover:bg-[#E86A28] hover:text-white'
              }`}
            >
              <Package className="h-3.5 w-3.5" />
              <span>{t(catalogConfig.navLabel)}</span>
            </button>
          </nav>

          {/* Right: Live VN Clock + VI/EN Toggle + Cart Pill / Magnetic CTA */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <div
              className={`hidden 2xl:flex items-center gap-2 font-mono-tabular text-[11px] tracking-[0.1em] uppercase pr-2 border-r ${
                isOverLight
                  ? 'border-[#E5E5E5] text-[#525252]'
                  : 'border-white/15 text-white/65'
              }`}
              aria-label="Vietnam local time"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28] animate-pulse" />
              <span>VN · {vnTime}</span>
            </div>

            {/* Order / Quote Cart Button */}
            {showCartPill && (
              <button
                type="button"
                onClick={openDrawer}
                aria-label={t(catalogConfig.orderBtnLabel)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                  isOverLight
                    ? 'border-[#0A0A0C] bg-[#0A0A0C] text-white hover:bg-[#E86A28] hover:border-[#E86A28]'
                    : 'border-white/20 bg-white/[0.08] text-white hover:border-[#E86A28] hover:bg-[#E86A28]'
                }`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t(catalogConfig.orderBtnLabel)}</span>
                <span className="inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#E86A28] px-1 font-mono-tabular text-[10px] font-bold text-white">
                  {totalQuantity}
                </span>
              </button>
            )}

            {/* VI / EN Segmented Pill Toggle */}
            <div
              role="group"
              aria-label="Language switcher"
              className={`relative inline-flex items-center rounded-full p-0.5 border text-[11px] font-mono-tabular font-medium ${
                isOverLight
                  ? 'border-[#E5E5E5] bg-[#F5F5F4]'
                  : 'border-white/15 bg-white/[0.06]'
              }`}
            >
              {(['vi', 'en'] as const).map((code) => {
                const selected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={selected}
                    className={`relative isolate px-2.5 py-1 rounded-full uppercase transition-colors duration-200 ${
                      selected
                        ? isOverLight
                          ? 'text-white'
                          : 'text-[#0A0A0C]'
                        : isOverLight
                          ? 'text-[#737373] hover:text-[#111111]'
                          : 'text-white/60 hover:text-white'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lang-pill-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className={`absolute inset-0 z-0 rounded-full ${
                          isOverLight ? 'bg-[#111111]' : 'bg-[#F8F8F7]'
                        }`}
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </div>

            {/* Magnetic Contact CTA (shown when in Showcase view) */}
            {activeView === 'showcase' && (
              <div className="hidden sm:inline-flex">
                <MagneticButton
                  onClick={() => handleSectionClick('contact')}
                  className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-semibold tracking-[-0.01em] transition-all duration-300 ${
                    isOverLight
                      ? 'bg-[#0A0A0C] text-white hover:bg-[#E86A28]'
                      : 'bg-[#F8F8F7] text-[#0A0A0C] hover:bg-[#E86A28] hover:text-white'
                  }`}
                >
                  <span>{t(siteConfig.ui.navCta)}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticButton>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t(siteConfig.ui.menuClose) : t(siteConfig.ui.menuOpen)}
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isOverLight
                  ? 'border-[#E5E5E5] text-[#111111] hover:bg-[#F5F5F4]'
                  : 'border-white/15 text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0C] pt-[84px] pb-8 px-6 text-white lg:hidden overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-white/50">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E86A28]" />
                  VN · {vnTime}
                </span>
                <span>{siteConfig.brand.established}</span>
              </div>

              {/* Highlighted Mobile Catalog Entry */}
              <button
                type="button"
                onClick={handleOpenCatalog}
                className="mt-5 flex w-full items-center justify-between rounded-2xl border border-[#E86A28]/55 bg-[#E86A28]/15 px-5 py-4 text-left"
              >
                <div>
                  <span className="block font-mono-tabular text-[10px] tracking-[0.16em] uppercase text-[#F28C48]">
                    {lang === 'vi' ? 'BẢNG GIÁ & ĐẶT PHỤ KIỆN' : 'PARTS & PREFAB CATALOG'}
                  </span>
                  <span className="mt-1 flex items-center gap-2 text-lg font-semibold text-white">
                    <Package className="h-4 w-4 text-[#E86A28]" />
                    {t(catalogConfig.navLabel)}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#F28C48]" />
              </button>

              <nav aria-label="Mobile navigation" className="mt-3 flex flex-col">
                {siteConfig.nav.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSectionClick(item.id)}
                    className="group flex items-center justify-between border-b border-white/10 py-4 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono-tabular text-xs text-[#E86A28]">
                        0{idx + 1}
                      </span>
                      <span className="text-xl font-semibold tracking-editorial text-white group-hover:text-[#F28C48] transition-colors">
                        {t(item.label)}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-white/40 group-hover:text-[#E86A28] transition-colors" />
                  </button>
                ))}
              </nav>
            </div>

            <div className="mt-8 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={siteConfig.contact.hotlineHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-medium text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E86A28]" />
                  <span>{siteConfig.contact.hotlineDisplay}</span>
                </a>
                <a
                  href={siteConfig.contact.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#E86A28] px-4 py-3 text-xs font-semibold text-white"
                >
                  <span>Zalo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="font-mono-tabular text-[10px] tracking-[0.12em] uppercase text-white/40 text-center">
                {t(siteConfig.contact.address)}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

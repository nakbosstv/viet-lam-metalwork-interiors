import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CategoryId, ShowcaseItem } from './data/siteConfig';
import { LanguageProvider } from './context/LanguageContext';
import { SmoothScrollProvider, useSmoothScroll } from './context/SmoothScrollContext';
import { CartProvider } from './context/CartContext';
import { Preloader } from './components/Preloader';
import { Navbar, type AppView } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkshopSection } from './components/WorkshopSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ShowcaseModal } from './components/ShowcaseModal';
import { ProcessSection } from './components/ProcessSection';
import { ContactFooter } from './components/ContactFooter';
import { CatalogView } from './components/CatalogView';
import { CartDrawer } from './components/CartDrawer';
import { CustomCursor } from './components/ui/CustomCursor';

function detectInitialView(): AppView {
  if (typeof window === 'undefined') return 'showcase';
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  if (hash === '#catalog' || params.get('view') === 'catalog') {
    return 'catalog';
  }
  return 'showcase';
}

const ShowcaseAppContent: React.FC = () => {
  const { scrollTo } = useSmoothScroll();
  const [activeView, setActiveView] = useState<AppView>(() => detectInitialView());
  const [heroReady, setHeroReady] = useState(false);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [modalPiece, setModalPiece] = useState<ShowcaseItem | null>(null);
  const [inquiryPiece, setInquiryPiece] = useState<ShowcaseItem | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash.toLowerCase() === '#catalog') {
        setActiveView('catalog');
      } else if (activeView === 'catalog' && window.location.hash === '') {
        setActiveView('showcase');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeView]);

  const handlePreloaderDone = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleNavigateView = useCallback(
    (nextView: AppView, sectionId?: string) => {
      if (nextView === 'catalog') {
        setActiveView('catalog');
        if (window.location.hash !== '#catalog') {
          window.history.replaceState(null, '', '#catalog');
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
        window.setTimeout(() => ScrollTrigger.refresh(), 120);
        return;
      }

      const wasCatalog = activeView === 'catalog';
      setActiveView('showcase');
      if (window.location.hash === '#catalog') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }

      const targetSection = sectionId && sectionId !== 'hero' ? `#${sectionId}` : null;
      if (wasCatalog) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        window.setTimeout(() => {
          ScrollTrigger.refresh();
          if (targetSection) {
            scrollTo(targetSection, -64);
          }
        }, 120);
      } else if (targetSection) {
        scrollTo(targetSection, -64);
      } else {
        scrollTo(0, 0);
      }
    },
    [activeView, scrollTo]
  );

  const handleInquireFromModal = useCallback(
    (piece: ShowcaseItem) => {
      setInquiryPiece(piece);
      setModalPiece(null);
      window.setTimeout(() => {
        scrollTo('#contact', -64);
      }, 180);
    },
    [scrollTo]
  );

  return (
    <div className="relative min-h-screen w-full bg-[#0A0A0C]">
      <Preloader onComplete={handlePreloaderDone} />
      <CustomCursor />
      <Navbar activeView={activeView} onNavigateView={handleNavigateView} />

      {activeView === 'catalog' ? (
        <main>
          <CatalogView onBackToShowcase={() => handleNavigateView('showcase', 'hero')} />
        </main>
      ) : (
        <>
          <main>
            <HeroSection ready={heroReady} />
            <WorkshopSection />
            <CapabilitiesSection onSelectCategoryForLookbook={setActiveCategory} />
            <ShowcaseSection
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onSelectPiece={setModalPiece}
              onOpenCatalog={() => handleNavigateView('catalog')}
            />
            <ProcessSection />
          </main>

          <ContactFooter
            selectedPiece={inquiryPiece}
            onClearSelectedPiece={() => setInquiryPiece(null)}
          />

          <ShowcaseModal
            piece={modalPiece}
            onClose={() => setModalPiece(null)}
            onInquirePiece={handleInquireFromModal}
          />
        </>
      )}

      <CartDrawer />
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <SmoothScrollProvider>
        <CartProvider>
          <ShowcaseAppContent />
        </CartProvider>
      </SmoothScrollProvider>
    </LanguageProvider>
  );
}

export default App;

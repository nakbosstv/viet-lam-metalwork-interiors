# Viet Lam — Metalwork & Architectural Interiors (Bilingual 3D Showcase)

A modern, bilingual (**Vietnamese / English**) architectural metalwork & interior showcase web application built with **React 19, TypeScript, Vite, Tailwind CSS, Three.js, GSAP, Framer Motion, and Lenis**.

## Key Features
- **Interactive 3D WebGL Scenes (`Three.js`):** Procedural hero canvas (`HeroCanvas`), ambient ember particle system (`EmberCanvas`), and interactive workshop wireframe visualization (`WorkshopWireframeCanvas`) with `prefers-reduced-motion` accessibility support.
- **Full Bilingual Support (`LanguageContext`):** Instant live switching between Vietnamese and English across navigation, capabilities, process timeline, catalog, and contact sections.
- **Product Catalog & Inquiry Cart (`CatalogView` & `CartDrawer`):** Filterable metalwork/interior catalog with detail modals (`CatalogProductModal`, `ShowcaseModal`) and persistent quote/cart drawer (`CartContext`).
- **Cinematic Smooth UI:** Smooth scrolling (`Lenis`), scroll-choreographed transitions (`GSAP` + `Framer Motion`), magnetic buttons, and responsive mobile/desktop layouts.

## Tech Stack
- **Core:** React 19 · TypeScript 5.8 · Vite 6 · Tailwind CSS 3
- **3D & Motion:** Three.js · Framer Motion · GSAP · Lenis · Lucide Icons
- **Deployment:** Static build optimized for Cloudflare Workers / Pages

## Run Locally
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

# DNA Originals — Implementation Plan

This document defines the architecture, component boundaries, responsive plan, and animation plan for the client-review site in `E:\Moiz\DNA`. **High-fidelity pages will not be built until this plan and `docs/figma-audit.md` are approved.**

---

## 1. Current Project Structure (Completed in Setup)

- `/` (`app/page.tsx`) — Dark client-presentation & design-direction selection screen using verified hero photography from each Figma design.
- `/design-01` (`app/(review)/design-01/page.tsx`) — Temporary holding screen (`PendingDesign`) wired to the shared review layout.
- `/design-02` (`app/(review)/design-02/page.tsx`) — Temporary holding screen (`PendingDesign`) wired to the shared review layout.
- `/components/review/` — Client-review switcher architecture (`ReviewProvider`, `DesignStage`, `ComparisonControl`).
- `/components/design-01/` — Reserved exclusively for Design 01 UI components.
- `/components/design-02/` — Reserved exclusively for Design 02 UI components.
- `/public/assets/design-01/` & `/public/assets/design-02/` — All 28 and 40 static assets downloaded locally with `manifest.json` mappings.
- `/docs/figma-audit.md` & `/docs/implementation-plan.md`.

---

## 2. Design Switcher Architecture (Implemented & Verified)

- **No-reload switching:** Both `/design-01` and `/design-02` sit inside the Next.js route group `app/(review)/layout.tsx`. `ReviewProvider`, `DesignStage`, and `ComparisonControl` remain mounted across switches; `router.push()` swaps only the page segment.
- **Scroll preservation:** Before switching designs (or toggling desktop/mobile preview), `readScrollRatio()` captures `scrollY / (scrollHeight - innerHeight)` from the active scroll container (`window` on desktop, iframe `contentWindow` on mobile) and restores the equivalent ratio on the destination view over two animation frames.
- **Crossfade transition:** A lightweight `#EDE7D4` veil (`180ms` fade in/out via Framer Motion `AnimatePresence`) masks the route swap and scroll jump cleanly.
- **Comparison control:** Fixed bottom-center pill (`z-index: 9500`, clear of top navbars in both designs) with active `layoutId` pill indicator (`Design 01` / `Design 02`), `Desktop` / `Mobile (390px)` toggle, `Fullscreen` toggle, `Minimize` toggle (collapses to bottom-left status pill), and keyboard shortcuts (`1`, `2`, `D`, `M`, `F`, `H`).
- **True 390px mobile preview:** Switching to Mobile preview renders `/{design}?embed=1` inside a `390 × 844px` iframe so CSS `@media` breakpoints respond to a genuine `390px` viewport, while hiding the inner iframe's comparison bar (`isEmbedded`).

---

## 3. Component Mapping (Shared vs. Exclusive)

> **Rule:** Never share visual styling or CSS between Design 01 and Design 02. Only headless behavior/logic lives in `components/shared/`.

### 3.1 Safely Shareable (Headless / Functional Only — `components/shared/`)

| Module | Shared Responsibility | Why Safe to Share |
| --- | --- | --- |
| `ReviewProvider` / `DesignStage` / `ComparisonControl` | Route switching, scroll sync, 390px preview, fullscreen | Neutral review chrome outside both designs |
| `Carousel.tsx` | Horizontal scroll-snap track, drag/wheel/keyboard arrows, normalized `0..1` scroll progress callback | Pure DOM scroll logic; Design 02 binds its `1046/1920` red progress indicator to it |
| `useCart.ts` | Client-side bag items, quantities, subtotal, toast state | Allows `Quick add · M` (Design 01) and `+` button (Design 02) to update the header bag count |
| `useWishlist.ts` | Saved item IDs persisted in `sessionStorage` | Powers Design 02 heart toggles without visual assumptions |
| `NewsletterForm.tsx` | Email validation, submit state, inline confirmation message | Both designs share the same newsletter copy and submission behavior |
| `Reveal.tsx` | Framer Motion `whileInView` wrapper respecting `prefers-reduced-motion` | Shared motion timing primitives; no styling |

### 3.2 Exclusive to Design 01 (`components/design-01/`)

- `AnnouncementBar` (`#CD3035` top bar)
- `Header` (transparent bar, `Arial Bold` links, Search/Account/Bag SVG icons + red count badge)
- `Hero` (`_DSC4644` + dark gradient + bottom-left `ORIGINAL BY NATURE` + bottom-right paragraph)
- `ProductCard` & `ProductGrid` (`3:4` sharp-corner cards, `NEW` / `1` / `2` / `3` corner badges, bottom `QUICK ADD · M` bar, 4-column desktop grid)
- `CampaignBanner` (*Not Your Average* & *Originals in Motion* full-bleed dark-scrimmed stories)
- `ShopTheLook` (56/44 editorial split + 2 mini look cards)
- `CategoryTriptych` (3× `640 × 625` tiles with `"SHOP CATEGORY"` + red `"SHOP NOW"`)
- `VisualJournal`, `Newsletter`, `Footer` (can be isolated inside `design-01/` with exact Design 01 CSS tokens)

### 3.3 Exclusive to Design 02 (`components/design-02/`)

- `Header` (`Nomina Trial` nav with `shop ⌄` / `collections ⌄` dropdown triggers, text `SEARCH` / `CART` controls, no announcement bar)
- `Hero` (`_DSC4394` + 60% black overlay + centered `ORIGINAL BY NATURE` + centered rounded `4px` `"SHOP COLLECTION"` CTA)
- `ProductCard` (`#FFF8E3` `9px`-radius framed tile, `#E8E8E8` `0.7px` border, heart toggle top-right, red circular `+` quick-add bottom-right, `B612` title, `Avenir` price)
- `ProductCarousel` (200px left inset, right-edge bleed overflow, interactive red progress bar)
- `CategoryTriptych` (tall `951px` full-bleed portraits with bottom `60.74px` labels and no buttons)
- `CollectionBanner` (*The Original Tees*, *The Original Hoodies*, *Graphic Essentials* `900px` full-bleed sections)
- `VisualJournal`, `Newsletter`, `Footer` (isolated inside `design-02/` with exact Design 02 CSS tokens)

---

## 4. Responsive Implementation Plan (`1920px` → `1440px` → `1024px` → `390px`)

Because Figma provides `1920px` desktop artboards and zero mobile frames, responsive behavior uses fluid CSS scaling (`clamp()`, percentage/grid tracks, and `max-width` breakpoints) so `1920px` matches Figma 1:1 while `1280–1440px` laptops, `768–1024px` tablets, and `390px` phones stay balanced without horizontal overflow:

| Element | Desktop (`1440–1920px`) | Tablet (`768–1023px`) | Mobile (`390px`) |
| --- | --- | --- | --- |
| **Header** | Full inline nav + centered `240×66` logo + right utilities | Compact spacing, `160px` logo | Hamburger drawer trigger left, centered `140px` logo, Search + Bag icons right |
| **Hero** | `min-height: 100svh` (capped `~1011px`) | `90svh` | `85svh`, centered/stacked copy (`clamp(36px, 10vw, 70px)`), full-width/compact CTA |
| **Design 01 Product Grids** | 4 columns (`repeat(4, 1fr)`) | 2 columns | 2 columns (or `1.25`-card horizontal scroll-snap — *awaiting client confirmation*) |
| **Design 02 Carousels** | 4.3 visible cards with right bleed + red progress track | 2.5 visible cards | `1.35` visible cards (`~280px` width) with touch scroll-snap + dynamic red progress track |
| **Category Triptychs** | 3 equal columns | 3 columns (`min-height: 480px`) | 1 column stacked (`aspect-ratio: 4/5`) |
| **Design 01 Shop the Look** | 2-column split (`1.5fr 1fr`) + 2 mini cards | 1-column stack | 1-column stack, 2-column mini cards |
| **Visual Journal** | 3-column staggered (`0px`, `+48px` offset on center) | 3 columns | 1-column stack (or 2-column + full-width 3rd) |
| **Newsletter** | 2-column split (`50/50`) | 2 columns | 1-column stack (`email` + full-width CTA) |
| **Footer** | Brand col + 3 link cols + `170px` full-width wordmark | 2×2 grid + fluid wordmark | 1 col brand + 2-col links + `clamp(42px, 13vw, 170px)` wordmark |

---

## 5. Animation & Interaction Plan (Framer Motion)

All motion must be restrained, editorial, and disabled automatically under `prefers-reduced-motion: reduce`:

1. **Above-the-fold Hero Entrance:** Gentle `opacity` + `scale(1.03 → 1)` on hero photography (`0.9s`, `cubic-bezier(0.22, 1, 0.36, 1)`) paired with staggered headline + CTA fade-up (`y: 18 → 0`).
2. **Scroll-Triggered Section Reveals:** Subtle `opacity: 0 → 1` and `y: 24 → 0` (`viewport={{ once: true, amount: 0.18 }}`) on section headers, editorial blocks, and staggered Visual Journal columns (`0ms`, `90ms`, `180ms` delay).
3. **Design 01 Card Micro-Interactions:** Smooth image zoom (`scale(1.03)` on `0.6s` ease), subtle lift/reveal on `QUICK ADD · M` bar, and instant bag-count spring pulse + toast feedback.
4. **Design 02 Carousel & Card Micro-Interactions:** Drag/scroll-snap rails synced with smooth red progress bar (`scaleX` / `width` driven by scroll progress), heart icon scale pop (`scale(1.18 → 1)`), red `+` quick-add hover fill, and dropdown chevrons for `shop` / `collections`.
5. **Interactive Overlays (pending confirmation in audit):** Lightweight slide-over mobile navigation drawer, clean cart/bag feedback drawer, and newsletter confirmation state without altering the static resting layout of either Figma frame.

---

## 6. Recommended Implementation Order

1. **Confirm Audit Questions (§5 of `docs/figma-audit.md`)** — Resolve font files (`Nomina Trial`, `Avenir LT Pro`), Figma copy/card anomalies, mobile grid layout preference, and interactive modal/drawer scope.
2. **Configure Typography & Tokens** — Load `Archivo Black`, `Archivo`, `B612` via `next/font/google`, plus local `@font-face` for any supplied `.woff2` files; create isolated CSS variable modules for `design-01` and `design-02`.
3. **Build Shared Headless Primitives (`components/shared/`)** — `Carousel`, `useCart`, `useWishlist`, `NewsletterForm`, `Reveal`.
4. **Build Design 01 (`/design-01`)** — Section by section from Hero to Footer, comparing rendered `1920px` output against Figma screenshot (`steps/45/media_0.png`), then refine `1440px` / `1024px` / `390px` breakpoints.
5. **Build Design 02 (`/design-02`)** — Section by section from Hero to Footer, syncing all 4 product carousels with the red progress track, comparing against `steps/46/media_0.png`, then refine responsive breakpoints.
6. **End-to-End Verification** — Verify zero-reload switching, scroll-ratio preservation across desktop & 390px mobile iframe, keyboard shortcuts, accessibility, image aspect ratios, and `next build` cleanly passing.

# components/ — shared functional components

Only **behaviour** is shared between the two directions — never visual styling.
Each shared component is unstyled/headless (or accepts a `className`/render prop) so Design 01 and
Design 02 can skin it independently without mixing styles.

| Folder / file | Purpose | Status |
| --- | --- | --- |
| `review/ReviewProvider.tsx` | Review state: active design, device, fullscreen, minimised, scroll-ratio handoff | ✅ built |
| `review/DesignStage.tsx` | Crossfade veil, scroll restoration, 390px mobile-preview iframe | ✅ built |
| `review/ComparisonControl.tsx` | Fixed switcher (Design 01/02, desktop/mobile, fullscreen, minimise) | ✅ built |
| `review/PendingDesign.tsx` | Temporary holding screen until approval (not a design approximation) | ✅ temporary |
| `shared/ResponsiveImage.tsx` | `next/image` wrapper with Figma crop (object-position) support | planned |
| `shared/Carousel.tsx` | Headless scroll-snap rail: drag/swipe, arrow keys, progress value | planned |
| `shared/useCart.ts` | Cart state (Quick add / + button), bag count | planned |
| `shared/useWishlist.ts` | Heart toggle state (Design 02) | planned |
| `shared/NewsletterForm.tsx` | Headless email form + validation states | planned |
| `shared/Reveal.tsx` | Framer Motion in-view reveal with reduced-motion fallback | planned |

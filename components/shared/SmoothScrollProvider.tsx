"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { useReview } from "@/components/review/ReviewProvider";

export interface DnaLenisHandle {
  stop: () => void;
  start: () => void;
  resize: () => void;
  scrollTo: (target: number | string | HTMLElement, options?: { immediate?: boolean; offset?: number }) => void;
}

declare global {
  interface Window {
    __dnaLenis?: DnaLenisHandle;
  }
}

/**
 * Luxury inertia smooth scrolling powered by Lenis.
 * Disabled automatically when `prefers-reduced-motion: reduce` is enabled.
 * Keeps touch scrolling native on mobile and pauses cleanly while modal drawers are open.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { device, isEmbedded } = useReview();
  const prefersReduced = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReduced || (device === "mobile" && !isEmbedded)) {
      window.__dnaLenis = undefined;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.94,
      touchMultiplier: 1.1,
      anchors: { offset: -96 },
      autoRaf: true,
      prevent: (node) =>
        Boolean(
          node instanceof Element &&
            node.closest("[data-lenis-prevent], [role='dialog']"),
        ),
    });

    lenisRef.current = lenis;
    window.__dnaLenis = {
      stop: () => lenis.stop(),
      start: () => lenis.start(),
      resize: () => lenis.resize(),
      scrollTo: (target, options) => lenis.scrollTo(target, options),
    };

    return () => {
      window.__dnaLenis = undefined;
      lenisRef.current = null;
      lenis.destroy();
    };
  }, [prefersReduced, device, isEmbedded]);

  // Recalculate page bounds smoothly whenever route or content dimensions change.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      lenisRef.current?.resize();
    });
    return () => window.cancelAnimationFrame(id);
  }, [pathname, device]);

  return <>{children}</>;
}

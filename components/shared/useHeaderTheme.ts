"use client";

import { useEffect, useState } from "react";

export type HeaderTheme = "transparent" | "light" | "dark";

/**
 * Observes sections annotated with `data-header-theme` at `probeY` px from viewport top
 * so the fixed header switches cleanly between transparent (hero/video), light cream
 * (product/journal sections), and dark (campaign banners/footer) without jumps.
 */
export function useHeaderTheme(probeY = 76): HeaderTheme {
  const [theme, setTheme] = useState<HeaderTheme>("transparent");

  useEffect(() => {
    let raf = 0;

    const evaluate = () => {
      raf = 0;
      const nodes = document.querySelectorAll<HTMLElement>("[data-header-theme]");
      const firstHero = nodes[0];
      // Default to "transparent" only while the top hero still covers probeY;
      // inter-section margins below the hero expose the cream page canvas ("light").
      let active: HeaderTheme =
        !firstHero || firstHero.getBoundingClientRect().bottom > probeY
          ? "transparent"
          : "light";
      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          const val = el.dataset.headerTheme;
          if (val === "transparent" || val === "light" || val === "dark") {
            active = val;
          }
          break;
        }
      }
      setTheme((prev) => (prev === active ? prev : active));
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [probeY]);

  return theme;
}

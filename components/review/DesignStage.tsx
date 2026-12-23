"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { DESIGNS } from "@/lib/designs";
import { useReview } from "./ReviewProvider";
import styles from "./DesignStage.module.css";

/**
 * Hosts the active design.
 * - Desktop preview: renders the route content directly in the page.
 * - Mobile preview: renders the same route inside a 390px iframe so the design's
 *   real media queries apply (CSS cannot fake viewport width).
 * Handles scroll-ratio restoration and the crossfade veil.
 */
export function DesignStage({ children }: { children: React.ReactNode }) {
  const {
    activeDesign,
    device,
    isEmbedded,
    isTransitioning,
    registerPreviewFrame,
    consumePendingScrollRatio,
  } = useReview();
  const pathname = usePathname();
  const frameRef = useRef<HTMLIFrameElement | null>(null);

  // Restore scroll ratio in the top-level document after a design/device switch.
  useEffect(() => {
    if (isEmbedded || device !== "desktop") return;
    const ratio = consumePendingScrollRatio();
    if (ratio === null) return;
    // Two frames: wait for new route layout + images with intrinsic sizes.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const targetY = Math.round(max * ratio);
        if (window.__dnaLenis) {
          window.__dnaLenis.resize();
          window.__dnaLenis.scrollTo(targetY, { immediate: true });
        } else {
          window.scrollTo({ top: targetY, behavior: "instant" as ScrollBehavior });
        }
      }),
    );
  }, [pathname, device, isEmbedded, consumePendingScrollRatio]);

  useEffect(() => {
    registerPreviewFrame(device === "mobile" ? frameRef.current : null);
    return () => registerPreviewFrame(null);
  }, [device, registerPreviewFrame]);

  const onFrameLoad = () => {
    const win = frameRef.current?.contentWindow;
    const ratio = consumePendingScrollRatio();
    if (!win || ratio === null) return;
    requestAnimationFrame(() => {
      const max = win.document.documentElement.scrollHeight - win.innerHeight;
      win.scrollTo({ top: Math.round(max * ratio) });
    });
  };

  const showMobileFrame = device === "mobile" && !isEmbedded && activeDesign;

  return (
    <div className={styles.stage} data-device={device}>
      {showMobileFrame ? (
        <div className={styles.mobileBackdrop}>
          <div className={styles.mobileDevice}>
            <iframe
              key={activeDesign}
              ref={frameRef}
              className={styles.mobileFrame}
              src={`${DESIGNS[activeDesign].route}?embed=1`}
              title={`${DESIGNS[activeDesign].label} — mobile preview (390px)`}
              onLoad={onFrameLoad}
            />
          </div>
        </div>
      ) : (
        children
      )}

      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            className={styles.veil}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

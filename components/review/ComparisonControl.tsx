"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DESIGNS, DESIGN_ORDER } from "@/lib/designs";
import { useReview } from "./ReviewProvider";
import styles from "./ComparisonControl.module.css";

/**
 * Fixed client-review control. Sits bottom-centre so it never overlaps either
 * design's top navigation. Keyboard: 1 / 2 switch design, D / M device,
 * F fullscreen, H hide/show control.
 */
export function ComparisonControl() {
  const {
    activeDesign,
    device,
    isFullscreen,
    isMinimized,
    isEmbedded,
    switchDesign,
    setDevice,
    toggleFullscreen,
    setMinimized,
  } = useReview();

  useEffect(() => {
    if (isEmbedded) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      switch (e.key.toLowerCase()) {
        case "1": switchDesign("design-01"); break;
        case "2": switchDesign("design-02"); break;
        case "d": setDevice("desktop"); break;
        case "m": setDevice("mobile"); break;
        case "f": toggleFullscreen(); break;
        case "h": setMinimized(!isMinimized); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isEmbedded, isMinimized, switchDesign, setDevice, toggleFullscreen, setMinimized]);

  if (isEmbedded) return null;

  return (
    <AnimatePresence mode="wait" initial={false}>
      {isMinimized ? (
        <motion.button
          key="pill"
          type="button"
          className={styles.pill}
          onClick={() => setMinimized(false)}
          aria-label="Show design comparison controls"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
        >
          <span className={styles.pillDot} aria-hidden="true" />
          {activeDesign ? DESIGNS[activeDesign].shortLabel : "Review"}
        </motion.button>
      ) : (
        <motion.div
          key="panel"
          role="toolbar"
          aria-label="Design comparison controls"
          className={styles.panel}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className={styles.group} role="radiogroup" aria-label="Design direction">
            {DESIGN_ORDER.map((id) => {
              const active = id === activeDesign;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  className={styles.segment}
                  data-active={active}
                  onClick={() => switchDesign(id)}
                >
                  {active && (
                    <motion.span
                      layoutId="active-design"
                      className={styles.segmentHighlight}
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                  <span className={styles.segmentLabel}>{DESIGNS[id].shortLabel}</span>
                </button>
              );
            })}
          </div>

          <span className={styles.divider} aria-hidden="true" />

          <div className={styles.group} role="radiogroup" aria-label="Preview device">
            {(["desktop", "mobile"] as const).map((d) => (
              <button
                key={d}
                type="button"
                role="radio"
                aria-checked={device === d}
                className={styles.iconButton}
                data-active={device === d}
                onClick={() => setDevice(d)}
                title={d === "desktop" ? "Desktop preview (D)" : "Mobile preview (M)"}
              >
                {d === "desktop" ? <DesktopIcon /> : <MobileIcon />}
                <span className="sr-only">{d === "desktop" ? "Desktop preview" : "Mobile preview"}</span>
              </button>
            ))}
          </div>

          <span className={styles.divider} aria-hidden="true" />

          <button
            type="button"
            className={styles.iconButton}
            aria-pressed={isFullscreen}
            onClick={toggleFullscreen}
            title="Full-screen mode (F)"
          >
            <FullscreenIcon exit={isFullscreen} />
            <span className="sr-only">{isFullscreen ? "Exit full screen" : "Enter full screen"}</span>
          </button>
          <button
            type="button"
            className={styles.iconButton}
            onClick={() => setMinimized(true)}
            title="Minimise controls (H)"
          >
            <MinimizeIcon />
            <span className="sr-only">Minimise comparison controls</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DesktopIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="1" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}
function MobileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11 18.5h2" />
    </svg>
  );
}
function FullscreenIcon({ exit }: { exit: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {exit ? (
        <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
      ) : (
        <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
      )}
    </svg>
  );
}
function MinimizeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M6 12h12" />
    </svg>
  );
}

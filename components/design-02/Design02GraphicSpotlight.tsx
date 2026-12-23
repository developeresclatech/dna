"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EditorialClip, Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/components/shared/StoreProvider";
import { MOTION_EASE } from "@/lib/motion";
import { D2_GRAPHIC_SLIDES } from "./data";
import styles from "./Design02GraphicSpotlight.module.css";

const AUTO_INTERVAL_MS = 4600;

export function Design02GraphicSpotlight() {
  const { openQuickView } = useStore();
  const prefersReduced = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);

  const currentSlide = D2_GRAPHIC_SLIDES[slideIdx] ?? D2_GRAPHIC_SLIDES[0];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReduced || isPaused || !inView) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % D2_GRAPHIC_SLIDES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [prefersReduced, isPaused, inView, slideIdx]);

  return (
    <section
      ref={sectionRef}
      id="graphic-spotlight"
      className={styles.section}
      data-header-theme="light"
      aria-labelledby="d2-spotlight-title"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className={styles.grid}>
        <div className={styles.leftCol}>
          <EditorialClip className={styles.leftFrame}>
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={currentSlide.id}
                className={styles.leftSlideMotion}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: 34, scale: 1.03 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -24, scale: 0.99 }}
                transition={{ duration: 0.72, ease: MOTION_EASE.standard }}
              >
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  fill
                  sizes="(max-width: 960px) 100vw, 50vw"
                  className={styles.leftImage}
                />
              </motion.div>
            </AnimatePresence>
            <div className={styles.leftGradient} aria-hidden="true" />
          </EditorialClip>

          <div
            className={styles.dotsBar}
            role="tablist"
            aria-label="Graphic Essentials spotlight slides"
          >
            {D2_GRAPHIC_SLIDES.map((s, idx) => {
              const active = idx === slideIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`View slide ${idx + 1}: ${s.verticalLabel}`}
                  className={styles.dotBtn}
                  data-active={active}
                  onClick={() => setSlideIdx(idx)}
                >
                  <span className={styles.dotVisual}>
                    {active && !prefersReduced && !isPaused && inView && (
                      <motion.span
                        key={`${s.id}-${slideIdx}`}
                        className={styles.dotProgress}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: "linear" }}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <Reveal variant="editorial" className={styles.rightCol}>
          <h2 id="d2-spotlight-title" className={styles.heading}>
            <span>GRAPHIC</span>
            <span>ESSENTIALS</span>
          </h2>

          <div className={styles.cardStage}>
            <div className={styles.verticalWrap} aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentSlide.id}
                  className={styles.verticalLabel}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: MOTION_EASE.standard }}
                >
                  {currentSlide.verticalLabel}
                </motion.span>
              </AnimatePresence>
            </div>

            <button
              type="button"
              className={styles.pieceCard}
              onClick={() => openQuickView(currentSlide.catalogId)}
              aria-label={`Quick view ${currentSlide.verticalLabel} — ${currentSlide.price}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentSlide.id}
                  className={styles.pieceMotion}
                  data-fit={currentSlide.pieceFit}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 18, scale: 1.04, filter: "blur(4px)" }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: -14, scale: 0.98, filter: "blur(3px)" }
                  }
                  transition={{ duration: 0.52, ease: MOTION_EASE.standard }}
                >
                  <Image
                    src={currentSlide.pieceImage}
                    alt={currentSlide.pieceAlt}
                    fill
                    sizes="(max-width: 960px) 82vw, 22vw"
                    className={
                      currentSlide.pieceFit === "contain"
                        ? styles.pieceImgContain
                        : styles.pieceImg
                    }
                  />
                </motion.div>
              </AnimatePresence>
            </button>
          </div>

          <div className={styles.copyWrap}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={currentSlide.id}
                className={styles.copy}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: MOTION_EASE.standard }}
              >
                {currentSlide.copy}{" "}
                <span className={styles.inlinePrice}>{currentSlide.price}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <button
            type="button"
            className={styles.cta}
            onClick={() => openQuickView(currentSlide.catalogId)}
          >
            SHOP THIS PIECE
          </button>
        </Reveal>
      </div>
    </section>
  );
}

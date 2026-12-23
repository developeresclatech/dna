"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollParallax } from "@/components/shared/Reveal";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { D1_ASSETS } from "./data";
import styles from "./Design01Hero.module.css";

export function Design01Hero() {
  const reduced = useReducedMotion();

  return (
    <section className={styles.hero} data-header-theme="transparent" aria-labelledby="d1-hero-title">
      <ScrollParallax mode="hero" offset={32} className={styles.mediaWrap}>
        <motion.div
          className={styles.mediaWrap}
          aria-hidden="true"
          initial={reduced ? false : { scale: 1.025 }}
          animate={{ scale: 1 }}
          transition={{ duration: MOTION_DURATIONS.heroImage, ease: MOTION_EASE.standard }}
        >
          <Image
            src={D1_ASSETS.heroImage}
            alt="DNA Originals campaign models with garment rack"
            width={3984}
            height={2656}
            priority
            sizes="100vw"
            className={styles.mediaImg}
          />
        </motion.div>
      </ScrollParallax>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <motion.h1
          id="d1-hero-title"
          className={styles.title}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATIONS.editorial, ease: MOTION_EASE.standard }}
        >
          <span>ORIGINAL</span>
          <span>BY NATURE</span>
        </motion.h1>

        <motion.p
          className={styles.copy}
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: MOTION_DURATIONS.editorial,
            delay: 0.14,
            ease: MOTION_EASE.standard,
          }}
        >
          A collection shaped by vintage culture and contemporary streetwear. Reimagining timeless
          silhouettes through individuality, authenticity, and a distinctly original perspective.
        </motion.p>
      </div>
    </section>
  );
}

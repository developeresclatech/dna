"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollParallax } from "@/components/shared/Reveal";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { D2_ASSETS } from "./data";
import styles from "./Design02Hero.module.css";

export function Design02Hero() {
  const reduced = useReducedMotion();

  return (
    <section className={styles.hero} data-header-theme="transparent" aria-labelledby="d2-hero-title">
      <ScrollParallax mode="hero" offset={32} className={styles.mediaWrap}>
        <motion.div
          className={styles.mediaWrap}
          aria-hidden="true"
          initial={reduced ? false : { scale: 1.025 }}
          animate={{ scale: 1 }}
          transition={{ duration: MOTION_DURATIONS.heroImage, ease: MOTION_EASE.standard }}
        >
          <Image
            src={D2_ASSETS.heroImage}
            alt="DNA Originals model standing inside black vintage convertible"
            width={4096}
            height={2731}
            priority
            sizes="100vw"
            className={styles.mediaImg}
          />
        </motion.div>
      </ScrollParallax>

      <div className={styles.overlay} aria-hidden="true" />

      <div className={styles.content}>
        <motion.h1
          id="d2-hero-title"
          className={styles.title}
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: MOTION_DURATIONS.editorial, ease: MOTION_EASE.standard }}
        >
          <span>ORIGINAL</span>
          <span>BY NATURE</span>
        </motion.h1>
        <motion.a
          href="#latest-collection"
          className={styles.cta}
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: MOTION_DURATIONS.editorial,
            delay: 0.12,
            ease: MOTION_EASE.standard,
          }}
        >
          SHOP THE COLLECTION
        </motion.a>
      </div>
    </section>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import tokens from "./tokens.module.css";
import { Design02Header } from "./Design02Header";
import { Design02Hero } from "./Design02Hero";
import { Design02ProductRail } from "./Design02ProductRail";
import { Design02Categories } from "./Design02Categories";
import { Design02CollectionBanner } from "./Design02CollectionBanner";
import { Design02GraphicSpotlight } from "./Design02GraphicSpotlight";
import { Design02WornYourWay } from "./Design02WornYourWay";
import { Design02NewsletterFooter } from "./Design02NewsletterFooter";
import {
  D2_ASSETS,
  D2_GRAPHIC_ESSENTIALS,
  D2_LATEST_COLLECTION,
  D2_ORIGINAL_HOODIES,
  D2_ORIGINAL_TEES,
} from "./data";

export function Design02PageView() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      id="top"
      className={tokens.root}
      initial={reduced ? false : { opacity: 0.96 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_DURATIONS.pageEntrance, ease: MOTION_EASE.standard }}
    >
      <Design02Header />
      <main>
        <Design02Hero />

        <Design02ProductRail
          id="latest-collection"
          title="Latest Collection"
          ctaLabel="SHOP COLLECTION"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          products={D2_LATEST_COLLECTION}
          variant="latest"
        />

        <Design02Categories />

        <Design02CollectionBanner
          id="original-tees"
          title="The Original Tees"
          ctaLabel="SHOP T-SHIRTS"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          image={D2_ASSETS.bannerTees}
          alt="DNA Originals T-Shirt collection rack and models"
          variant="tees"
        />
        <Design02ProductRail
          id="original-tees-rail"
          products={D2_ORIGINAL_TEES}
          variant="subrail"
        />

        <Design02CollectionBanner
          id="original-hoodies"
          title="The Original Hoodies"
          ctaLabel="SHOP THE COLLECTION"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          image={D2_ASSETS.bannerHoodies}
          alt="DNA Originals Hoodies editorial duo"
          variant="hoodies"
        />
        <Design02ProductRail
          id="original-hoodies-rail"
          products={D2_ORIGINAL_HOODIES}
          variant="subrail"
        />

        <Design02CollectionBanner
          id="graphic-essentials"
          title="Graphic Essentials"
          ctaLabel="SHOP THE COLLECTION"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          image={D2_ASSETS.bannerGraphic}
          alt="DNA Originals Graphic Essentials duo beside vintage car"
          variant="graphic"
        />
        <Design02ProductRail
          id="graphic-essentials-rail"
          products={D2_GRAPHIC_ESSENTIALS}
          variant="subrail"
          largeBannerGap
        />

        <Design02GraphicSpotlight />

        <Design02WornYourWay />
      </main>

      <Design02NewsletterFooter />
    </motion.div>
  );
}

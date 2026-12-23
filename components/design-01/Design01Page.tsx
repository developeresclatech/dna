"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import tokens from "./tokens.module.css";
import { Design01Header } from "./Design01Header";
import { Design01Hero } from "./Design01Hero";
import { Design01ProductGrid } from "./Design01ProductGrid";
import { Design01CampaignBanner } from "./Design01CampaignBanner";
import { Design01ShopTheLook } from "./Design01ShopTheLook";
import { Design01Categories } from "./Design01Categories";
import { Design01Journal } from "./Design01Journal";
import { Design01NewsletterFooter } from "./Design01NewsletterFooter";
import { D1_ASSETS, D1_MORE_ORIGINALS, D1_THE_ORIGINALS } from "./data";

export function Design01PageView() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      id="top"
      className={tokens.root}
      initial={reduced ? false : { opacity: 0.96 }}
      animate={{ opacity: 1 }}
      transition={{ duration: MOTION_DURATIONS.pageEntrance, ease: MOTION_EASE.standard }}
    >
      <Design01Header />
      <main>
        <Design01Hero />

        <Design01ProductGrid
          id="the-originals"
          kicker="39 pieces"
          heading="The Originals"
          ctaLabel="View all"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          products={D1_THE_ORIGINALS}
          variant="originals"
        />

        <Design01CampaignBanner
          id="not-your-average"
          eyebrow="Campaign 01"
          eyebrowWeight="regular"
          title="Not Your Average"
          ctaLabel="Shop the edit"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          image={D1_ASSETS.campaignNotYourAverage}
          alt="Not Your Average campaign models beside vintage car"
          variant="not-your-average"
        />

        <Design01ProductGrid
          id="more-originals"
          kicker="The current edit"
          heading="More originals"
          highlightLastWord
          ctaLabel="Explore collections"
          ctaHref="https://denimandarchives.com/collections/dna-originals"
          products={D1_MORE_ORIGINALS}
          variant="more"
        />

        <Design01ShopTheLook />

        <Design01CampaignBanner
          id="originals-in-motion"
          eyebrow="Through our lens"
          eyebrowWeight="black"
          title="Originals in motion"
          ctaLabel="Discover the story"
          ctaHref="#visual-journal"
          image={D1_ASSETS.originalsInMotion}
          videoSrc={D1_ASSETS.originalsInMotionVideo}
          alt="Originals in motion — DNA Originals campaign film"
          variant="originals-in-motion"
        />

        <Design01Categories />

        <Design01Journal />
      </main>

      <Design01NewsletterFooter />
    </motion.div>
  );
}

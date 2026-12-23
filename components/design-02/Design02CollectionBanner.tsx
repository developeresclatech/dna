"use client";

import Image from "next/image";
import { EditorialClip, Reveal, ScrollParallax } from "@/components/shared/Reveal";
import styles from "./Design02CollectionBanner.module.css";

interface Props {
  id: string;
  title: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
  variant: "tees" | "hoodies" | "graphic";
}

export function Design02CollectionBanner({
  id,
  title,
  ctaLabel,
  ctaHref,
  image,
  alt,
  variant,
}: Props) {
  return (
    <section
      id={id}
      className={styles.banner}
      data-variant={variant}
      data-header-theme="dark"
    >
      <EditorialClip className={styles.mediaClip}>
        <ScrollParallax offset={20} className={styles.mediaWrap}>
          <div className={styles.mediaWrap} aria-hidden="true">
            <Image src={image} alt={alt} fill sizes="100vw" className={styles.image} />
          </div>
        </ScrollParallax>
      </EditorialClip>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.content}>
        <Reveal variant="editorial">
          <h2 className={styles.title}>{title}</h2>
        </Reveal>
        <Reveal variant="editorial" delay={0.09}>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            {ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

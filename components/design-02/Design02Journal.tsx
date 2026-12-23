"use client";

import Image from "next/image";
import { EditorialClip, Reveal, ScrollParallax } from "@/components/shared/Reveal";
import { D2_JOURNAL_ITEMS } from "./data";
import styles from "./Design02Journal.module.css";

export function Design02Journal() {
  return (
    <section id="visual-journal" className={styles.section} data-header-theme="light">
      <Reveal variant="editorial" className={styles.head}>
        <div>
          <p className={styles.kicker}>An ongoing visual journal</p>
          <h2 className={styles.heading}>
            Out in the <span className={styles.headingAccent}>world</span>
          </h2>
        </div>
        <a
          href="https://denimandarchives.com/collections/dna-originals"
          target="_blank"
          rel="noreferrer"
          className={styles.cta}
        >
          Discover originals
        </a>
      </Reveal>

      <div className={styles.grid}>
        {D2_JOURNAL_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.09} variant="editorial">
            <figure className={styles.figure} data-variant={item.variant}>
              <EditorialClip className={styles.mediaBox}>
                <ScrollParallax offset={idx === 1 ? -16 : 14}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 35vw"
                    className={styles.image}
                  />
                </ScrollParallax>
              </EditorialClip>
              <figcaption className={styles.caption}>{item.caption}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

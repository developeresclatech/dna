"use client";

import Image from "next/image";
import { EditorialClip, Reveal } from "@/components/shared/Reveal";
import { D1_CATEGORIES } from "./data";
import styles from "./Design01Categories.module.css";

export function Design01Categories() {
  return (
    <Reveal variant="editorial">
      <section
        id="categories"
        className={styles.section}
        data-header-theme="dark"
        aria-label="Shop DNA Originals collections"
      >
        <div className={styles.grid}>
          {D1_CATEGORIES.map((cat) => (
            <a key={cat.id} href={cat.href} className={styles.tile}>
              <EditorialClip className={styles.mediaClip}>
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33.33vw"
                  className={styles.image}
                />
              </EditorialClip>
              <div className={styles.scrim} aria-hidden="true" />
              <div className={styles.content}>
                <p className={styles.eyebrow}>{cat.eyebrow}</p>
                <h3 className={styles.title}>{cat.title}</h3>
                <span className={styles.cta}>{cat.cta}</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

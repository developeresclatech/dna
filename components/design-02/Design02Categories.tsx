"use client";

import Image from "next/image";
import { EditorialClip, Reveal } from "@/components/shared/Reveal";
import { D2_CATEGORIES } from "./data";
import styles from "./Design02Categories.module.css";

export function Design02Categories() {
  return (
    <Reveal variant="editorial">
      <section
        id="categories"
        className={styles.section}
        data-header-theme="dark"
        aria-label="Product categories"
      >
        <div className={styles.grid}>
          {D2_CATEGORIES.map((cat) => (
            <a key={cat.id} href={cat.href} className={styles.tile}>
              <EditorialClip className={styles.mediaClip}>
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 34vw"
                  className={styles.image}
                />
              </EditorialClip>
              <div className={styles.scrim} aria-hidden="true" />
              <div className={styles.labelWrap}>
                <h2 className={styles.title}>{cat.title}</h2>
                <span className={styles.shopHint} aria-hidden="true">
                  Shop now →
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </Reveal>
  );
}

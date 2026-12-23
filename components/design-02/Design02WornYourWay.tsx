"use client";

import Image from "next/image";
import { EditorialClip, Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/components/shared/StoreProvider";
import { D2_WORN_GALLERY } from "./data";
import styles from "./Design02WornYourWay.module.css";

export function Design02WornYourWay() {
  const { openQuickView } = useStore();

  return (
    <section
      id="worn-your-way"
      className={styles.section}
      data-header-theme="light"
      aria-labelledby="d2-worn-title"
    >
      <Reveal variant="editorial" className={styles.head}>
        <h2 id="d2-worn-title" className={styles.heading}>
          <span>ORIGINALS,</span>
          <span>WORN YOUR WAY</span>
        </h2>
        <p className={styles.copy}>
          Every look carries its own attitude. Explore how the DNA community styles signature tees,
          hoodies and everyday essentials through an individual point of view.
        </p>
        <a href="#latest-collection" className={styles.cta}>
          SHOP THE COLLECTION
        </a>
      </Reveal>

      <div className={styles.gallery} role="list" aria-label="DNA Originals community styling">
        {D2_WORN_GALLERY.map((item) => {
          const isCenter = item.tier === "center";
          return (
            <div
              key={item.id}
              role="listitem"
              className={styles.slot}
              data-tier={item.tier}
            >
              <button
                type="button"
                className={styles.cardBtn}
                onClick={() => openQuickView(item.catalogId)}
                aria-label={`Quick view: ${item.alt}`}
              >
                <EditorialClip className={styles.clip}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={isCenter ? "(max-width: 768px) 78vw, 22vw" : "(max-width: 768px) 62vw, 15vw"}
                    className={styles.image}
                  />
                </EditorialClip>

                {isCenter && (
                  <span className={styles.shopLookBar}>
                    <span>SHOP THE LOOK</span>
                    <svg
                      width="19"
                      height="17"
                      viewBox="0 0 21.75 19.3333"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1.21 9.67h19.33M12.08 18.13l8.46-8.46-8.46-8.46" />
                    </svg>
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

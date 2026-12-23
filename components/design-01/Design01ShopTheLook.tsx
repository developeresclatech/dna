"use client";

import Image from "next/image";
import { EditorialClip, Reveal, ScrollParallax } from "@/components/shared/Reveal";
import { useStore } from "@/components/shared/StoreProvider";
import { D1_ASSETS, D1_LOOK_ITEMS } from "./data";
import styles from "./Design01ShopTheLook.module.css";

export function Design01ShopTheLook() {
  const { openQuickView } = useStore();

  return (
    <Reveal variant="editorial">
      <section id="shop-the-look" className={styles.section} data-header-theme="light">
        <EditorialClip className={styles.photoCol}>
          <ScrollParallax offset={18}>
            <Image
              src={D1_ASSETS.shopTheLookMain}
              alt="DNA Originals styled look beside a black vintage vehicle"
              fill
              sizes="(max-width: 960px) 100vw, 56vw"
              className={styles.mainImage}
            />
          </ScrollParallax>
        </EditorialClip>

        <div className={styles.copyCol}>
          <div className={styles.copyInner}>
            <p className={styles.kicker}>Styled together</p>
            <h2 className={styles.heading}>
              <span>Shop</span>
              <span className={styles.headingAccent}>the look</span>
            </h2>
            <p className={styles.description}>
              Build the campaign look through considered layers, original graphics, and easy everyday
              silhouettes.
            </p>

            <div className={styles.miniGrid}>
              {D1_LOOK_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openQuickView(item.catalogId)}
                  className={styles.miniCard}
                  aria-label={`Quick view ${item.caption}`}
                >
                  <div className={styles.miniMedia}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 960px) 46vw, 15vw"
                      className={styles.miniImage}
                    />
                  </div>
                  <p className={styles.miniCaption}>{item.caption}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

import Image from "next/image";
import Link from "next/link";
import { DESIGNS, DESIGN_ORDER } from "@/lib/designs";
import styles from "./page.module.css";

/** Hero photography taken directly from each Figma direction (see docs/figma-audit.md). */
const COVERS: Record<(typeof DESIGN_ORDER)[number], { src: string; summary: string }> = {
  "design-01": {
    src: "/assets/design-01/dsc-464411.png",
    summary:
      "Editorial, campaign-led flow: The Originals edit, Not Your Average campaign, Shop the Look, Originals in Motion and category tiles.",
  },
  "design-02": {
    src: "/assets/design-02/dsc-439412.png",
    summary:
      "Collection-led flow: Latest Collection carousel followed by T-Shirts, Hoodies and Graphic Essentials campaign banners with product rails.",
  },
};

export default function PresentationPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>DNA Originals · Homepage review</p>
        <h1 className={styles.title}>Two design directions</h1>
        <p className={styles.lede}>
          Choose a direction to begin. You can switch between them at any time with the control at the
          bottom of the screen — your scroll position is kept.
        </p>
      </header>

      <ul className={styles.grid}>
        {DESIGN_ORDER.map((id, index) => {
          const design = DESIGNS[id];
          return (
            <li key={id}>
              <Link href={design.route} className={styles.card}>
                <div className={styles.cover}>
                  <Image
                    src={COVERS[id].src}
                    alt=""
                    fill
                    sizes="(max-width: 860px) 100vw, 50vw"
                    priority={index === 0}
                    className={styles.coverImage}
                  />
                  <span className={styles.badge}>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>{design.label}</h2>
                  <p className={styles.cardText}>{COVERS[id].summary}</p>
                  <span className={styles.cta}>View {design.shortLabel} →</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <footer className={styles.footer}>
        <span>Keyboard: 1 / 2 switch design · D / M device · F full screen · H hide controls</span>
      </footer>
    </main>
  );
}

import type { DesignEntry } from "@/lib/designs";
import styles from "./PendingDesign.module.css";

/**
 * Temporary holding screen shown on /design-01 and /design-02 until the
 * high-fidelity build is approved. Deliberately NOT an approximation of either
 * design — it only identifies the Figma source being reviewed.
 */
export function PendingDesign({ design }: { design: DesignEntry }) {
  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <p className={styles.kicker}>Awaiting approval</p>
        <h1 className={styles.title}>{design.label}</h1>
        <p className={styles.body}>
          Project setup, Figma audit and asset inventory are complete. The high-fidelity build of
          this direction starts once the audit is approved.
        </p>
        <dl className={styles.meta}>
          <div>
            <dt>Figma node</dt>
            <dd>{design.figmaNodeId}</dd>
          </div>
          <div>
            <dt>Artboard</dt>
            <dd>
              {design.artboard.width} × {design.artboard.height}px (desktop only)
            </dd>
          </div>
        </dl>
        <a className={styles.link} href={design.figmaUrl} target="_blank" rel="noreferrer">
          Open source frame in Figma ↗
        </a>
      </div>
      {/* Tall spacer so scroll-position preservation can be tested before the build. */}
      <div className={styles.spacer} aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span key={i}>Section placeholder {String(i + 1).padStart(2, "0")}</span>
        ))}
      </div>
    </main>
  );
}

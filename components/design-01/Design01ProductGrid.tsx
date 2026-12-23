"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/components/shared/StoreProvider";
import { CATALOG_BY_ID } from "@/lib/catalog";
import type { D1Product } from "./data";
import styles from "./Design01ProductGrid.module.css";

interface Props {
  id: string;
  kicker: string;
  heading: string;
  highlightLastWord?: boolean;
  ctaLabel: string;
  ctaHref: string;
  products: D1Product[];
  variant: "originals" | "more";
}

export function Design01ProductGrid({
  id,
  kicker,
  heading,
  highlightLastWord = false,
  ctaLabel,
  ctaHref,
  products,
  variant,
}: Props) {
  const words = heading.split(" ");
  const lastWord = words.pop() ?? "";
  const leadingWords = words.join(" ");

  return (
    <section
      id={id}
      className={styles.section}
      data-variant={variant}
      data-header-theme="light"
    >
      <Reveal className={styles.head}>
        <div>
          <p className={styles.kicker}>{kicker}</p>
          <h2 className={styles.heading}>
            {highlightLastWord ? (
              <>
                {leadingWords}{" "}
                <span className={styles.headingAccent}>{lastWord}</span>
              </>
            ) : (
              heading
            )}
          </h2>
        </div>
        <a
          href={ctaHref}
          target="_blank"
          rel="noreferrer"
          className={styles.cta}
        >
          {ctaLabel}
        </a>
      </Reveal>

      <div className={styles.grid}>
        {products.map((product, index) => (
          <Reveal key={product.id} delay={index < 6 ? index * 0.05 : 0}>
            <D1Card product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function D1Card({ product }: { product: D1Product }) {
  const { openQuickView, quickAddProduct, addToBag } = useStore();
  const cardRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const addedTimer = useRef<number | null>(null);
  const [preloadAlt, setPreloadAlt] = useState(false);
  const [mobileAlt, setMobileAlt] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);

  const catalogProduct = CATALOG_BY_ID[product.catalogId];
  const hasAlt = Boolean(product.hoverImage);
  const hasVerifiedSizes = Boolean(catalogProduct?.verifiedSizes);

  // Preload alternate hover image when card approaches viewport.
  useEffect(() => {
    if (!hasAlt || !cardRef.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPreloadAlt(true);
          obs.disconnect();
        }
      },
      { rootMargin: "250px" },
    );
    obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, [hasAlt]);

  useEffect(() => {
    return () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    };
  }, []);

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    setMobileAlt(el.scrollLeft > el.clientWidth * 0.45);
  };

  const scrollToSlide = (alt: boolean) => {
    setPreloadAlt(true);
    setMobileAlt(alt);
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: alt ? el.clientWidth : 0, behavior: "smooth" });
    }
  };

  const handleSizeSelect = (sizeLabel: string) => {
    if (!catalogProduct || !catalogProduct.verifiedSizes) {
      openQuickView(product.catalogId);
      return;
    }
    addToBag(catalogProduct.id, sizeLabel, 1, false);
    setAddedSize(sizeLabel);
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setAddedSize(null), 1500);
  };

  return (
    <article
      ref={cardRef}
      className={styles.card}
      data-alt-active={mobileAlt}
      data-has-alt={hasAlt}
      onMouseEnter={() => hasAlt && setPreloadAlt(true)}
      onFocus={() => hasAlt && setPreloadAlt(true)}
    >
      <div className={styles.cardSurface}>
        <div className={styles.mediaBox} data-has-alt={hasAlt}>
          <div
            ref={trackRef}
            className={styles.swipeTrack}
            data-has-alt={hasAlt}
            onScroll={handleTrackScroll}
          >
            <button
              type="button"
              className={styles.slideBtn}
              onClick={() => openQuickView(product.catalogId)}
              aria-label={`Quick view ${product.name} — ${product.color}, ${product.price}`}
            >
              <Image
                src={product.image}
                alt={product.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 50vw, 25vw"
                className={`${styles.primaryImg} ${
                  product.imageStyle === "olive-hoodie" ? styles.imageOlive : ""
                }`}
              />
            </button>

            {hasAlt && (
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className={styles.slideBtnAlt}
                onClick={() => openQuickView(product.catalogId)}
              >
                {preloadAlt && (
                  <Image
                    src={product.hoverImage!}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    data-alt-fit={product.hoverFit ?? "portrait"}
                    className={styles.altImg}
                  />
                )}
              </button>
            )}
          </div>

          {product.badge && <span className={styles.badge}>{product.badge}</span>}

          <button
            type="button"
            className={styles.quickViewCorner}
            onClick={() => openQuickView(product.catalogId)}
            aria-label={`Open quick view for ${product.name}`}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <span>Quick view</span>
          </button>

          {hasAlt && (
            <div className={styles.mobileDots}>
              <button
                type="button"
                className={styles.dotBtn}
                data-active={!mobileAlt}
                aria-label={`Show primary view of ${product.name}`}
                onClick={() => scrollToSlide(false)}
              />
              <button
                type="button"
                className={styles.dotBtn}
                data-active={mobileAlt}
                aria-label={`Show alternate view of ${product.name}`}
                onClick={() => scrollToSlide(true)}
              />
            </div>
          )}

          {/* Furor-inspired sharp editorial size tray */}
          <div className={styles.sizeTray}>
            {!hasVerifiedSizes ? (
              <button
                type="button"
                className={styles.trayFallbackBtn}
                onClick={() => openQuickView(product.catalogId)}
              >
                Select size · Quick view
              </button>
            ) : catalogProduct.requiresSize === false ? (
              <button
                type="button"
                className={styles.trayFallbackBtn}
                data-added={addedSize === "ONE SIZE"}
                onClick={() => handleSizeSelect("ONE SIZE")}
              >
                {addedSize === "ONE SIZE" ? "Added to bag" : "Quick add · One size"}
              </button>
            ) : (
              <div
                className={styles.trayOptions}
                role="group"
                aria-label={`Quick add size for ${product.name}`}
              >
                {catalogProduct.sizeOptions.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={!opt.available}
                    aria-disabled={!opt.available}
                    className={styles.traySizeBtn}
                    data-added={addedSize === opt.label}
                    title={opt.available ? `Add size ${opt.label} to bag` : `${opt.label} unavailable`}
                    onClick={() => handleSizeSelect(opt.label)}
                  >
                    {addedSize === opt.label ? "✓" : opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className={styles.mobileQuickAddBtn}
          onClick={() => {
            if (catalogProduct) quickAddProduct(catalogProduct);
            else openQuickView(product.catalogId);
          }}
        >
          {catalogProduct?.requiresSize === false ? "Quick add" : "Quick add · Select size"}
        </button>
      </div>

      <button
        type="button"
        className={styles.metaButton}
        onClick={() => openQuickView(product.catalogId)}
      >
        <div className={styles.meta}>
          <h3 className={styles.title}>{product.name}</h3>
          <span className={styles.price}>{product.price}</span>
          <p className={styles.color}>{product.color}</p>
        </div>
      </button>
    </article>
  );
}

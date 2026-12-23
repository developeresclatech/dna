"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/shared/Reveal";
import { useStore } from "@/components/shared/StoreProvider";
import { CATALOG_BY_ID } from "@/lib/catalog";
import type { D2Product } from "./data";
import styles from "./Design02ProductRail.module.css";

interface Props {
  id: string;
  title?: string;
  ctaLabel?: string;
  ctaHref?: string;
  products: D2Product[];
  variant: "latest" | "subrail";
  largeBannerGap?: boolean;
}

export function Design02ProductRail({
  id,
  title,
  ctaLabel,
  ctaHref,
  products,
  variant,
  largeBannerGap = false,
}: Props) {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [fillPct, setFillPct] = useState(54.48);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    const updateProgress = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 1) {
        setFillPct(100);
        setCanPrev(false);
        setCanNext(false);
        return;
      }
      setCanPrev(el.scrollLeft > 4);
      setCanNext(el.scrollLeft < maxScroll - 4);
      const base = Math.max(0.28, Math.min(0.5448, el.clientWidth / el.scrollWidth));
      const ratio = el.scrollLeft / maxScroll;
      setFillPct((base + (1 - base) * ratio) * 100);
    };

    updateProgress();
    el.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      el.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [products.length]);

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 387, behavior: "smooth" });
  };

  return (
    <section
      id={variant === "latest" ? id : undefined}
      className={styles.section}
      data-variant={variant}
      data-tight={largeBannerGap ? "true" : undefined}
      data-header-theme="light"
    >
      {title ? (
        <Reveal className={styles.head}>
          <h2 className={styles.heading}>{title}</h2>
          <div className={styles.headActions}>
            <div className={styles.railArrows}>
              <button
                type="button"
                className={styles.arrowBtn}
                disabled={!canPrev}
                onClick={() => scrollByCard(-1)}
                aria-label={`Previous ${title} products`}
              >
                ←
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
                disabled={!canNext}
                onClick={() => scrollByCard(1)}
                aria-label={`Next ${title} products`}
              >
                →
              </button>
            </div>
            {ctaLabel && ctaHref && (
              <a
                href={ctaHref}
                target={ctaHref.startsWith("http") ? "_blank" : undefined}
                rel={ctaHref.startsWith("http") ? "noreferrer" : undefined}
                className={styles.cta}
              >
                {ctaLabel}
              </a>
            )}
          </div>
        </Reveal>
      ) : (
        (canPrev || canNext) && (
          <div className={styles.subArrowsRow}>
            <div className={styles.railArrows}>
              <button
                type="button"
                className={styles.arrowBtn}
                disabled={!canPrev}
                onClick={() => scrollByCard(-1)}
                aria-label="Previous products"
              >
                ←
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
                disabled={!canNext}
                onClick={() => scrollByCard(1)}
                aria-label="Next products"
              >
                →
              </button>
            </div>
          </div>
        )
      )}

      <div
        ref={railRef}
        className={styles.rail}
        role="region"
        aria-label={title ? `${title} products` : "Product carousel"}
        tabIndex={0}
      >
        {products.map((product, index) => (
          <Reveal key={product.id} delay={index < 5 ? index * 0.045 : 0} className={styles.card}>
            <D2Card product={product} />
          </Reveal>
        ))}
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} style={{ width: `${fillPct}%` }} />
      </div>
    </section>
  );
}

function D2Card({ product }: { product: D2Product }) {
  const { isWishlisted, toggleWishlist, openQuickView, quickAddProduct, addToBag } = useStore();
  const cardRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const addedTimer = useRef<number | null>(null);
  const [preloadAlt, setPreloadAlt] = useState(false);
  const [mobileAlt, setMobileAlt] = useState(false);
  const [addedSize, setAddedSize] = useState<string | null>(null);
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);

  const activeSwatch = product.swatches?.[activeSwatchIdx];
  const displayCatalogId = activeSwatch?.catalogId ?? product.catalogId;
  const displayImage = activeSwatch?.image ?? product.image;
  const displayHoverImage = activeSwatch ? activeSwatch.hoverImage : product.hoverImage;

  const saved = isWishlisted(displayCatalogId);
  const catalogProduct = CATALOG_BY_ID[displayCatalogId];
  const hasAlt = Boolean(displayHoverImage);
  const hasVerifiedSizes = Boolean(catalogProduct?.verifiedSizes);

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
      openQuickView(displayCatalogId);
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
      className={styles.cardArticle}
      data-alt-active={mobileAlt}
      data-has-alt={hasAlt}
      onMouseEnter={() => hasAlt && setPreloadAlt(true)}
      onFocus={() => hasAlt && setPreloadAlt(true)}
    >
      <div className={styles.tile}>
        <div className={styles.productMedia} data-has-alt={hasAlt}>
          <div
            ref={trackRef}
            className={styles.swipeTrack}
            data-has-alt={hasAlt}
            onScroll={handleTrackScroll}
          >
            <button
              type="button"
              className={styles.slideBtn}
              onClick={() => openQuickView(displayCatalogId)}
              aria-label={`Quick view ${catalogProduct?.name ?? product.name} — ${catalogProduct?.priceFormatted ?? product.price}`}
            >
              <Image
                src={displayImage}
                alt={product.alt}
                fill
                sizes="(max-width: 640px) 74vw, 361px"
                className={styles.productImg}
                data-fit={product.imageFit}
              />
            </button>

            {hasAlt && displayHoverImage && (
              <button
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                className={styles.slideBtnAlt}
                onClick={() => openQuickView(displayCatalogId)}
              >
                {preloadAlt && (
                  <Image
                    src={displayHoverImage}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 74vw, 361px"
                    className={styles.altImg}
                  />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Subtle Quick View corner control (top-left, clear of right-hand heart & circular +) */}
        <button
          type="button"
          className={styles.quickViewCorner}
          onClick={() => openQuickView(displayCatalogId)}
          aria-label={`Open quick view for ${catalogProduct?.name ?? product.name}`}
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

        <button
          type="button"
          className={styles.heartBtn}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={() => toggleWishlist(displayCatalogId)}
          data-saved={saved}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill={saved ? "#CD3035" : "none"}
            stroke="#CD3035"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20.5s-7.5-4.7-9.3-9.2C1.4 8 3.6 4.5 7 4.5c2 0 3.6 1.1 5 2.7 1.4-1.6 3-2.7 5-2.7 3.4 0 5.6 3.5 4.3 6.8-1.8 4.5-9.3 9.2-9.3 9.2z" />
          </svg>
        </button>

        <button
          type="button"
          className={styles.addBtn}
          aria-label={`Quick add ${product.name}`}
          onClick={() => {
            if (catalogProduct) quickAddProduct(catalogProduct);
            else openQuickView(displayCatalogId);
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            className={styles.plusSvg}
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>

        {/* Furor-inspired Design 02 Size-Selection Tray (cream surface, rounded buttons, red active state) */}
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

      <div className={styles.metaRow}>
        <button
          type="button"
          className={styles.metaBtn}
          onClick={() => openQuickView(displayCatalogId)}
        >
          <h3 className={styles.name}>
            {activeSwatch ? `${catalogProduct?.name ?? product.name} - ${activeSwatch.label}` : product.name}
          </h3>
          <p className={styles.price}>{catalogProduct?.priceFormatted ?? product.price}</p>
        </button>

        {product.swatches && product.swatches.length > 0 && (
          <div className={styles.swatches} role="group" aria-label={`Colors for ${product.name}`}>
            {product.swatches.map((sw, idx) => (
              <button
                key={sw.label}
                type="button"
                className={styles.swatchBtn}
                data-active={idx === activeSwatchIdx}
                aria-label={`Select color ${sw.label}`}
                aria-pressed={idx === activeSwatchIdx}
                title={sw.label}
                style={{ backgroundColor: sw.hex }}
                onClick={() => {
                  setActiveSwatchIdx(idx);
                  if (sw.hoverImage) setPreloadAlt(true);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useReview } from "@/components/review/ReviewProvider";
import {
  CATALOG,
  CATALOG_BY_ID,
  FREE_SHIPPING_THRESHOLD,
  SUGGESTED_SEARCHES,
} from "@/lib/catalog";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { useStore } from "./StoreProvider";
import { useFocusTrap } from "./useFocusTrap";
import styles from "./StoreOverlays.module.css";

export function StoreOverlays() {
  const { activeDesign } = useReview();
  const theme = activeDesign ?? "design-01";
  const {
    cart,
    subtotal,
    quickViewId,
    cartOpen,
    searchOpen,
    toast,
    closeQuickView,
    closeCart,
    closeSearch,
    addToBag,
    quickAddProduct,
    openQuickView,
    updateQty,
    removeItem,
  } = useStore();

  return (
    <div data-theme={theme}>
      <QuickViewDrawer
        productId={quickViewId}
        theme={theme}
        onClose={closeQuickView}
        onAdd={(id, size, qty) => addToBag(id, size, qty, true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        theme={theme}
        cart={cart}
        subtotal={subtotal}
        onClose={closeCart}
        onUpdateQty={updateQty}
        onRemove={removeItem}
        onQuickAdd={quickAddProduct}
        onOpenProduct={openQuickView}
      />

      <SearchOverlay
        isOpen={searchOpen}
        theme={theme}
        onClose={closeSearch}
        onSelectProduct={openQuickView}
      />

      <div className={styles.toastRegion} aria-live="polite" role="status">
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast}
              className={styles.toast}
              data-theme={theme}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASE.standard }}
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- Quick View ---------------- */

function QuickViewDrawer({
  productId,
  theme,
  onClose,
  onAdd,
}: {
  productId: string | null;
  theme: string;
  onClose: () => void;
  onAdd: (id: string, size: string, qty: number) => void;
}) {
  const product = productId ? CATALOG_BY_ID[productId] : null;
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [showAlt, setShowAlt] = useState(false);

  useFocusTrap(Boolean(product), panelRef, onClose);

  useEffect(() => {
    setSelectedSize(product && !product.requiresSize ? product.sizes[0] : null);
    setQty(1);
    setSizeError(false);
    setSizeGuideOpen(false);
    setShowAlt(false);
  }, [productId, product]);

  const handleAdd = () => {
    if (!product) return;
    if (product.requiresSize && !selectedSize) {
      setSizeError(true);
      return;
    }
    onAdd(product.id, selectedSize ?? "One Size", qty);
  };

  const altImgSrc =
    theme === "design-02"
      ? (product?.d2AlternateImage ?? product?.alternateImage)
      : product?.alternateImage;

  const imgSrc = product
    ? showAlt && altImgSrc
      ? altImgSrc
      : theme === "design-02"
        ? product.d2Image
        : product.d1Image
    : "";

  const isFlatLayImage = Boolean(
    imgSrc && /\/assets\/design-02\/image-(20|22|23|26|31|32|33|35|37|39|41)\.png$/.test(imgSrc),
  );

  return (
    <AnimatePresence>
      {product && (
        <div className={styles.layerRoot} data-theme={theme}>
          <motion.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATIONS.fast }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="qv-title"
            className={`${styles.drawer} ${styles.drawerRight}`}
            data-theme={theme}
            initial={{ x: "100%", opacity: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.9 }}
            transition={{ duration: MOTION_DURATIONS.drawer, ease: MOTION_EASE.standard }}
          >
            <div className={styles.drawerHead}>
              <span className={styles.drawerKicker}>Quick View · {product.category}</span>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close Quick View"
              >
                ×
              </button>
            </div>

            <div className={styles.drawerBody}>
              <div className={styles.qvMedia}>
                <Image
                  src={imgSrc}
                  alt={product.name}
                  fill
                  sizes="420px"
                  className={isFlatLayImage ? styles.imgContain : styles.imgCover}
                />
                {altImgSrc && (
                  <button
                    type="button"
                    className={styles.altToggle}
                    onClick={() => setShowAlt((v) => !v)}
                  >
                    {showAlt ? "Primary view" : "Alternate view"}
                  </button>
                )}
              </div>

              <div className={styles.qvHead}>
                <h2 id="qv-title" className={styles.qvTitle}>
                  {product.name}
                </h2>
                <span className={styles.qvPrice}>{product.priceFormatted}</span>
              </div>
              <p className={styles.qvColor}>Color: {product.color}</p>
              <p className={styles.qvDesc}>{product.description}</p>

              {product.requiresSize && (
                <div className={styles.sizeSection}>
                  <div className={styles.sizeHeader}>
                    <span className={styles.fieldLabel}>Select size</span>
                    <button
                      type="button"
                      className={styles.textAction}
                      aria-expanded={sizeGuideOpen}
                      onClick={() => setSizeGuideOpen((v) => !v)}
                    >
                      {sizeGuideOpen ? "Hide size guide" : "Size guide"}
                    </button>
                  </div>

                  <div className={styles.sizeGrid} role="radiogroup" aria-label="Select size">
                    {product.sizeOptions.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        role="radio"
                        disabled={!opt.available}
                        aria-disabled={!opt.available}
                        aria-checked={selectedSize === opt.label}
                        data-active={selectedSize === opt.label}
                        className={styles.sizeBtn}
                        onClick={() => {
                          if (!opt.available) return;
                          setSelectedSize(opt.label);
                          setSizeError(false);
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {sizeError && (
                    <p className={styles.errorText} role="alert">
                      Please select a size before adding to bag.
                    </p>
                  )}

                  {sizeGuideOpen && (
                    <div className={styles.sizeGuide}>
                      <p>Relaxed heavyweight streetwear fit. True to size; size up for extra drape.</p>
                      <p>Chest (in): S 42 · M 44 · L 46 · XL 49 · 2XL 52</p>
                    </div>
                  )}
                </div>
              )}

              <div className={styles.qtyRow}>
                <span className={styles.fieldLabel}>Quantity</span>
                <div className={styles.qtyStepper}>
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span aria-live="polite">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(10, q + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.drawerFoot}>
              {product.price > 0 ? (
                <button type="button" className={styles.primaryBtn} onClick={handleAdd}>
                  Add to Bag — ${(product.price * qty).toFixed(2)}
                </button>
              ) : (
                <a
                  href={product.href}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.primaryBtn}
                >
                  Explore Campaign Edit ↗
                </a>
              )}
              <a
                href={product.href}
                target="_blank"
                rel="noreferrer"
                className={styles.secondaryBtn}
              >
                View Full Product ↗
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Cart Drawer ---------------- */

function CartDrawer({
  isOpen,
  theme,
  cart,
  subtotal,
  onClose,
  onUpdateQty,
  onRemove,
  onQuickAdd,
  onOpenProduct,
}: {
  isOpen: boolean;
  theme: string;
  cart: { productId: string; size: string; quantity: number }[];
  subtotal: number;
  onClose: () => void;
  onUpdateQty: (id: string, size: string, delta: number) => void;
  onRemove: (id: string, size: string) => void;
  onQuickAdd: (p: (typeof CATALOG)[number]) => void;
  onOpenProduct: (id: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [checkoutNote, setCheckoutNote] = useState(false);

  useFocusTrap(isOpen, panelRef, onClose);

  useEffect(() => {
    if (!isOpen) setCheckoutNote(false);
  }, [isOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  // Recommend an unsized accessory if not in cart, otherwise a signature tee.
  const upsell = useMemo(() => {
    const hat = CATALOG_BY_ID["thrift-dna-trucker-hat"];
    const inCartHat = cart.some((c) => c.productId === hat.id);
    if (!inCartHat) return hat;
    return CATALOG_BY_ID["the-source-tee-charcoal-smoke"];
  }, [cart]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.layerRoot} data-theme={theme}>
          <motion.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATIONS.fast }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className={`${styles.drawer} ${styles.drawerRight}`}
            data-theme={theme}
            initial={{ x: "100%", opacity: 0.9 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.9 }}
            transition={{ duration: MOTION_DURATIONS.drawer, ease: MOTION_EASE.standard }}
          >
            <div className={styles.drawerHead}>
              <h2 id="cart-title" className={styles.drawerTitle}>
                Your Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close Cart"
              >
                ×
              </button>
            </div>

            <div className={styles.shippingBar}>
              <p className={styles.shippingText}>
                {remaining === 0
                  ? "Unlocked: Free U.S. shipping on this order."
                  : `Add $${remaining.toFixed(2)} more for Free U.S. shipping ($75+)`}
              </p>
              <div className={styles.shippingTrack}>
                <div className={styles.shippingFill} style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className={styles.drawerBody}>
              {cart.length === 0 ? (
                <div className={styles.emptyCart}>
                  <p>Your bag is currently empty.</p>
                  <p className={styles.emptySub}>
                    Select any piece from Design 01 or Design 02 — your bag stays synced when
                    switching directions.
                  </p>
                </div>
              ) : (
                <ul className={styles.cartList}>
                  {cart.map((item) => {
                    const prod = CATALOG_BY_ID[item.productId];
                    if (!prod) return null;
                    const thumb = theme === "design-02" ? prod.d2Image : prod.d1Image;
                    return (
                      <li key={`${item.productId}:${item.size}`} className={styles.cartItem}>
                        <button
                          type="button"
                          className={styles.cartThumb}
                          onClick={() => onOpenProduct(prod.id)}
                          aria-label={`View ${prod.name}`}
                        >
                          <Image src={thumb} alt="" fill sizes="80px" className={styles.imgContain} />
                        </button>
                        <div className={styles.cartInfo}>
                          <h3 className={styles.cartName}>{prod.name}</h3>
                          <p className={styles.cartMeta}>
                            {prod.color} · Size {item.size}
                          </p>
                          <div className={styles.cartControls}>
                            <div className={styles.qtyStepperSmall}>
                              <button
                                type="button"
                                aria-label={`Decrease ${prod.name} quantity`}
                                onClick={() => onUpdateQty(item.productId, item.size, -1)}
                              >
                                −
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                aria-label={`Increase ${prod.name} quantity`}
                                onClick={() => onUpdateQty(item.productId, item.size, 1)}
                              >
                                +
                              </button>
                            </div>
                            <button
                              type="button"
                              className={styles.textAction}
                              onClick={() => onRemove(item.productId, item.size)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                        <span className={styles.cartLinePrice}>
                          ${(prod.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}

              {upsell && (
                <div className={styles.upsellBox}>
                  <p className={styles.fieldLabel}>Complete the look</p>
                  <div className={styles.upsellRow}>
                    <div className={styles.upsellThumb}>
                      <Image
                        src={theme === "design-02" ? upsell.d2Image : upsell.d1Image}
                        alt=""
                        fill
                        sizes="60px"
                        className={styles.imgContain}
                      />
                    </div>
                    <div className={styles.upsellMeta}>
                      <strong>{upsell.name}</strong>
                      <span>
                        {upsell.color} · {upsell.priceFormatted}
                      </span>
                    </div>
                    <button
                      type="button"
                      className={styles.upsellAdd}
                      onClick={() => onQuickAdd(upsell)}
                    >
                      {upsell.requiresSize ? "Select" : "Add"}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.drawerFoot}>
              <div className={styles.subtotalRow}>
                <span>Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>
              {checkoutNote && (
                <p className={styles.previewNotice} role="status">
                  Interactive prototype preview — Shopify checkout connects in production handoff.
                </p>
              )}
              <button
                type="button"
                className={styles.primaryBtn}
                disabled={cart.length === 0}
                onClick={() => setCheckoutNote(true)}
              >
                Checkout (Preview)
              </button>
              <button type="button" className={styles.secondaryBtn} onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Search Overlay ---------------- */

function SearchOverlay({
  isOpen,
  theme,
  onClose,
  onSelectProduct,
}: {
  isOpen: boolean;
  theme: string;
  onClose: () => void;
  onSelectProduct: (id: string) => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");

  useFocusTrap(isOpen, panelRef, onClose, inputRef);

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATALOG.filter((p) => p.price > 0).slice(0, 6);
    return CATALOG.filter((p) =>
      `${p.name} ${p.color} ${p.category}`.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.layerRoot} data-theme={theme}>
          <motion.div
            className={styles.backdrop}
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: MOTION_DURATIONS.fast }}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search DNA Originals"
            className={styles.searchDialog}
            data-theme={theme}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: MOTION_DURATIONS.standard, ease: MOTION_EASE.standard }}
          >
            <div className={styles.searchBar}>
              <label htmlFor="dna-search-input" className="sr-only">
                Search products
              </label>
              <input
                ref={inputRef}
                id="dna-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hoodies, tees, colorways..."
                className={styles.searchInput}
              />
              <button
                type="button"
                className={styles.closeBtn}
                onClick={onClose}
                aria-label="Close Search"
              >
                ×
              </button>
            </div>

            {!query.trim() && (
              <div className={styles.suggestions}>
                <span className={styles.fieldLabel}>Suggested:</span>
                {SUGGESTED_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className={styles.suggestionChip}
                    onClick={() => setQuery(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}

            <div className={styles.searchResults}>
              {results.length === 0 ? (
                <div className={styles.noResults}>
                  <p>No pieces matched &ldquo;{query}&rdquo;.</p>
                  <button
                    type="button"
                    className={styles.textAction}
                    onClick={() => setQuery("")}
                  >
                    Reset search
                  </button>
                </div>
              ) : (
                <ul className={styles.resultGrid}>
                  {results.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className={styles.resultCard}
                        onClick={() => onSelectProduct(item.id)}
                      >
                        <div className={styles.resultThumb}>
                          <Image
                            src={theme === "design-02" ? item.d2Image : item.d1Image}
                            alt={item.name}
                            fill
                            sizes="100px"
                            className={
                              theme === "design-02" ? styles.imgContain : styles.imgCover
                            }
                          />
                        </div>
                        <div className={styles.resultMeta}>
                          <strong>{item.name}</strong>
                          <span>{item.color}</span>
                          <span>{item.priceFormatted}</span>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

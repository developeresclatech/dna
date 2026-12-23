"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/components/shared/StoreProvider";
import { useFocusTrap } from "@/components/shared/useFocusTrap";
import { useHeaderTheme } from "@/components/shared/useHeaderTheme";
import { MOTION_DURATIONS, MOTION_EASE } from "@/lib/motion";
import { D2_ASSETS, D2_NAV_LINKS } from "./data";
import styles from "./Design02Header.module.css";

export function Design02Header() {
  const { cartCount, openCart, openSearch } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerTheme = useHeaderTheme(64);

  const navRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const hoverTimer = useRef<number | null>(null);

  useFocusTrap(menuOpen, drawerRef, () => setMenuOpen(false));

  useEffect(() => {
    if (!openDropdown) return;
    const onPointer = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenDropdown(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(null);
    };
    document.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [openDropdown]);

  const scheduleHoverOpen = (label: string) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenDropdown(label), 140);
  };

  const clearHover = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpenDropdown(null), 160);
  };

  return (
    <>
      <header className={styles.header} data-theme={headerTheme}>
        <div className={styles.inner}>
          <button
            type="button"
            className={styles.menuButton}
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="d2-mobile-drawer"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M3 6.5h18M3 12h18M3 17.5h18" />
            </svg>
          </button>

          <nav ref={navRef} className={styles.nav} aria-label="Primary navigation">
            {D2_NAV_LINKS.map((item) => {
              const isOpen = openDropdown === item.label;
              if (!item.dropdown) {
                return (
                  <a key={item.label} href={item.href} className={styles.navLink}>
                    <span>{item.label}</span>
                  </a>
                );
              }
              return (
                <div
                  key={item.label}
                  className={styles.navItem}
                  onMouseEnter={() => scheduleHoverOpen(item.label)}
                  onMouseLeave={clearHover}
                >
                  <button
                    type="button"
                    className={styles.navLinkBtn}
                    aria-expanded={isOpen}
                    aria-controls={`d2-drop-${item.label}`}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  >
                    <span>{item.label}</span>
                    {item.hasChevron && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={D2_ASSETS.chevron}
                        alt=""
                        width={13}
                        height={7}
                        className={styles.chevron}
                        data-open={isOpen}
                      />
                    )}
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`d2-drop-${item.label}`}
                        className={styles.dropdown}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: MOTION_DURATIONS.fast, ease: MOTION_EASE.standard }}
                      >
                        {item.dropdown.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            target={sub.href.startsWith("http") ? "_blank" : undefined}
                            rel={sub.href.startsWith("http") ? "noreferrer" : undefined}
                            className={styles.dropdownLink}
                            onClick={() => setOpenDropdown(null)}
                          >
                            {sub.label}
                          </a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <a href="#top" className={styles.logoLink} aria-label="DNA Originals home">
            <span className={styles.logoCrop}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D2_ASSETS.logoWhite} alt="DNA Originals" className={styles.logoImg} />
            </span>
          </a>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={openSearch}
              className={`${styles.actionLink} ${styles.hideOnMobile}`}
              aria-label="Search products"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D2_ASSETS.iconSearch} alt="" width={20} height={20} />
              <span>SEARCH</span>
            </button>
            <button
              type="button"
              onClick={openCart}
              className={styles.actionLink}
              aria-label={`Cart, ${cartCount} items`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={D2_ASSETS.iconCart} alt="" width={20} height={20} />
              <span className={styles.cartLabel}>
                CART{cartCount > 0 ? ` (${cartCount})` : ""}
              </span>
              {cartCount > 0 && (
                <span className={styles.cartDotMobile} aria-hidden="true">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className={styles.mobileRoot}>
            <motion.div
              className={styles.mobileBackdrop}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: MOTION_DURATIONS.fast }}
            />
            <motion.div
              ref={drawerRef}
              id="d2-mobile-drawer"
              className={styles.mobileMenu}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: MOTION_DURATIONS.drawer, ease: MOTION_EASE.standard }}
            >
              <div className={styles.mobileMenuHead}>
                <span className={styles.mobileMenuLabel}>DNA Originals</span>
                <button
                  type="button"
                  className={styles.mobileClose}
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  ×
                </button>
              </div>
              <nav className={styles.mobileNavLinks} aria-label="Mobile primary navigation">
                {D2_NAV_LINKS.map((item, i) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    className={styles.mobileNavLink}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: MOTION_DURATIONS.fast,
                      delay: i * 0.035,
                      ease: MOTION_EASE.standard,
                    }}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <button
                  type="button"
                  className={styles.mobileSearchBtn}
                  onClick={() => {
                    setMenuOpen(false);
                    openSearch();
                  }}
                >
                  Search Products
                </button>
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

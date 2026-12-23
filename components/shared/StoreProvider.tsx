"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CATALOG_BY_ID, type CatalogProduct } from "@/lib/catalog";

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  wishlist: string[];
  quickViewId: string | null;
  cartOpen: boolean;
  searchOpen: boolean;
  toast: string | null;
  isWishlisted: (id: string) => boolean;
  toggleWishlist: (id: string) => void;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToBag: (id: string, size?: string, quantity?: number, openDrawer?: boolean) => void;
  quickAddProduct: (product: CatalogProduct) => void;
  updateQty: (productId: string, size: string, delta: number) => void;
  removeItem: (productId: string, size: string) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = "dna-review:cart";
const WISHLIST_KEY = "dna-review:wishlist";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const hydrated = useRef(false);

  // Restore persisted cart + wishlist so state survives Design 01/02 switches & mobile iframe embeds.
  useEffect(() => {
    try {
      const savedCart = JSON.parse(sessionStorage.getItem(CART_KEY) ?? "[]");
      if (Array.isArray(savedCart)) setCart(savedCart);
      const savedWish = JSON.parse(sessionStorage.getItem(WISHLIST_KEY) ?? "[]");
      if (Array.isArray(savedWish)) setWishlist(savedWish);
    } catch {
      /* ignore */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    sessionStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!hydrated.current) return;
    sessionStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const openQuickView = useCallback((id: string) => {
    setSearchOpen(false);
    setCartOpen(false);
    setQuickViewId(id);
  }, []);

  const closeQuickView = useCallback(() => setQuickViewId(null), []);
  const openCart = useCallback(() => {
    setQuickViewId(null);
    setSearchOpen(false);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openSearch = useCallback(() => {
    setQuickViewId(null);
    setCartOpen(false);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  const addToBag = useCallback(
    (id: string, size = "M", quantity = 1, openDrawer = true) => {
      const prod = CATALOG_BY_ID[id];
      if (!prod) return;
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productId === id && i.size === size);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [...prev, { productId: id, size, quantity }];
      });
      showToast(`${prod.name} added to bag`);
      if (openDrawer) {
        setQuickViewId(null);
        setSearchOpen(false);
        setCartOpen(true);
      }
    },
    [showToast],
  );

  const quickAddProduct = useCallback(
    (product: CatalogProduct) => {
      if (product.requiresSize) {
        openQuickView(product.id);
      } else {
        addToBag(product.id, product.sizes[0] ?? "One Size", 1, false);
      }
    },
    [addToBag, openQuickView],
  );

  const updateQty = useCallback((productId: string, size: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size)),
    );
  }, []);

  const toggleWishlist = useCallback(
    (id: string) => {
      const prod = CATALOG_BY_ID[id];
      setWishlist((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
        if (prod) {
          showToast(exists ? `Removed ${prod.name} from saved` : `Saved ${prod.name}`);
        }
        return next;
      });
    },
    [showToast],
  );

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = CATALOG_BY_ID[item.productId];
        return sum + (p ? p.price * item.quantity : 0);
      }, 0),
    [cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      subtotal,
      wishlist,
      quickViewId,
      cartOpen,
      searchOpen,
      toast,
      isWishlisted,
      toggleWishlist,
      openQuickView,
      closeQuickView,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      addToBag,
      quickAddProduct,
      updateQty,
      removeItem,
      showToast,
    }),
    [
      cart,
      cartCount,
      subtotal,
      wishlist,
      quickViewId,
      cartOpen,
      searchOpen,
      toast,
      isWishlisted,
      toggleWishlist,
      openQuickView,
      closeQuickView,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      addToBag,
      quickAddProduct,
      updateQty,
      removeItem,
      showToast,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}

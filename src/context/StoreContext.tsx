"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  FREE_SHIPPING_THRESHOLD,
  PRODUCTS,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
  type Product,
  type PromoCode,
} from "@/data/products";

export type Theme = "dark" | "light";

export interface CartItem {
  key: string;
  productId: string;
  variantName: string;
  variantHex: string;
  quantity: number;
}

export interface ToastMessage {
  id: number;
  text: string;
  tone?: "default" | "success" | "error";
}

interface StoreContextValue {
  theme: Theme;
  toggleTheme: () => void;
  cart: CartItem[];
  wishlist: string[];
  promoCode: PromoCode | null;
  cartCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  addToCart: (product: Product, variantIndex?: number, quantity?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  toasts: ToastMessage[];
  dismissToast: (id: number) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const THEME_KEY = "cartflow-theme";
const CART_KEY = "cartflow-cart";
const WISHLIST_KEY = "cartflow-wishlist";

const themeListeners = new Set<() => void>();
const cartListeners = new Set<() => void>();
const wishlistListeners = new Set<() => void>();

let cachedCartRaw: string | null = null;
let cachedCartParsed: CartItem[] = [];

let cachedWishlistRaw: string | null = null;
let cachedWishlistParsed: string[] = [];

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
}

function writeTheme(next: Theme) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
  }
  try {
    window.localStorage.setItem(THEME_KEY, next);
  } catch {
    // ignore storage errors
  }
  themeListeners.forEach((cb) => cb());
}

function readCart(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  try {
    const raw = window.localStorage.getItem(CART_KEY);
    if (raw === cachedCartRaw) return cachedCartParsed;
    cachedCartRaw = raw;
    cachedCartParsed = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_CART;
    return cachedCartParsed;
  } catch {
    return EMPTY_CART;
  }
}

function writeCart(next: CartItem[]) {
  const serialized = JSON.stringify(next);
  cachedCartRaw = serialized;
  cachedCartParsed = next;
  try {
    window.localStorage.setItem(CART_KEY, serialized);
  } catch {
    // ignore storage errors
  }
  cartListeners.forEach((cb) => cb());
}

function subscribeCart(cb: () => void) {
  cartListeners.add(cb);
  return () => cartListeners.delete(cb);
}

function readWishlist(): string[] {
  if (typeof window === "undefined") return EMPTY_WISHLIST;
  try {
    const raw = window.localStorage.getItem(WISHLIST_KEY);
    if (raw === cachedWishlistRaw) return cachedWishlistParsed;
    cachedWishlistRaw = raw;
    cachedWishlistParsed = raw ? (JSON.parse(raw) as string[]) : EMPTY_WISHLIST;
    return cachedWishlistParsed;
  } catch {
    return EMPTY_WISHLIST;
  }
}

function writeWishlist(next: string[]) {
  const serialized = JSON.stringify(next);
  cachedWishlistRaw = serialized;
  cachedWishlistParsed = next;
  try {
    window.localStorage.setItem(WISHLIST_KEY, serialized);
  } catch {
    // ignore storage errors
  }
  wishlistListeners.forEach((cb) => cb());
}

function subscribeWishlist(cb: () => void) {
  wishlistListeners.add(cb);
  return () => wishlistListeners.delete(cb);
}

let toastCounter = 0;

export function StoreProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, readTheme, () => "dark");
  const cart = useSyncExternalStore<CartItem[]>(subscribeCart, readCart, () => EMPTY_CART);
  const wishlist = useSyncExternalStore<string[]>(
    subscribeWishlist,
    readWishlist,
    () => EMPTY_WISHLIST,
  );

  const [promoCode, setPromoCode] = useState<PromoCode | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage["tone"] = "default") => {
      toastCounter += 1;
      const id = toastCounter;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 2800);
    },
    [],
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleTheme = useCallback(() => {
    writeTheme(readTheme() === "dark" ? "light" : "dark");
  }, []);

  const addToCart = useCallback(
    (product: Product, variantIndex = 0, quantity = 1) => {
      if (!product.inStock) {
        pushToast(`${product.name} is currently out of stock.`, "error");
        return;
      }
      const variant = product.variants[variantIndex] ?? product.variants[0];
      const key = `${product.id}::${variant.name}`;
      const current = readCart();
      const existing = current.find((item) => item.key === key);
      const updated = existing
        ? current.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item,
          )
        : [
            ...current,
            {
              key,
              productId: product.id,
              variantName: variant.name,
              variantHex: variant.hex,
              quantity,
            },
          ];
      writeCart(updated);
      pushToast(`Added ${product.name} (${variant.name}) to cart`, "success");
    },
    [pushToast],
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    const current = readCart();
    const updated = current
      .map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(10, item.quantity + delta) }
          : item,
      )
      .filter((item) => item.quantity > 0);
    writeCart(updated);
  }, []);

  const removeFromCart = useCallback(
    (key: string) => {
      const updated = readCart().filter((item) => item.key !== key);
      writeCart(updated);
      pushToast("Removed item from cart");
    },
    [pushToast],
  );

  const clearCart = useCallback(() => {
    writeCart([]);
    setPromoCode(null);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const current = readWishlist();
      const exists = current.includes(productId);
      const updated = exists
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      writeWishlist(updated);
      const product = PRODUCTS.find((p) => p.id === productId);
      if (product) {
        pushToast(
          exists
            ? `Removed ${product.name} from saved items`
            : `Saved ${product.name} to wishlist`,
          exists ? "default" : "success",
        );
      }
    },
    [pushToast],
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const discount = useMemo(() => {
    if (!promoCode || promoCode.type !== "percent") return 0;
    if (promoCode.minSubtotal && subtotal < promoCode.minSubtotal) return 0;
    return Number(((subtotal * promoCode.value) / 100).toFixed(2));
  }, [promoCode, subtotal]);

  const shipping = useMemo(() => {
    if (subtotal === 0) return 0;
    if (promoCode?.type === "shipping") return 0;
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  }, [promoCode, subtotal]);

  const tax = useMemo(() => {
    const taxable = Math.max(0, subtotal - discount);
    return Number((taxable * TAX_RATE).toFixed(2));
  }, [subtotal, discount]);

  const total = useMemo(
    () => Number((Math.max(0, subtotal - discount) + shipping + tax).toFixed(2)),
    [subtotal, discount, shipping, tax],
  );

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const cleaned = rawCode.trim().toUpperCase();
      if (!cleaned) {
        return { ok: false, message: "Enter a promo code first." };
      }
      const match = PROMO_CODES.find((item) => item.code === cleaned);
      if (!match) {
        return {
          ok: false,
          message: "Invalid code. Try FLOW10, SAVE20, or FREESHIP.",
        };
      }
      if (match.minSubtotal && subtotal < match.minSubtotal) {
        return {
          ok: false,
          message: `${match.code} requires at least $${match.minSubtotal} in your cart.`,
        };
      }
      setPromoCode(match);
      pushToast(`Applied promo code ${match.code}`, "success");
      return { ok: true, message: `${match.code} applied: ${match.label}` };
    },
    [subtotal, pushToast],
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    pushToast("Promo code removed");
  }, [pushToast]);

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        cart,
        wishlist,
        promoCode,
        cartCount,
        subtotal,
        discount,
        shipping,
        tax,
        total,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        checkoutOpen,
        setCheckoutOpen,
        quickViewProduct,
        setQuickViewProduct,
        searchQuery,
        setSearchQuery,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        applyPromoCode,
        removePromoCode,
        toasts,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}

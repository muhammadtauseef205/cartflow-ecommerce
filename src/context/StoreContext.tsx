"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  PRODUCTS,
  type Product,
  type PromoCode,
} from "@/data/products";
import {
  clearServerCart,
  createOrderApi,
  fetchMyOrdersApi,
  fetchProductsFromApi,
  fetchServerCart,
  loginUser,
  logoutUser,
  refreshSession,
  registerUser,
  upsertServerCartItem,
  type ApiOrder,
  type AuthUser,
} from "@/lib/api";
import { calculateCartTotals, validatePromoCode } from "@/lib/pricing";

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
  products: Product[];
  authReady: boolean;
  user: AuthUser | null;
  isGuest: boolean;
  enterGuestMode: () => void;
  accessToken: string | null;
  orders: ApiOrder[];
  ordersLoading: boolean;
  ordersOpen: boolean;
  setOrdersOpen: (open: boolean) => void;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshOrders: () => Promise<void>;
  placeOrder: (input: {
    customerName: string;
    customerEmail: string;
    shippingCity: string;
    shippingAddress: string;
  }) => Promise<ApiOrder>;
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
const SESSION_HINT_KEY = "cartflow-has-session";
const GUEST_MODE_KEY = "cartflow-guest-mode";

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

  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<ApiOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);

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
      }, 3000);
    },
    [],
  );

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const hydrateUserData = useCallback(
    async (token: string, currentCatalog: Product[]) => {
      try {
        const [serverCart, serverOrders] = await Promise.all([
          fetchServerCart(token),
          fetchMyOrdersApi(token),
        ]);
        setOrders(serverOrders.items);

        if (serverCart.items.length > 0) {
          const mapped: CartItem[] = serverCart.items.map((item) => {
            const matched = currentCatalog.find((p) => p.id === item.productId);
            const variant = matched?.variants.find(
              (v) => v.name === item.variantName,
            );
            return {
              key: `${item.productId}::${item.variantName}`,
              productId: item.productId,
              variantName: item.variantName,
              variantHex: variant?.hex ?? matched?.variants[0]?.hex ?? "#6366f1",
              quantity: item.quantity,
            };
          });
          writeCart(mapped);
        }
      } catch {
        // Keep local state if sync fails
      }
    },
    [],
  );

  useEffect(() => {
    let active = true;

    async function boot() {
      let catalog = PRODUCTS;
      try {
        const liveProducts = await fetchProductsFromApi();
        if (active && liveProducts.length > 0) {
          catalog = liveProducts;
          setProducts(liveProducts);
        }
      } catch {
        // Use fallback catalog if offline
      }

      let restored = false;
      try {
        const hasSessionHint =
          window.localStorage.getItem(SESSION_HINT_KEY) === "1";
        if (hasSessionHint) {
          const session = await refreshSession();
          if (active) {
            restored = true;
            setUser(session.user);
            setAccessToken(session.accessToken);
            setIsGuest(false);
            await hydrateUserData(session.accessToken, catalog);
          }
        }
      } catch {
        window.localStorage.removeItem(SESSION_HINT_KEY);
      }

      if (active && !restored) {
        try {
          if (window.sessionStorage.getItem(GUEST_MODE_KEY) === "1") {
            setIsGuest(true);
          }
        } catch {
          // ignore storage errors
        }
      }

      if (active) {
        setAuthReady(true);
      }
    }

    void boot();
    return () => {
      active = false;
    };
  }, [hydrateUserData]);

  const enterGuestMode = useCallback(() => {
    try {
      window.sessionStorage.setItem(GUEST_MODE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setIsGuest(true);
  }, []);

  const signIn = useCallback(
    async (email: string, password: string) => {
      const session = await loginUser({ email, password });
      setUser(session.user);
      setAccessToken(session.accessToken);
      setIsGuest(false);
      try {
        window.localStorage.setItem(SESSION_HINT_KEY, "1");
        window.sessionStorage.removeItem(GUEST_MODE_KEY);
      } catch {
        // ignore storage errors
      }
      await hydrateUserData(session.accessToken, products);
      pushToast(`Welcome back, ${session.user.name}`, "success");
    },
    [hydrateUserData, products, pushToast],
  );

  const signUp = useCallback(
    async (name: string, email: string, password: string) => {
      const session = await registerUser({ name, email, password });
      setUser(session.user);
      setAccessToken(session.accessToken);
      setIsGuest(false);
      try {
        window.localStorage.setItem(SESSION_HINT_KEY, "1");
        window.sessionStorage.removeItem(GUEST_MODE_KEY);
      } catch {
        // ignore storage errors
      }
      setOrders([]);
      pushToast(`Welcome to CartFlow, ${session.user.name}!`, "success");
    },
    [pushToast],
  );

  const signOut = useCallback(async () => {
    try {
      await logoutUser();
    } catch {
      // Clear local session even if cookie already expired
    }
    try {
      window.localStorage.removeItem(SESSION_HINT_KEY);
      window.sessionStorage.removeItem(GUEST_MODE_KEY);
    } catch {
      // ignore storage errors
    }
    setUser(null);
    setAccessToken(null);
    setIsGuest(false);
    setOrders([]);
    pushToast("You have been signed out");
  }, [pushToast]);

  const refreshOrders = useCallback(async () => {
    if (!accessToken) return;
    setOrdersLoading(true);
    try {
      const res = await fetchMyOrdersApi(accessToken);
      setOrders(res.items);
    } catch {
      pushToast("Could not load order history", "error");
    } finally {
      setOrdersLoading(false);
    }
  }, [accessToken, pushToast]);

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
      const nextQty = existing
        ? Math.min(10, existing.quantity + quantity)
        : quantity;
      const updated = existing
        ? current.map((item) =>
            item.key === key ? { ...item, quantity: nextQty } : item,
          )
        : [
            ...current,
            {
              key,
              productId: product.id,
              variantName: variant.name,
              variantHex: variant.hex,
              quantity: nextQty,
            },
          ];
      writeCart(updated);
      if (accessToken) {
        void upsertServerCartItem(accessToken, {
          productId: product.id,
          variantName: variant.name,
          quantity: nextQty,
        }).catch(() => {});
      }
      pushToast(`Added ${product.name} (${variant.name}) to cart`, "success");
    },
    [accessToken, pushToast],
  );

  const updateQuantity = useCallback(
    (key: string, delta: number) => {
      const current = readCart();
      const target = current.find((item) => item.key === key);
      const nextQty = target
        ? Math.min(10, Math.max(0, target.quantity + delta))
        : 0;
      const updated = current
        .map((item) =>
          item.key === key ? { ...item, quantity: nextQty } : item,
        )
        .filter((item) => item.quantity > 0);
      writeCart(updated);
      if (accessToken && target) {
        void upsertServerCartItem(accessToken, {
          productId: target.productId,
          variantName: target.variantName,
          quantity: nextQty,
        }).catch(() => {});
      }
    },
    [accessToken],
  );

  const removeFromCart = useCallback(
    (key: string) => {
      const target = readCart().find((item) => item.key === key);
      const updated = readCart().filter((item) => item.key !== key);
      writeCart(updated);
      if (accessToken && target) {
        void upsertServerCartItem(accessToken, {
          productId: target.productId,
          variantName: target.variantName,
          quantity: 0,
        }).catch(() => {});
      }
      pushToast("Removed item from cart");
    },
    [accessToken, pushToast],
  );

  const clearCart = useCallback(() => {
    writeCart([]);
    setPromoCode(null);
    if (accessToken) {
      void clearServerCart(accessToken).catch(() => {});
    }
  }, [accessToken]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const current = readWishlist();
      const exists = current.includes(productId);
      const updated = exists
        ? current.filter((id) => id !== productId)
        : [...current, productId];
      writeWishlist(updated);
      const product = products.find((p) => p.id === productId);
      if (product) {
        pushToast(
          exists
            ? `Removed ${product.name} from saved items`
            : `Saved ${product.name} to wishlist`,
          exists ? "default" : "success",
        );
      }
    },
    [products, pushToast],
  );

  const {
    itemCount: cartCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
  } = useMemo(
    () => calculateCartTotals(cart, products, promoCode),
    [cart, products, promoCode],
  );

  const applyPromoCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const result = validatePromoCode(rawCode, subtotal);
      if (!result.ok || !result.promo) {
        return { ok: false, message: result.message };
      }
      setPromoCode(result.promo);
      pushToast(`Applied promo code ${result.promo.code}`, "success");
      return { ok: true, message: result.message };
    },
    [subtotal, pushToast],
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    pushToast("Promo code removed");
  }, [pushToast]);

  const placeOrder = useCallback(
    async (input: {
      customerName: string;
      customerEmail: string;
      shippingCity: string;
      shippingAddress: string;
    }) => {
      const order = await createOrderApi(
        {
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          shippingCity: input.shippingCity,
          shippingAddress: input.shippingAddress,
          promoCode: promoCode?.code,
          items: cart.map((item) => ({
            productId: item.productId,
            variantName: item.variantName,
            quantity: item.quantity,
          })),
        },
        accessToken,
      );

      writeCart([]);
      setPromoCode(null);
      if (accessToken) {
        setOrders((prev) => [order, ...prev]);
      }
      pushToast(`Order #${order.orderNumber} confirmed!`, "success");
      return order;
    },
    [accessToken, cart, promoCode, pushToast],
  );

  return (
    <StoreContext.Provider
      value={{
        theme,
        toggleTheme,
        products,
        authReady,
        user,
        isGuest,
        enterGuestMode,
        accessToken,
        orders,
        ordersLoading,
        ordersOpen,
        setOrdersOpen,
        signIn,
        signUp,
        signOut,
        refreshOrders,
        placeOrder,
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

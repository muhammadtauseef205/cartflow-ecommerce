"use client";

import Link from "next/link";
import {
  Heart,
  Moon,
  Package,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function Navbar() {
  const {
    theme,
    toggleTheme,
    user,
    orders,
    setOrdersOpen,
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    searchQuery,
    setSearchQuery,
  } = useStore();

  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-xl dark:border-zinc-800/80 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 text-base font-semibold tracking-tight text-zinc-950 dark:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-xs font-bold text-white shadow-sm">
            CF
          </span>
          <span>CartFlow</span>
        </a>

        {/* Quick Search */}
        <div className="relative hidden max-w-md flex-1 md:block">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search headphones, keyboards, docks..."
            aria-label="Search products"
            className="w-full rounded-full border border-zinc-200 bg-zinc-100/70 py-2 pr-9 pl-10 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-indigo-500 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:focus:border-indigo-400 dark:focus:bg-zinc-900"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <button
              type="button"
              onClick={() => setOrdersOpen(true)}
              aria-label="Open account and order history"
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <Package className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">
                {user.name.split(" ")[0]} ({orders.length})
              </span>
            </button>
          ) : (
            <Link
              href="/login"
              aria-label="Log in"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Log In</span>
            </Link>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            aria-label={`Open wishlist (${wishlist.length} items)`}
            className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition-colors hover:border-rose-500/50 hover:text-rose-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-rose-400/50 dark:hover:text-rose-400"
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-rose-500 px-1 font-mono text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Open cart (${cartCount} items)`}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-zinc-950 px-4 text-sm font-medium text-white shadow-sm transition-all hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400 dark:hover:text-zinc-950"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1.5 font-mono text-[11px] font-bold text-white dark:bg-zinc-950 dark:text-white">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

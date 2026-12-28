"use client";

import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductArtwork } from "@/components/ProductArtwork";

export function WishlistDrawer() {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setCartOpen,
  } = useStore();

  if (!wishlistOpen) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist Items"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={() => setWishlistOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-rose-500" />
            <h2 className="text-base font-semibold text-zinc-950 dark:text-white">
              Saved Items ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setWishlistOpen(false)}
            aria-label="Close wishlist"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
                <Heart className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                No saved items yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Tap the heart icon on any product to bookmark it for later.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {savedProducts.map((product) => (
                <li
                  key={product.id}
                  className="flex gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <ProductArtwork
                    kind={product.artwork}
                    accentHex={product.variants[0].hex}
                    className="h-20 w-20 shrink-0 rounded-xl"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                          {product.name}
                        </p>
                        <p className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                          ${product.price}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from saved`}
                        className="cursor-pointer text-zinc-400 hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={!product.inStock}
                      onClick={() => {
                        addToCart(product, 0, 1);
                        setWishlistOpen(false);
                        setCartOpen(true);
                      }}
                      className={`mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                        product.inStock
                          ? "cursor-pointer bg-zinc-950 text-white hover:bg-indigo-600 dark:bg-zinc-100 dark:text-zinc-950"
                          : "cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-zinc-800"
                      }`}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{product.inStock ? "Move to Cart" : "Out of Stock"}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

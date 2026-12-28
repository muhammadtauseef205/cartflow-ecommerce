"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductArtwork } from "@/components/ProductArtwork";
import type { Product } from "@/data/products";

function QuickViewContent({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();
  const isSaved = wishlist.includes(product.id);
  const activeVariant = product.variants[variantIdx] ?? product.variants[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
          <div className="md:col-span-5">
            <ProductArtwork
              kind={product.artwork}
              accentHex={activeVariant.hex}
              className="h-60 w-full md:h-full md:min-h-[280px]"
            />
          </div>

          <div className="md:col-span-7">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {product.category}
              </span>
              <span className="text-zinc-300 dark:text-zinc-700">•</span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewCount} reviews)
              </span>
            </div>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-mono text-2xl font-bold text-zinc-950 dark:text-white">
                ${product.price}
              </span>
              {product.compareAtPrice && (
                <span className="font-mono text-sm text-zinc-400 line-through">
                  ${product.compareAtPrice}
                </span>
              )}
              <span
                className={`ml-auto inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  product.inStock
                    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-300"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {product.description}
            </p>

            {/* Finish Selector */}
            <div className="mt-5">
              <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Finish:{" "}
                <span className="font-semibold text-zinc-950 dark:text-white">
                  {activeVariant.name}
                </span>
              </p>
              <div className="mt-2 flex items-center gap-2">
                {product.variants.map((variant, idx) => (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    aria-label={variant.name}
                    className={`h-7 w-7 cursor-pointer rounded-full border-2 transition-transform ${
                      idx === variantIdx
                        ? "scale-110 border-indigo-600 ring-2 ring-indigo-500/30 dark:border-indigo-400"
                        : "border-zinc-300 dark:border-zinc-700"
                    }`}
                    style={{ backgroundColor: variant.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Specs Grid */}
            <dl className="mt-5 grid grid-cols-2 gap-2.5 rounded-2xl border border-zinc-200/80 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70">
              {product.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 text-xs font-medium text-zinc-900 dark:text-zinc-200">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Quantity + Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={!product.inStock}
                onClick={() => {
                  addToCart(product, variantIdx, quantity);
                  onClose();
                  setCartOpen(true);
                }}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                  product.inStock
                    ? "cursor-pointer bg-indigo-600 text-white hover:bg-indigo-500"
                    : "cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-zinc-800"
                }`}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {product.inStock
                    ? `Add to Cart · $${product.price * quantity}`
                    : "Out of Stock"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                  isSaved
                    ? "border-rose-500 bg-rose-500 text-white"
                    : "border-zinc-200 bg-white text-zinc-600 hover:text-rose-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductQuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;

  return (
    <QuickViewContent
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
    />
  );
}

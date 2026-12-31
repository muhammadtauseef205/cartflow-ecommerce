"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  Heart,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import {
  PRODUCT_CATEGORIES,
  type Product,
  type ProductCategory,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductArtwork } from "@/components/ProductArtwork";

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "savings";
type PriceRange = "all" | "under-100" | "100-250" | "over-250";

function ProductCard({ product }: { product: Product }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const isSaved = wishlist.includes(product.id);
  const activeVariant = product.variants[variantIdx] ?? product.variants[0];
  const savingsPct = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100,
      )
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-4 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-zinc-900/[0.06] dark:border-zinc-800/90 dark:bg-zinc-900/75 dark:hover:border-indigo-400/40">
      {/* Artwork Stage */}
      <div className="relative">
        <ProductArtwork
          kind={product.artwork}
          accentHex={activeVariant.hex}
          className="h-48 w-full"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-zinc-950/85 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md dark:bg-white/90 dark:text-zinc-950">
              {product.badge}
            </span>
          )}
          {savingsPct > 0 && (
            <span className="rounded-full bg-emerald-500/90 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
              -{savingsPct}%
            </span>
          )}
          {!product.inStock && (
            <span className="rounded-full bg-rose-500/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              Out of Stock
            </span>
          )}
        </div>

        {/* Wishlist & Quick View */}
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-colors ${
              isSaved
                ? "border-rose-500 bg-rose-500 text-white"
                : "border-zinc-200/80 bg-white/90 text-zinc-600 hover:text-rose-500 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200/80 bg-white/90 text-zinc-600 backdrop-blur-md transition-colors hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900/90 dark:text-zinc-300 dark:hover:text-indigo-300"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-mono text-[11px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-zinc-600 dark:text-zinc-400">
            <Star
              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
            {product.rating.toFixed(1)}
            <span className="text-zinc-400 dark:text-zinc-500">
              ({product.reviewCount})
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          className="mt-1.5 cursor-pointer text-left text-base font-semibold tracking-tight text-zinc-950 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
        >
          {product.name}
        </button>

        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
          {product.tagline}
        </p>

        {/* Swatches + Price + Add Button */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {product.variants.map((variant, idx) => (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  aria-label={`${product.name} in ${variant.name}`}
                  title={variant.name}
                  className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-transform ${
                    idx === variantIdx
                      ? "scale-110 border-indigo-600 dark:border-indigo-400"
                      : "border-zinc-300 dark:border-zinc-700"
                  }`}
                  style={{ backgroundColor: variant.hex }}
                />
              ))}
            </div>

            <div className="flex items-baseline gap-1.5">
              <span className="font-mono text-base font-bold text-zinc-950 dark:text-white">
                ${product.price}
              </span>
              {product.compareAtPrice && (
                <span className="font-mono text-xs text-zinc-400 line-through">
                  ${product.compareAtPrice}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => addToCart(product, variantIdx, 1)}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
              product.inStock
                ? "cursor-pointer bg-zinc-950 text-white hover:bg-indigo-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-indigo-400"
                : "cursor-not-allowed bg-zinc-200 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-500"
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{product.inStock ? "Add to Cart" : "Restocking Soon"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductCatalog() {
  const { products, searchQuery, setSearchQuery, wishlist } = useStore();
  const [category, setCategory] = useState<ProductCategory>("All");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (category !== "All" && product.category !== category) return false;
      if (inStockOnly && !product.inStock) return false;
      if (savedOnly && !wishlist.includes(product.id)) return false;

      if (priceRange === "under-100" && product.price >= 100) return false;
      if (
        priceRange === "100-250" &&
        (product.price < 100 || product.price > 250)
      ) {
        return false;
      }
      if (priceRange === "over-250" && product.price <= 250) return false;

      if (query) {
        const haystack = [
          product.name,
          product.tagline,
          product.category,
          ...product.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "savings") {
      sorted.sort((a, b) => {
        const sa = a.compareAtPrice ? a.compareAtPrice - a.price : 0;
        const sb = b.compareAtPrice ? b.compareAtPrice - b.price : 0;
        return sb - sa;
      });
    }
    return sorted;
  }, [category, inStockOnly, products, savedOnly, priceRange, searchQuery, sortBy, wishlist]);

  const hasActiveFilters =
    category !== "All" ||
    priceRange !== "all" ||
    inStockOnly ||
    savedOnly ||
    searchQuery.trim().length > 0;

  function resetAllFilters() {
    setCategory("All");
    setPriceRange("all");
    setInStockOnly(false);
    setSavedOnly(false);
    setSearchQuery("");
    setSortBy("featured");
  }

  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Catalog
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            Explore Hardware
          </h2>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal
            className="h-4 w-4 text-zinc-400"
            aria-hidden="true"
          />
          <label htmlFor="catalog-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 sm:text-sm"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="savings">Biggest Savings</option>
          </select>
        </div>
      </div>

      {/* Mobile Search */}
      <div className="relative mt-5 md:hidden">
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pr-9 pl-10 text-sm text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {PRODUCT_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          const count =
            cat === "All"
              ? products.length
              : products.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all sm:text-sm ${
                isActive
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-indigo-400/60 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`font-mono text-[11px] ${
                  isActive ? "text-indigo-100" : "text-zinc-400"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary Filters Bar (Price + In Stock + Saved) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "All Prices" },
              { id: "under-100", label: "Under $100" },
              { id: "100-250", label: "$100 – $250" },
              { id: "over-250", label: "$250+" },
            ] as const
          ).map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setPriceRange(range.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                priceRange === range.id
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800"
              }`}
            >
              {range.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setInStockOnly((prev) => !prev)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              inStockOnly
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            In Stock Only
          </button>

          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              savedOnly
                ? "border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300"
                : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            Saved ({wishlist.length})
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-mono">
            Showing {filteredProducts.length} of {products.length}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="cursor-pointer font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-zinc-300 bg-white p-12 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
          <p className="text-base font-semibold text-zinc-900 dark:text-white">
            No matching products found
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Try clearing your search or broadening the price and category filters.
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-5 inline-flex cursor-pointer items-center rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

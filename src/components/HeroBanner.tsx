"use client";

import { useState } from "react";
import {
  ArrowRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductArtwork } from "@/components/ProductArtwork";

export function HeroBanner() {
  const flagship = PRODUCTS[0];
  const [selectedVariant, setSelectedVariant] = useState(0);
  const { addToCart, setCartOpen, setQuickViewProduct } = useStore();
  const activeVariant = flagship.variants[selectedVariant] ?? flagship.variants[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-indigo-50/60 via-white to-zinc-50 pt-10 pb-14 dark:border-zinc-800/80 dark:from-indigo-950/25 dark:via-zinc-950 dark:to-zinc-950 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-400/30 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Spring Hardware Collection · Live Storefront Demo</span>
            </div>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              Precision gear for{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-indigo-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-sky-300 dark:to-indigo-300">
                modern workspaces.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Curated acoustics, CNC-machined mechanical keyboards, and single-cable
              desktop power—engineered for focus and built to last.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500"
              >
                <span>Shop Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setQuickViewProduct(flagship)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-indigo-500/50 hover:text-indigo-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-400/50 dark:hover:text-indigo-300"
              >
                <span>Inspect Flagship</span>
              </button>
            </div>

            {/* Trust & Promo Strip */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Truck, label: "Free Shipping $150+" },
                { icon: ShieldCheck, label: "2-Year Warranty" },
                { icon: RotateCcw, label: "30-Day Returns" },
                { icon: Tag, label: "Use FLOW10 / SAVE20" },
              ].map((perk) => (
                <div
                  key={perk.label}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-white/80 px-3 py-2.5 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300"
                >
                  <perk.icon
                    className="h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                    aria-hidden="true"
                  />
                  <span className="truncate">{perk.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Flagship Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="group rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-xl shadow-zinc-900/[0.05] dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/40 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-indigo-600/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">
                  FLAGSHIP RELEASE
                </span>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Save $70
                </span>
              </div>

              <ProductArtwork
                kind={flagship.artwork}
                accentHex={activeVariant.hex}
                className="h-52 w-full sm:h-56"
              />

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-950 dark:text-white">
                    {flagship.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {activeVariant.name} · {flagship.tagline}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-lg font-bold text-zinc-950 dark:text-white">
                    ${flagship.price}
                  </p>
                  <p className="font-mono text-xs text-zinc-400 line-through">
                    ${flagship.compareAtPrice}
                  </p>
                </div>
              </div>

              {/* Live Finish Selector + Add */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  {flagship.variants.map((variant, idx) => (
                    <button
                      key={variant.name}
                      type="button"
                      onClick={() => setSelectedVariant(idx)}
                      aria-label={`Select ${variant.name} finish`}
                      title={variant.name}
                      className={`h-6 w-6 cursor-pointer rounded-full border-2 transition-transform ${
                        idx === selectedVariant
                          ? "scale-110 border-indigo-600 ring-2 ring-indigo-500/30 dark:border-indigo-400"
                          : "border-zinc-300 dark:border-zinc-700"
                      }`}
                      style={{ backgroundColor: variant.hex }}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(flagship, selectedVariant, 1);
                    setCartOpen(true);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
                >
                  <span>Add to Cart</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

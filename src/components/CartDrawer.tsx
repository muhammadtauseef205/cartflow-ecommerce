"use client";

import { useState } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductArtwork } from "@/components/ProductArtwork";

export function CartDrawer() {
  const {
    products,
    cart,
    cartOpen,
    setCartOpen,
    setCheckoutOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  if (!cartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal,
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100),
  );

  function handleApply(codeToTry: string) {
    const res = applyPromoCode(codeToTry);
    setPromoFeedback(res);
    if (res.ok) setCodeInput("");
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={() => setCartOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-semibold text-zinc-950 dark:text-white">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {cart.length > 0 && (
          <div className="border-b border-zinc-200/80 bg-zinc-50 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <Truck className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              {shipping === 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Unlocked Free Express Shipping!
                </span>
              ) : (
                <span>
                  Add{" "}
                  <strong className="font-mono text-zinc-950 dark:text-white">
                    ${remainingForFreeShipping.toFixed(0)}
                  </strong>{" "}
                  more for Free Express Shipping
                </span>
              )}
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-300"
                style={{ width: `${shipping === 0 ? 100 : progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Line Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-zinc-900 dark:text-white">
                Your cart is empty
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Add precision audio, keyboards, or workspace gear to try out
                promo codes and instant checkout.
              </p>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="mt-5 cursor-pointer rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;

                return (
                  <li
                    key={item.key}
                    className="flex gap-3.5 rounded-2xl border border-zinc-200/90 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-900/60"
                  >
                    <ProductArtwork
                      kind={product.artwork}
                      accentHex={item.variantHex}
                      className="h-20 w-20 shrink-0 rounded-xl"
                    />

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">
                            {product.name}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                            <span
                              className="inline-block h-2.5 w-2.5 rounded-full border border-zinc-300 dark:border-zinc-700"
                              style={{ backgroundColor: item.variantHex }}
                            />
                            <span className="truncate">{item.variantName}</span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Remove ${product.name}`}
                          className="cursor-pointer text-zinc-400 hover:text-rose-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center font-mono text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="font-mono text-sm font-bold text-zinc-950 dark:text-white">
                          ${(product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Promo Codes + Totals + Checkout CTA */}
        {cart.length > 0 && (
          <div className="border-t border-zinc-200 bg-zinc-50/90 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900/80">
            {/* Promo Code Form */}
            <div className="mb-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Promo code (e.g. FLOW10)"
                    aria-label="Promo code"
                    className="w-full rounded-xl border border-zinc-200 bg-white py-2 pr-3 pl-8 font-mono text-xs uppercase text-zinc-900 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleApply(codeInput)}
                  className="cursor-pointer rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-indigo-400"
                >
                  Apply
                </button>
              </div>

              {/* 1-Click Demo Promo Chips */}
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] text-zinc-500">Try:</span>
                {PROMO_CODES.map((demo) => (
                  <button
                    key={demo.code}
                    type="button"
                    onClick={() => handleApply(demo.code)}
                    className="cursor-pointer rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 hover:bg-indigo-500/20 dark:text-indigo-300"
                  >
                    {demo.code}
                  </button>
                ))}
                {promoCode && (
                  <button
                    type="button"
                    onClick={() => {
                      removePromoCode();
                      setPromoFeedback(null);
                    }}
                    className="ml-auto cursor-pointer text-[10px] font-medium text-rose-500 hover:underline"
                  >
                    Remove {promoCode.code}
                  </button>
                )}
              </div>

              {promoFeedback && (
                <p
                  className={`mt-1.5 text-[11px] font-medium ${
                    promoFeedback.ok
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-rose-500"
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
            </div>

            {/* Summary Lines */}
            <dl className="space-y-1.5 border-t border-zinc-200/80 pt-3 text-xs dark:border-zinc-800">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <dt>Subtotal</dt>
                <dd className="font-mono">${subtotal.toFixed(2)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <dt>Discount ({promoCode?.code})</dt>
                  <dd className="font-mono">-${discount.toFixed(2)}</dd>
                </div>
              )}
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <dt>Shipping</dt>
                <dd className="font-mono">
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </dd>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <dt>Est. Tax (8%)</dt>
                <dd className="font-mono">${tax.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-zinc-200/80 pt-2 text-sm font-bold text-zinc-950 dark:border-zinc-800 dark:text-white">
                <dt>Total</dt>
                <dd className="font-mono">${total.toFixed(2)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:bg-indigo-500"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

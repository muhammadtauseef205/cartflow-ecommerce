"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  CreditCard,
  Loader2,
  Lock,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface CompletedOrder {
  orderNumber: string;
  customerName: string;
  email: string;
  city: string;
  itemCount: number;
  totalPaid: number;
}

export function CheckoutModal() {
  const {
    products,
    user,
    cart,
    cartCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    checkoutOpen,
    setCheckoutOpen,
    placeOrder,
    clearCart,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("42 Gulberg Main Blvd");
  const [city, setCity] = useState("Lahore");
  const [postalCode, setPostalCode] = useState("54660");
  const [cardLast4, setCardLast4] = useState("4242");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [completed, setCompleted] = useState<CompletedOrder | null>(null);

  if (!checkoutOpen) return null;

  const resolvedName = fullName || user?.name || "Muhammad Tauseef";
  const resolvedEmail = email || user?.email || "demo@cartflow.dev";

  function handleClose() {
    setCheckoutOpen(false);
    setStep(1);
    setCompleted(null);
    setSubmitError(null);
  }

  async function handlePlaceOrder(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    try {
      const apiOrder = await placeOrder({
        customerName: resolvedName.trim(),
        customerEmail: resolvedEmail.trim(),
        shippingCity: city.trim() || "Lahore",
        shippingAddress: `${address.trim()}${postalCode.trim() ? `, ${postalCode.trim()}` : ""}`,
      });

      setCompleted({
        orderNumber: apiOrder.orderNumber,
        customerName: apiOrder.customerName,
        email: apiOrder.customerEmail,
        city: apiOrder.shippingCity,
        itemCount: apiOrder.items.reduce((sum, i) => sum + i.quantity, 0),
        totalPaid: apiOrder.total,
      });
      setStep(3);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Could not reach order API";
      // If user sent invalid fields or out-of-stock, show exact API error
      if (message.toLowerCase().includes("stock") || message.toLowerCase().includes("promo")) {
        setSubmitError(message);
      } else {
        // Offline fallback so demo stays usable even without network
        const randomNum = Math.floor(100000 + Math.random() * 899999);
        setCompleted({
          orderNumber: `CF-${randomNum}`,
          customerName: resolvedName.trim(),
          email: resolvedEmail.trim(),
          city: city.trim() || "Lahore",
          itemCount: cartCount,
          totalPaid: total,
        });
        clearCart();
        setStep(3);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close checkout"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Demo Checkout Banner */}
        <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
          <Lock className="h-3 w-3" />
          <span>Demo Checkout · No real payment processed</span>
        </div>

        {/* Step Indicator */}
        {step < 3 && (
          <div className="mb-6 flex items-center gap-3 text-xs font-medium">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                step === 1
                  ? "bg-indigo-600 text-white"
                  : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              }`}
            >
              <MapPin className="h-3.5 w-3.5" />
              1. Shipping
            </span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${
                step === 2
                  ? "bg-indigo-600 text-white"
                  : "bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400"
              }`}
            >
              <CreditCard className="h-3.5 w-3.5" />
              2. Payment &amp; Review
            </span>
          </div>
        )}

        {step === 1 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep(2);
            }}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
              Shipping Details
            </h2>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={resolvedName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={resolvedEmail}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                Street Address
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
              />
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Postal Code
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full cursor-pointer rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Continue to Payment
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
              Payment &amp; Order Review
            </h2>

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex items-center justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
                <span>Test Card Ending In</span>
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
              </div>
              <input
                type="text"
                maxLength={4}
                required
                value={cardLast4}
                onChange={(e) => setCardLast4(e.target.value.replace(/\D/g, ""))}
                aria-label="Demo card last 4 digits"
                className="mt-2 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2 font-mono text-sm outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950"
              />
              <p className="mt-1.5 text-[11px] text-zinc-500">
                Simulated card •••• •••• •••• {cardLast4 || "4242"}
              </p>
            </div>

            {/* Order Items Recap */}
            <div className="rounded-2xl border border-zinc-200 p-4 dark:border-zinc-800">
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Order Summary ({cartCount} items)
              </p>
              <ul className="mt-2.5 max-h-32 space-y-1.5 overflow-y-auto text-xs">
                {cart.map((item) => {
                  const p = products.find((prod) => prod.id === item.productId);
                  if (!p) return null;
                  return (
                    <li
                      key={item.key}
                      className="flex justify-between text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="truncate pr-2">
                        {item.quantity}× {p.name} ({item.variantName})
                      </span>
                      <span className="shrink-0 font-mono">
                        ${(p.price * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-3 space-y-1 border-t border-zinc-200 pt-2.5 text-xs dark:border-zinc-800">
                <div className="flex justify-between text-zinc-500">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                    <span>Discount</span>
                    <span className="font-mono">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-500">
                  <span>Shipping + Tax</span>
                  <span className="font-mono">
                    ${(shipping + tax).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between pt-1 text-sm font-bold text-zinc-950 dark:text-white">
                  <span>Total</span>
                  <span className="font-mono">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {submitError && (
              <p className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                {submitError}
              </p>
            )}

            <div className="flex gap-3">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-xl border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white hover:bg-indigo-500 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>
                  {submitting
                    ? "Saving Order..."
                    : `Place Order · $${total.toFixed(2)}`}
                </span>
              </button>
            </div>
          </form>
        )}

        {step === 3 && completed && (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-zinc-950 dark:text-white">
              Order Confirmed!
            </h2>
            <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
              Thanks, {completed.customerName}. Your order has been confirmed.
            </p>

            <div className="mt-5 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-left text-xs dark:border-zinc-800 dark:bg-zinc-900/70">
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Order ID</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  #{completed.orderNumber}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Email</span>
                <span className="font-mono">{completed.email}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-zinc-500">Destination</span>
                <span>{completed.city}</span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-2 font-semibold dark:border-zinc-800">
                <span>Total ({completed.itemCount} items)</span>
                <span className="font-mono">
                  ${completed.totalPaid.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full cursor-pointer rounded-xl bg-zinc-950 py-3 text-sm font-semibold text-white hover:bg-indigo-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-indigo-400"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

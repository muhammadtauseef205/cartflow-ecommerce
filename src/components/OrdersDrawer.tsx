"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, LogOut, Package, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function OrdersDrawer() {
  const router = useRouter();
  const {
    user,
    orders,
    ordersLoading,
    ordersOpen,
    setOrdersOpen,
    refreshOrders,
    signOut,
  } = useStore();

  useEffect(() => {
    if (ordersOpen && user) {
      void refreshOrders();
    }
  }, [ordersOpen, user, refreshOrders]);

  if (!ordersOpen || !user) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order History"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={() => setOrdersOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div>
            <div className="flex items-center gap-2">
              <Package className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-base font-semibold text-zinc-950 dark:text-white">
                Your Orders
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              {user.name} · {user.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOrdersOpen(false)}
            aria-label="Close orders"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {ordersLoading ? (
            <div className="flex h-40 items-center justify-center text-zinc-500">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Package className="h-8 w-8 text-zinc-400" />
              <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-white">
                No orders placed yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-zinc-500 dark:text-zinc-400">
                Your completed orders and receipts will appear here.
              </p>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-2xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      #{order.orderNumber}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      {order.status}
                    </span>
                  </div>

                  <p className="mt-1 text-[11px] text-zinc-500">
                    {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                    {order.shippingCity}
                    {order.promoCode ? ` · Promo ${order.promoCode}` : ""}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-t border-zinc-200/80 pt-2 text-xs dark:border-zinc-800">
                    {order.items.map((item) => (
                      <li
                        key={item.id}
                        className="flex justify-between text-zinc-700 dark:text-zinc-300"
                      >
                        <span className="truncate pr-2">
                          {item.quantity}× {item.productName}
                        </span>
                        <span className="shrink-0 font-mono">
                          ${item.lineTotal.toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2.5 flex justify-between border-t border-zinc-200/80 pt-2 text-xs font-bold text-zinc-950 dark:border-zinc-800 dark:text-white">
                    <span>Total Paid</span>
                    <span className="font-mono">${order.total.toFixed(2)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
          <button
            type="button"
            onClick={async () => {
              setOrdersOpen(false);
              await signOut();
              router.replace("/login");
            }}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-xs font-semibold text-zinc-700 hover:border-rose-500/40 hover:text-rose-600 dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-rose-400"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}

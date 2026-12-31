"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { Navbar } from "@/components/Navbar";
import { OrdersDrawer } from "@/components/OrdersDrawer";
import { ProductCatalog } from "@/components/ProductCatalog";
import { ProductQuickViewModal } from "@/components/ProductQuickViewModal";
import { ToastStack } from "@/components/ToastStack";
import { WishlistDrawer } from "@/components/WishlistDrawer";
import { useStore } from "@/context/StoreContext";

export function StorefrontShell() {
  const router = useRouter();
  const { authReady, user, isGuest } = useStore();

  useEffect(() => {
    if (authReady && !user && !isGuest) {
      router.replace("/login");
    }
  }, [authReady, user, isGuest, router]);

  if (!authReady || (!user && !isGuest)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#fafafa] text-zinc-600 dark:bg-[#09090b] dark:text-zinc-400">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-xs font-bold text-white shadow-sm">
          CF
        </span>
        <Loader2 className="h-5 w-5 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100">
      <Navbar />
      <main className="flex-1">
        <HeroBanner />
        <ProductCatalog />
      </main>
      <Footer />

      <CartDrawer />
      <WishlistDrawer />
      <ProductQuickViewModal />
      <CheckoutModal />
      <OrdersDrawer />
      <ToastStack />
    </div>
  );
}

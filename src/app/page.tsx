import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { Navbar } from "@/components/Navbar";
import { ProductCatalog } from "@/components/ProductCatalog";
import { ProductQuickViewModal } from "@/components/ProductQuickViewModal";
import { ToastStack } from "@/components/ToastStack";
import { WishlistDrawer } from "@/components/WishlistDrawer";

export default function Home() {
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
      <ToastStack />
    </div>
  );
}

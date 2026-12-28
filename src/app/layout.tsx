import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CartFlow — Modern Hardware E-Commerce Storefront",
  description:
    "Interactive Next.js, React, TypeScript & Tailwind CSS e-commerce storefront featuring live search, category/price filters, persistent cart & wishlist drawers, promo codes, and multi-step checkout.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('cartflow-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#fafafa] font-sans text-zinc-950 selection:bg-indigo-500/25 dark:bg-[#09090b] dark:text-zinc-100"
      >
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}

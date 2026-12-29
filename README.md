# CartFlow — Modern Hardware E-Commerce Storefront

[![CI](https://github.com/muhammadtauseef205/cartflow-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/muhammadtauseef205/cartflow-ecommerce/actions/workflows/ci.yml)

A responsive, full-featured e-commerce storefront built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Highlights

- **Interactive Product Catalog**: 12 curated workspace & audio products with custom SVG hardware artwork tinted dynamically by finish variant.
- **Search, Filter & Sort**: Instant search, category tabs with live counts, price-range filters, in-stock & saved toggles, and multi-criteria sorting.
- **Persistent Cart & Wishlist**: Slide-over Cart and Wishlist drawers persisted in `localStorage` via a hydration-safe `useSyncExternalStore` store.
- **Promo Codes & Free Shipping Bar**: Real-time free-shipping threshold progress bar (`$150+`), tax calculation, and working demo codes (`FLOW10`, `SAVE20`, `FREESHIP`).
- **Quick View & Multi-Step Checkout**: Variant & quantity selector modal plus a 2-step simulated checkout flow generating an itemized confirmation receipt.
- **Dark & Light Theme**: Instant class-based dark/light switching with zero flash on load.

## Tech Stack

- **Framework**: Next.js (App Router) + React 19
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Demo Promo Codes

| Code | Benefit |
| --- | --- |
| `FLOW10` | 10% off entire order |
| `SAVE20` | 20% off orders over $200 |
| `FREESHIP` | Free express shipping |

## Run Locally & Test

```bash
npm install
npm test      # Run Vitest unit tests
npm run lint  # Run ESLint
npm run build # Build production bundle
npm run dev   # Start local dev server
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

Built by **Muhammad Tauseef** · [Portfolio](https://muhammad-tauseef.vercel.app/) · [GitHub](https://github.com/muhammadtauseef205)

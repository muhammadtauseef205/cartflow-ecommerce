import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
  type Product,
  type PromoCode,
} from "@/data/products";

export interface PricedCartItem {
  productId: string;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  remainingForFreeShipping: number;
}

export interface PromoValidationResult {
  ok: boolean;
  promo: PromoCode | null;
  message: string;
}

export function validatePromoCode(
  rawCode: string,
  subtotal: number,
): PromoValidationResult {
  const cleaned = rawCode.trim().toUpperCase();
  if (!cleaned) {
    return { ok: false, promo: null, message: "Enter a promo code first." };
  }

  const match = PROMO_CODES.find((item) => item.code === cleaned);
  if (!match) {
    return {
      ok: false,
      promo: null,
      message: "Invalid code. Try FLOW10, SAVE20, or FREESHIP.",
    };
  }

  if (match.minSubtotal && subtotal < match.minSubtotal) {
    return {
      ok: false,
      promo: null,
      message: `${match.code} requires at least $${match.minSubtotal} in your cart.`,
    };
  }

  return {
    ok: true,
    promo: match,
    message: `${match.code} applied: ${match.label}`,
  };
}

export function calculateCartTotals(
  items: PricedCartItem[],
  catalog: Product[],
  promoCode: PromoCode | null,
): CartTotals {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce((sum, item) => {
    const product = catalog.find((p) => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  let discount = 0;
  if (promoCode && promoCode.type === "percent") {
    if (!promoCode.minSubtotal || subtotal >= promoCode.minSubtotal) {
      discount = Number(((subtotal * promoCode.value) / 100).toFixed(2));
    }
  }

  let shipping = 0;
  if (subtotal > 0) {
    if (promoCode?.type === "shipping" || subtotal >= FREE_SHIPPING_THRESHOLD) {
      shipping = 0;
    } else {
      shipping = STANDARD_SHIPPING_FEE;
    }
  }

  const taxable = Math.max(0, subtotal - discount);
  const tax = Number((taxable * TAX_RATE).toFixed(2));
  const total = Number((taxable + shipping + tax).toFixed(2));
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal,
  );

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    tax,
    total,
    remainingForFreeShipping,
  };
}

import { describe, expect, it } from "vitest";
import {
  PRODUCTS,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
} from "@/data/products";
import { calculateCartTotals, validatePromoCode } from "@/lib/pricing";

const flow10 = PROMO_CODES.find((p) => p.code === "FLOW10")!;
const save20 = PROMO_CODES.find((p) => p.code === "SAVE20")!;
const freeShip = PROMO_CODES.find((p) => p.code === "FREESHIP")!;

describe("CartFlow pricing & promo engine", () => {
  it("returns zeroed totals for an empty cart", () => {
    const result = calculateCartTotals([], PRODUCTS, null);

    expect(result.itemCount).toBe(0);
    expect(result.subtotal).toBe(0);
    expect(result.shipping).toBe(0);
    expect(result.tax).toBe(0);
    expect(result.total).toBe(0);
    expect(result.remainingForFreeShipping).toBe(150);
  });

  it("charges standard shipping under $150 and unlocks free shipping at $150+", () => {
    // FeltCraft Desk Mat = $54
    const smallOrder = calculateCartTotals(
      [{ productId: "feltcraft-desk-mat", quantity: 1 }],
      PRODUCTS,
      null,
    );
    expect(smallOrder.subtotal).toBe(54);
    expect(smallOrder.shipping).toBe(STANDARD_SHIPPING_FEE);
    expect(smallOrder.remainingForFreeShipping).toBe(96);

    // KeyCraft 75% Aluminum = $189
    const largeOrder = calculateCartTotals(
      [{ productId: "keycraft-75-pro", quantity: 1 }],
      PRODUCTS,
      null,
    );
    expect(largeOrder.subtotal).toBe(189);
    expect(largeOrder.shipping).toBe(0);
    expect(largeOrder.remainingForFreeShipping).toBe(0);
  });

  it("applies FLOW10 (10%) discount and computes tax on post-discount subtotal", () => {
    // Aether Studio Pro ($329) -> 10% off = $32.90 -> taxable = $296.10 -> tax 8% = $23.69 -> total = $319.79
    const result = calculateCartTotals(
      [{ productId: "aether-studio-pro", quantity: 1 }],
      PRODUCTS,
      flow10,
    );

    expect(result.subtotal).toBe(329);
    expect(result.discount).toBe(32.9);
    expect(result.shipping).toBe(0);
    expect(result.tax).toBe(23.69);
    expect(result.total).toBe(319.79);
  });

  it("enforces $200 minimum subtotal for SAVE20", () => {
    const tooSmall = validatePromoCode("save20", 120);
    expect(tooSmall.ok).toBe(false);
    expect(tooSmall.promo).toBeNull();
    expect(tooSmall.message).toContain("$200");

    const eligible = validatePromoCode("  save20 ", 250);
    expect(eligible.ok).toBe(true);
    expect(eligible.promo?.code).toBe("SAVE20");

    // If cart drops below $200, SAVE20 discount should drop to 0
    const underThreshold = calculateCartTotals(
      [{ productId: "feltcraft-desk-mat", quantity: 2 }],
      PRODUCTS,
      save20,
    );
    expect(underThreshold.subtotal).toBe(108);
    expect(underThreshold.discount).toBe(0);
  });

  it("waives shipping fee on small orders when FREESHIP is applied", () => {
    const result = calculateCartTotals(
      [{ productId: "feltcraft-desk-mat", quantity: 1 }],
      PRODUCTS,
      freeShip,
    );

    expect(result.subtotal).toBe(54);
    expect(result.shipping).toBe(0);
    expect(result.discount).toBe(0);
  });

  it("rejects empty or unknown promo codes gracefully", () => {
    expect(validatePromoCode("   ", 200).ok).toBe(false);
    expect(validatePromoCode("NOTREAL", 200).ok).toBe(false);
  });
});

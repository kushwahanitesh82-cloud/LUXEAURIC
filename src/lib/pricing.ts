export const FREE_SHIPPING_THRESHOLD = 1999;
export const STANDARD_SHIPPING_FEE = 149;
export const UPI_DISCOUNT_RATE = 0.05; // 5% instant privilege on UPI orders

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function getDiscountPercent(price: number, salePrice: number): number {
  if (!price || salePrice >= price) return 0;
  return Math.round(((price - salePrice) / price) * 100);
}

export function calculateShipping(subtotalAfterDiscount: number): number {
  if (subtotalAfterDiscount <= 0) return 0;
  return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
}

export function calculateUpiDiscount(
  subtotalAfterCoupon: number,
  paymentMethod: string
): number {
  if (paymentMethod !== "RAZORPAY_UPI") return 0;
  return Math.round(subtotalAfterCoupon * UPI_DISCOUNT_RATE);
}

export function parseProductImages(imagesJson: string): string[] {
  try {
    const parsed = JSON.parse(imagesJson);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter((item): item is string => typeof item === "string" && item.length > 0);
    }
  } catch {
    // Fallback if plain string
  }
  return ["/images/bottle-oud.jpg"];
}

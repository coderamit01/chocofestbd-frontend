import type { DiscountType } from "@/types/coupon";

export const COUPON_STYLES: Record<DiscountType, { unit: string; color: string }> = {
  PERCENTAGE: { unit: "OFF", color: "#ee5615" },
  FIXED: { unit: "OFF", color: "#3d1104" },
  FREE_DELIVERY: { unit: "SHIP", color: "#1f8a4c" },
};

export const AUTO_COUPON_LABEL = "Auto-applied";

export const DEAL_PRODUCT_LIMIT = 12;

export const DEAL_SOURCE_LIMIT = 100;

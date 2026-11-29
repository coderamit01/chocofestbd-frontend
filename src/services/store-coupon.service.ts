import { cacheLife, cacheTag } from "next/cache";
import { STORE_COUPONS_TAG } from "@/config/store-settings";
import { apiRequest } from "@/lib/api-client";
import type { PublicCoupon } from "@/types/store-settings";

export async function getOfferCoupons(): Promise<PublicCoupon[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_COUPONS_TAG);

  try {
    const { data } = await apiRequest<PublicCoupon[]>("/coupons");
    return data ?? [];
  } catch {
    return [];
  }
}

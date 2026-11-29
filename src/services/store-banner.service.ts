import { cacheLife, cacheTag } from "next/cache";
import { STORE_BANNERS_TAG } from "@/config/store-banners";
import { apiRequest } from "@/lib/api-client";
import type { PublicBanner } from "@/types/banner";

export async function getStoreBanners(category: string): Promise<PublicBanner[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_BANNERS_TAG);

  try {
    const { data } = await apiRequest<PublicBanner[]>(`/banners?${new URLSearchParams({ category })}`);
    return data ?? [];
  } catch {
    return [];
  }
}

import { cacheLife, cacheTag } from "next/cache";
import { STORE_BRANDS_TAG } from "@/config/store-catalog";
import { apiRequest } from "@/lib/api-client";
import { toStoreBrand } from "@/lib/store-catalog";
import type { PublicBrand, StoreBrand } from "@/types/store-catalog";

export async function getStoreBrands(): Promise<StoreBrand[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_BRANDS_TAG);

  try {
    const { data } = await apiRequest<PublicBrand[]>("/brands");
    return (data ?? []).map(toStoreBrand);
  } catch {
    return [];
  }
}

export async function getStoreBrand(slug: string): Promise<StoreBrand | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_BRANDS_TAG);

  try {
    const { data } = await apiRequest<PublicBrand>(`/brands/${encodeURIComponent(slug)}`);
    return data ? toStoreBrand(data) : null;
  } catch {
    return null;
  }
}

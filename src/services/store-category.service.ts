import { cacheLife, cacheTag } from "next/cache";
import { STORE_CATEGORIES_TAG } from "@/config/store-categories";
import { apiRequest } from "@/lib/api-client";
import type { PublicCategoryDetail, PublicCategoryNode } from "@/types/category";

export async function getStoreCategoryTree(): Promise<PublicCategoryNode[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_CATEGORIES_TAG);

  try {
    const { data } = await apiRequest<PublicCategoryNode[]>("/categories");
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getStoreCategory(slug: string): Promise<PublicCategoryDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_CATEGORIES_TAG);

  try {
    const { data } = await apiRequest<PublicCategoryDetail>(`/categories/${encodeURIComponent(slug)}`);
    return data ?? null;
  } catch {
    return null;
  }
}

import { cacheLife, cacheTag } from "next/cache";
import { STORE_CATEGORIES_TAG } from "@/config/store-categories";
import { apiRequest, findOrNull } from "@/lib/api-client";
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

  return findOrNull<PublicCategoryDetail>(`/categories/${encodeURIComponent(slug)}`);
}

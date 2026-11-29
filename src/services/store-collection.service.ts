import { cacheLife, cacheTag } from "next/cache";
import { STORE_COLLECTIONS_TAG, STORE_PRODUCTS_TAG } from "@/config/store-catalog";
import { apiRequest } from "@/lib/api-client";
import { toProductListItem } from "@/lib/store-catalog";
import type { PublicProduct } from "@/types/store-catalog";
import type { ProductListItem } from "@/types/store-product";

type PublicCollection = { id: string; title: string; slug: string; products: PublicProduct[] };

/** Products of a live collection, in the order set in the admin. Empty when the collection is hidden, expired or missing. */
export async function getStoreCollectionProducts(slug: string, limit: number): Promise<ProductListItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_COLLECTIONS_TAG, STORE_PRODUCTS_TAG);

  try {
    const { data } = await apiRequest<PublicCollection>(`/collections/${encodeURIComponent(slug)}?page=1&limit=${limit}`);
    return (data?.products ?? []).map(toProductListItem);
  } catch {
    return [];
  }
}

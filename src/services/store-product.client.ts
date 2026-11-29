import { apiRequest } from "@/lib/api-client";
import { queryString, toProductListItem } from "@/lib/store-catalog";
import type { PublicProduct, StoreProductQuery } from "@/types/store-catalog";
import type { ProductListItem } from "@/types/store-product";

export async function fetchStoreProducts(query: StoreProductQuery, signal?: AbortSignal): Promise<ProductListItem[]> {
  const { data } = await apiRequest<PublicProduct[]>(`/products?${queryString(query)}`, { signal });
  return (data ?? []).map(toProductListItem);
}

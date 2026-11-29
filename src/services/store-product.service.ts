import { cacheLife, cacheTag } from "next/cache";
import { PRODUCT_PAGE_LIMIT, STORE_PRODUCTS_TAG } from "@/config/store-catalog";
import { apiRequest } from "@/lib/api-client";
import { emptyPageMeta, queryString, toProductDetail, toProductListItem } from "@/lib/store-catalog";
import { getStoreCategory } from "@/services/store-category.service";
import type { PublicProduct, PublicProductDetail, StoreProductPage, StoreProductQuery } from "@/types/store-catalog";
import type { ProductDetail, ProductListItem } from "@/types/store-product";

export async function getStoreProductPage(query: StoreProductQuery): Promise<StoreProductPage> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PRODUCTS_TAG);

  const limit = query.limit ?? PRODUCT_PAGE_LIMIT;

  try {
    const { data, meta } = await apiRequest<PublicProduct[]>(`/products?${queryString({ ...query, limit })}`);
    return { products: (data ?? []).map(toProductListItem), meta: meta ?? emptyPageMeta(limit) };
  } catch {
    return { products: [], meta: emptyPageMeta(limit) };
  }
}

export async function getStoreProducts(query: StoreProductQuery): Promise<ProductListItem[]> {
  const { products } = await getStoreProductPage(query);
  return products;
}

export async function getStoreProduct(slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PRODUCTS_TAG);

  try {
    const { data } = await apiRequest<PublicProductDetail>(`/products/${encodeURIComponent(slug)}`);
    if (!data) return null;

    const category = data.category && (await getStoreCategory(data.category.slug));
    return toProductDetail(data, category?.parent ?? null);
  } catch {
    return null;
  }
}

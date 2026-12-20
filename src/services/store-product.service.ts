import { cacheLife, cacheTag } from "next/cache";
import { PRODUCT_PAGE_LIMIT, STORE_PRODUCTS_TAG } from "@/config/store-catalog";
import { apiRequest, findOrNull } from "@/lib/api-client";
import { emptyPageMeta, queryString, toProductDetail, toProductListItem } from "@/lib/store-catalog";
import { getStoreCategory } from "@/services/store-category.service";
import type { PublicProduct, PublicProductDetail, StoreProductPage, StoreProductQuery } from "@/types/store-catalog";
import type { ProductDetail, ProductListItem } from "@/types/store-product";

const PRODUCTS_PER_REQUEST = 100;
const MAX_PRODUCT_REQUESTS = 50;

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

export async function getAllStoreProducts(query: StoreProductQuery = {}): Promise<ProductListItem[]> {
  const load = (page: number) => getStoreProductPage({ ...query, page, limit: PRODUCTS_PER_REQUEST });
  const first = await load(1);
  const pages = Math.min(first.meta.totalPages, MAX_PRODUCT_REQUESTS);
  const rest = await Promise.all(Array.from({ length: Math.max(0, pages - 1) }, (_, index) => load(index + 2)));
  return [first, ...rest].flatMap((page) => page.products);
}

export async function getStoreProduct(slug: string): Promise<ProductDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PRODUCTS_TAG);

  const product = await findOrNull<PublicProductDetail>(`/products/${encodeURIComponent(slug)}`);
  if (!product) return null;

  const category = product.category && (await getStoreCategory(product.category.slug));
  return toProductDetail(product, category?.parent ?? null);
}

export async function getStoreBoughtTogether(productId: string): Promise<ProductListItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PRODUCTS_TAG);

  try {
    const { data } = await apiRequest<PublicProduct[]>(`/products/${encodeURIComponent(productId)}/bought-together`);
    return (data ?? []).map(toProductListItem);
  } catch {
    return [];
  }
}

import { apiRequest } from "@/lib/api-client";
import { queryString } from "@/lib/store-catalog";
import { toStoreReviewPage } from "@/lib/store-review";
import type { PublicReviewData, StoreReviewPage, StoreReviewQuery } from "@/types/store-catalog";

export async function fetchProductReviews(
  productId: string,
  query: StoreReviewQuery,
  signal?: AbortSignal,
): Promise<StoreReviewPage> {
  const { data, meta } = await apiRequest<PublicReviewData>(
    `/reviews/product/${encodeURIComponent(productId)}?${queryString(query)}`,
    { signal },
  );
  return toStoreReviewPage(data, meta, query.limit);
}

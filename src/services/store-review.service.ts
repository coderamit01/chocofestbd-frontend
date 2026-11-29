import { cacheLife, cacheTag } from "next/cache";
import { STORE_REVIEWS_TAG } from "@/config/store-catalog";
import { apiRequest } from "@/lib/api-client";
import { queryString } from "@/lib/store-catalog";
import { emptyReviewPage, toStoreReviewPage } from "@/lib/store-review";
import type { PublicReviewData, StoreReviewPage, StoreReviewQuery } from "@/types/store-catalog";

export async function getProductReviews(productId: string, query: StoreReviewQuery = {}): Promise<StoreReviewPage> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_REVIEWS_TAG);

  try {
    const { data, meta } = await apiRequest<PublicReviewData>(
      `/reviews/product/${encodeURIComponent(productId)}?${queryString(query)}`,
    );
    return toStoreReviewPage(data, meta, query.limit);
  } catch {
    return emptyReviewPage(query.limit);
  }
}

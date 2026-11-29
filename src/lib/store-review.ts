import { emptyPageMeta, toStoreReview } from "@/lib/store-catalog";
import type { PaginationMeta } from "@/types/api";
import type { PublicReviewData, StoreReviewPage } from "@/types/store-catalog";

export const emptyReviewPage = (limit?: number): StoreReviewPage => ({
  rating: 0,
  reviewCount: 0,
  breakdown: [5, 4, 3, 2, 1].map((rating) => ({ rating, count: 0 })),
  reviews: [],
  meta: emptyPageMeta(limit),
});

export const toStoreReviewPage = (data: PublicReviewData | undefined, meta?: PaginationMeta, limit?: number): StoreReviewPage =>
  data
    ? {
        rating: Number(data.summary.averageRating),
        reviewCount: data.summary.reviewCount,
        breakdown: data.summary.breakdown,
        reviews: data.reviews.map(toStoreReview),
        meta: meta ?? emptyPageMeta(limit),
      }
    : emptyReviewPage(limit);

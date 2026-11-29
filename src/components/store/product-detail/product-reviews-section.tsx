"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Icon } from "@/components/shared/icon";
import { StoreButton } from "@/components/store/ui/store-button";
import { STORE_ROUTES } from "@/config/store-header";
import { PRODUCT_REVIEW_LIMIT } from "@/config/store-product-detail";
import { apiErrorMessage } from "@/lib/api-client";
import { authClient } from "@/lib/auth-client";
import { fetchProductReviews } from "@/services/store-review.client";
import type { StoreReview, StoreReviewPage } from "@/types/store-catalog";
import { ProductDetailCard, ProductDetailCardTitle } from "./product-detail-card";
import { RatingSummary } from "./rating-summary";
import { ReviewCard } from "./review-card";

type ProductReviewsSectionProps = {
  productId: string;
  initial: StoreReviewPage;
};

export function ProductReviewsSection({ productId, initial }: ProductReviewsSectionProps) {
  const { data: session } = authClient.useSession();
  const [filter, setFilter] = useState(0);
  const [reviews, setReviews] = useState<StoreReview[]>(initial.reviews);
  const [meta, setMeta] = useState(initial.meta);
  const [loading, setLoading] = useState(false);
  const request = useRef<AbortController | null>(null);

  const load = async (rating: number, page: number) => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    try {
      const result = await fetchProductReviews(
        productId,
        { page, limit: PRODUCT_REVIEW_LIMIT, rating: rating || undefined },
        controller.signal,
      );
      setReviews((current) => (page === 1 ? result.reviews : [...current, ...result.reviews]));
      setMeta(result.meta);
    } catch (error) {
      if (!controller.signal.aborted) toast.error(apiErrorMessage(error, "Couldn't load reviews"));
    } finally {
      if (request.current === controller) setLoading(false);
    }
  };

  const applyFilter = (rating: number) => {
    setFilter(rating);
    void load(rating, 1);
  };

  return (
    <ProductDetailCard id="reviews">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <ProductDetailCardTitle>Customer reviews</ProductDetailCardTitle>
        <StoreButton variant="ghost" className="h-[42px]" href={session ? "/account" : STORE_ROUTES.login}>
          <Icon name="edit" size={16} strokeWidth={1.8} />
          Write a review
        </StoreButton>
      </div>
      {initial.reviewCount > 0 ? (
        <>
          <RatingSummary
            rating={initial.rating}
            reviewCount={initial.reviewCount}
            breakdown={initial.breakdown}
            filter={filter}
            onFilter={applyFilter}
          />
          {filter > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => applyFilter(0)}
                className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[#ffd0b5] bg-brand-50 pr-2.5 pl-3.5 font-sans text-[13px] leading-none font-medium text-[#9a3412] hover:bg-[#ffe8da] focus-visible:shadow-focus"
              >
                {filter}★ reviews
                <Icon name="close" size={14} strokeWidth={1.8} />
              </button>
            </div>
          )}
          <div aria-busy={loading} className="mt-4 grid grid-cols-2 gap-3.5 max-[900px]:grid-cols-1">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          {!loading && !reviews.length && (
            <p className="m-0 mt-4 text-sm text-[#8a7f79]">No {filter}★ reviews yet.</p>
          )}
          {meta.page < meta.totalPages && (
            <StoreButton
              variant="ghost"
              loading={loading}
              onClick={() => void load(filter, meta.page + 1)}
              className="mx-auto mt-4 flex h-[42px]"
            >
              Show more reviews
            </StoreButton>
          )}
        </>
      ) : (
        <p className="m-0 border-t border-[#f0ebe6] pt-[18px] text-sm text-[#8a7f79]">
          No reviews yet. Be the first to share what you think of this product.
        </p>
      )}
    </ProductDetailCard>
  );
}

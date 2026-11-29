import {
  HOME_REVIEW_LIMIT,
  HOME_REVIEW_MIN_RATING,
  HOME_REVIEW_PRODUCT_LIMIT,
  HOME_REVIEWS_PER_PRODUCT,
} from "@/config/store-home-rails";
import { monogram } from "@/lib/monogram";
import { reviewAvatarColor } from "@/lib/store-product-detail";
import { getStoreProducts } from "@/services/store-product.service";
import { getProductReviews } from "@/services/store-review.service";
import type { StoreReview } from "@/types/store-catalog";
import type { HomeReview, HomeReviewSummary } from "@/types/store-home-rail";
import type { ProductListItem } from "@/types/store-product";

const toHomeReview = (review: StoreReview, product: ProductListItem): HomeReview => ({
  id: review.id,
  quote: `“${review.comment}”`,
  name: review.author.name,
  product: product.name,
  rating: review.rating,
  verified: review.verified,
  initials: monogram(review.author.name),
  color: reviewAvatarColor(review.author.name),
});

const averageRating = (products: ProductListItem[]) => {
  const count = products.reduce((total, product) => total + product.reviewCount, 0);
  if (!count) return 0;
  return products.reduce((total, product) => total + product.rating * product.reviewCount, 0) / count;
};

export async function getHomeReviews(): Promise<HomeReviewSummary> {
  const products = (await getStoreProducts({ sortBy: "rating", limit: HOME_REVIEW_PRODUCT_LIMIT })).filter(
    (product) => product.reviewCount > 0,
  );
  const pages = await Promise.all(
    products.map((product) => getProductReviews(product.id, { sort: "highest", limit: HOME_REVIEWS_PER_PRODUCT })),
  );

  const reviews = pages
    .flatMap((page, index) =>
      page.reviews
        .filter((review) => review.comment?.trim() && review.rating >= HOME_REVIEW_MIN_RATING)
        .map((review) => toHomeReview(review, products[index])),
    )
    .slice(0, HOME_REVIEW_LIMIT);

  return { reviews, rating: averageRating(products) };
}

import type { StoreLink } from "@/types/store";
import type { StoreProductQuery } from "@/types/store-catalog";

export type HomeRail = {
  id: string;
  title: string;
  more?: StoreLink;
  prevLabel: string;
  nextLabel: string;
  query: StoreProductQuery;
  fallbackQuery?: StoreProductQuery;
};

export type HomeReview = {
  id: string;
  quote: string;
  name: string;
  product: string;
  rating: number;
  verified: boolean;
  initials: string;
  color: string;
};

export type HomeReviewSummary = {
  reviews: HomeReview[];
  rating: number;
};

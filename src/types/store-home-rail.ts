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
  quote: string;
  name: string;
  location: string;
  initials: string;
  color: string;
};

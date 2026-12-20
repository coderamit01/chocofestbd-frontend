import type { RecentlyViewedState } from "@/types/store-product-detail";


export const PRODUCT_RAIL_SIZE = 5;

export const PRODUCT_REVIEW_LIMIT = 4;

export const REVIEW_AVATAR_COLORS = ["#ee5615", "#3d1104", "#b7791f", "#1769aa"];

export const RECENTLY_VIEWED_STORAGE_KEY = "chocofest-recently-viewed";

export const RECENTLY_VIEWED_LIMIT = 12;

export const EMPTY_RECENTLY_VIEWED: RecentlyViewedState = { items: [] };

export const BOUGHT_TOGETHER_COPY = {
  title: "Frequently bought together",
  description: "Customers who bought this often added these too. Untick anything you don’t want.",
  note: "Delivered together in one parcel",
};

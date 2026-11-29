import type { RecentlyViewedState } from "@/types/store-product-detail";

export const STORE_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://chocofestbd.com";

export const PRODUCT_RAIL_SIZE = 5;

export const PRODUCT_REVIEW_LIMIT = 4;

export const REVIEW_AVATAR_COLORS = ["#ee5615", "#3d1104", "#b7791f", "#1769aa"];

export const RECENTLY_VIEWED_STORAGE_KEY = "chocofest-recently-viewed";

export const RECENTLY_VIEWED_LIMIT = 12;

export const EMPTY_RECENTLY_VIEWED: RecentlyViewedState = { items: [] };

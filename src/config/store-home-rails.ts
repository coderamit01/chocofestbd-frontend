import type { HomeRail } from "@/types/store-home-rail";

export const HOME_RAIL_LIMIT = 12;

/** Home product sections (Settings → Storefront) shown after New arrivals; the rest come after Shop by brand. */
export const HOME_RAILS_BEFORE_BRANDS = 1;

export const NEW_ARRIVALS_RAIL: HomeRail = {
  id: "new-arrivals",
  title: "New arrivals",
  prevLabel: "Scroll left",
  nextLabel: "Scroll right",
  query: { sortBy: "newest", limit: HOME_RAIL_LIMIT },
};

export const RECOMMENDED_RAIL: HomeRail = {
  id: "recommended",
  title: "Recommended for You",
  more: { href: "/shop", label: "View all" },
  prevLabel: "Previous recommended products",
  nextLabel: "Next recommended products",
  query: { isFeatured: true, inStock: true, limit: HOME_RAIL_LIMIT },
  fallbackQuery: { sortBy: "rating", inStock: true, limit: HOME_RAIL_LIMIT },
};

export const REVIEWS_HEADING = {
  title: "Loved by our customers",
  prevLabel: "Previous review",
  nextLabel: "Next review",
};

export const HOME_REVIEW_PRODUCT_LIMIT = 8;

export const HOME_REVIEWS_PER_PRODUCT = 3;

export const HOME_REVIEW_LIMIT = 6;

export const HOME_REVIEW_MIN_RATING = 4;

export const REVIEW_AUTOPLAY_MS = 6000;

import type { ListingSortOption } from "@/types/store-listing";

export const LISTING_PAGE_SIZE = 12;
export const LISTING_MAX_PAGE = 500;
export const LISTING_EAGER_IMAGES = 4;
export const LISTING_RELATED_LIMIT = 8;
export const LISTING_SEO_FILTER_PARAMS = ["q", "category", "filter", "brand", "stock", "min", "max", "sort", "view"];
export const LISTING_PRICE_LIMIT = 4000;
export const LISTING_PRICE_STEP = 50;
export const LISTING_PRICE_DEBOUNCE_MS = 350;

export const LISTING_DEFAULT_SORT = "popular";

export const LISTING_SORTS: ListingSortOption[] = [
  { value: "popular", label: "Most popular", shortLabel: "Most popular" },
  { value: "newest", label: "Newest first", shortLabel: "Newest first" },
  { value: "price_low", label: "Price: low to high", shortLabel: "low to high" },
  { value: "price_high", label: "Price: high to low", shortLabel: "high to low" },
  { value: "rating", label: "Top rated", shortLabel: "Top rated" },
];

export const LISTING_IN_STOCK = { value: "in", label: "In stock only" };

export const LISTING_FACET_TITLES = {
  category: "Category",
  brand: "Brand",
  stock: "Availability",
};

export const LISTING_CHIP_ORDER = ["brand", "price", "category", "stock"] as const;

export const LISTING_RELATED_TITLE = "Explore more";
export const LISTING_ALL_TITLE = "All products";
export const LISTING_SEARCH_TITLE = "Search results";
export const LISTING_NOT_FOUND_TITLE = "Category not found";
export const LISTING_BRAND_NOT_FOUND_TITLE = "Brand not found";

export const brandHref = (slug: string) => `/brand/${slug}`;

export const BRANDS_PAGE = {
  crumb: "Brands",
  title: "All Chocolate & Coffee Brands",
  description: "Pick a brand to see its products and prices.",
};

export const NEW_ARRIVALS_PAGE = {
  title: "New arrivals",
  description: "The latest products added to our store, newest first.",
  limit: 24,
};

export const LISTING_EMPTY = {
  title: "No chocolates match these filters",
  description: "Try removing a filter, or browse our best sellers instead.",
  action: "Clear all filters",
};

import type { StoreProductQuery, StoreProductSort } from "@/types/store-catalog";
import type { ProductListItem } from "@/types/store-product";

export type ListingSearchParams = Record<string, string | string[] | undefined>;

export type ListingView = "grid" | "list";

export type ListingFacetKey = "category" | "brand" | "stock";

export type ListingSortOption = {
  value: StoreProductSort;
  label: string;
  shortLabel: string;
};

export type ListingOption = {
  value: string;
  label: string;
  depth?: number;
};

export type ListingFacet = {
  key: ListingFacetKey;
  param: string;
  title: string;
  scroll: boolean;
  options: ListingOption[];
};

export type ListingSelection = Record<ListingFacetKey, string[]>;

export type ListingScope = {
  path: string;
  query: StoreProductQuery;
  facets: ListingFacet[];
};

export type ListingState = {
  path: string;
  query: string;
  facets: ListingFacet[];
  selected: ListingSelection;
  min: number;
  max: number;
  sort: StoreProductSort;
  view: ListingView;
  page: number;
};

export type ListingLink = {
  label: string;
  href: string;
};

export type ListingFacetOption = ListingLink & {
  value: string;
  depth?: number;
  selected: boolean;
};

export type ListingFacetGroup = {
  key: ListingFacetKey;
  param: string;
  title: string;
  scroll: boolean;
  options: ListingFacetOption[];
};

export type ListingPriceFilter = {
  min: number;
  max: number;
  limit: number;
  step: number;
  basePath: string;
  baseQuery: string;
};

export type ListingSortLink = ListingLink & {
  value: StoreProductSort;
  selected: boolean;
};

export type ListingFilterData = {
  basePath: string;
  baseQuery: string;
  groups: ListingFacetGroup[];
  price: ListingPriceFilter;
  chips: ListingLink[];
  clearHref: string;
  activeLabel: string;
};

export type ListingProducts = {
  products: ProductListItem[];
  total: number;
};

export type ListingPageLink = {
  page: number;
  href: string;
};

export type ListingResult = ListingProducts & {
  page: number;
  pages: ListingPageLink[];
  productQuery: StoreProductQuery;
  filters: ListingFilterData;
  sorts: ListingSortLink[];
  sortLabel: string;
  views: Record<ListingView, string>;
  view: ListingView;
  query: string;
};

export type ListingFilterVariant = "side" | "sheet";

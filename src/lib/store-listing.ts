import type { Metadata } from "next";
import {
  LISTING_CHIP_ORDER,
  LISTING_DEFAULT_SORT,
  LISTING_FACET_TITLES,
  LISTING_IN_STOCK,
  LISTING_MAX_PAGE,
  LISTING_PRICE_LIMIT,
  LISTING_PRICE_STEP,
  LISTING_SITE_NAME,
  LISTING_SORTS,
} from "@/config/store-listing";
import { formatTaka } from "@/lib/utils";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ProductRef } from "@/types/store-product";
import type {
  ListingFacet,
  ListingFacetGroup,
  ListingFilterData,
  ListingLink,
  ListingOption,
  ListingProducts,
  ListingResult,
  ListingScope,
  ListingSearchParams,
  ListingSelection,
  ListingState,
  ListingView,
} from "@/types/store-listing";

type ListingFacetInput = {
  categoryParam: "category" | "filter";
  categories: Pick<ProductRef, "name" | "slug">[];
  brands?: Pick<ProductRef, "name" | "slug">[];
};

type ListingPatch = Partial<Pick<ListingState, "sort" | "view" | "page" | "min" | "max">> & {
  selected?: Partial<ListingSelection>;
};

type ListingMetaInput = {
  title: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  metaImage?: string | null;
  description?: string | null;
  /** Share image used when the listing has none of its own: the site image from Settings › SEO */
  fallbackImages?: OpenGraphImages;
};

type OpenGraphImages = NonNullable<NonNullable<Metadata["openGraph"]>["images"]>;

const NO_FACETS: ListingSelection = { category: [], brand: [], stock: [] };

const CLEARED: ListingPatch = { selected: NO_FACETS, min: 0, max: LISTING_PRICE_LIMIT };

export const listingParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)?.trim() ?? "";

export const listingParamList = (value: string | string[] | undefined) =>
  [value ?? []]
    .flat()
    .flatMap((item) => item.split(","))
    .map((item) => item.trim())
    .filter(Boolean);

export const toggleValue = (values: string[], value: string) =>
  values.includes(value) ? values.filter((item) => item !== value) : [...values, value];

const toOptions = (items: Pick<ProductRef, "name" | "slug">[]): ListingOption[] =>
  items.map((item) => ({ value: item.slug, label: item.name }));

export function listingFacets({ categoryParam, categories, brands = [] }: ListingFacetInput): ListingFacet[] {
  const facets: ListingFacet[] = [
    { key: "category", param: categoryParam, title: LISTING_FACET_TITLES.category, scroll: true, options: toOptions(categories) },
    { key: "brand", param: "brand", title: LISTING_FACET_TITLES.brand, scroll: true, options: toOptions(brands) },
    { key: "stock", param: "stock", title: LISTING_FACET_TITLES.stock, scroll: false, options: [LISTING_IN_STOCK] },
  ];
  return facets.filter((facet) => facet.options.length);
}

const clampPrice = (value: number) =>
  Math.max(0, Math.min(LISTING_PRICE_LIMIT, Math.round(value / LISTING_PRICE_STEP) * LISTING_PRICE_STEP));

const toPrice = (value: string, fallback: number) => {
  const parsed = Number(value);
  return value && Number.isFinite(parsed) ? clampPrice(parsed) : fallback;
};

export function parseListingState({ path, facets }: ListingScope, params: ListingSearchParams): ListingState {
  const sort = LISTING_SORTS.find((option) => option.value === listingParam(params.sort))?.value ?? LISTING_DEFAULT_SORT;
  const view: ListingView = listingParam(params.view) === "list" ? "list" : "grid";
  const min = Math.min(toPrice(listingParam(params.min), 0), LISTING_PRICE_LIMIT - LISTING_PRICE_STEP);
  const max = Math.max(toPrice(listingParam(params.max), LISTING_PRICE_LIMIT), min + LISTING_PRICE_STEP);
  const selected: ListingSelection = { ...NO_FACETS };
  facets.forEach((facet) => {
    const values = listingParamList(params[facet.param]);
    selected[facet.key] = facet.options.map((option) => option.value).filter((value) => values.includes(value));
  });
  const page = Math.floor(Number(listingParam(params.page))) || 1;

  return {
    path,
    query: listingParam(params.q),
    facets,
    selected,
    min,
    max,
    sort,
    view,
    page: Math.max(1, Math.min(LISTING_MAX_PAGE, page)),
  };
}

export const listingProductQuery = (state: ListingState, base: StoreProductQuery): StoreProductQuery => ({
  ...base,
  searchTerm: state.query || undefined,
  sortBy: state.sort,
  category: state.selected.category.join(",") || base.category,
  brand: state.selected.brand.join(",") || base.brand,
  minPrice: state.min > 0 ? state.min : undefined,
  maxPrice: state.max < LISTING_PRICE_LIMIT ? state.max : undefined,
  inStock: state.selected.stock.length ? true : undefined,
});

const setFacets = (params: URLSearchParams, facets: Pick<ListingFacet, "key" | "param">[], selected: ListingSelection) =>
  facets.forEach(({ key, param }) => selected[key].length && params.set(param, selected[key].join(",")));

const toHref = (path: string, query: string) => (query ? `${path}?${query}` : path);

const toQuery = (params: URLSearchParams) => params.toString().replaceAll("%2C", ",");

export function facetHref({ basePath, baseQuery, groups }: ListingFilterData, selected: ListingSelection) {
  const params = new URLSearchParams(baseQuery);
  setFacets(params, groups, selected);
  return toHref(basePath, toQuery(params));
}

export const facetSelection = (groups: ListingFacetGroup[]): ListingSelection => ({
  ...NO_FACETS,
  ...Object.fromEntries(groups.map((group) => [group.key, group.options.filter((option) => option.selected).map((option) => option.value)])),
});

function listingQuery(state: ListingState, patch: ListingPatch = {}) {
  const selected = { ...state.selected, ...patch.selected };
  const min = patch.min ?? state.min;
  const max = patch.max ?? state.max;
  const sort = patch.sort ?? state.sort;
  const view = patch.view ?? state.view;
  const page = patch.page ?? 1;
  const params = new URLSearchParams();

  if (state.query) params.set("q", state.query);
  setFacets(params, state.facets, selected);
  if (min > 0) params.set("min", String(min));
  if (max < LISTING_PRICE_LIMIT) params.set("max", String(max));
  if (sort !== LISTING_DEFAULT_SORT) params.set("sort", sort);
  if (view !== "grid") params.set("view", view);
  if (page > 1) params.set("page", String(page));

  return toQuery(params);
}

const listingHref = (state: ListingState, patch?: ListingPatch) => toHref(state.path, listingQuery(state, patch));

const facetGroups = (state: ListingState): ListingFacetGroup[] =>
  state.facets.map((facet) => ({
    key: facet.key,
    param: facet.param,
    title: facet.title,
    scroll: facet.scroll,
    options: facet.options.map((option) => ({
      ...option,
      selected: state.selected[facet.key].includes(option.value),
      href: listingHref(state, { selected: { [facet.key]: toggleValue(state.selected[facet.key], option.value) } }),
    })),
  }));

function activeChips(groups: ListingFacetGroup[], state: ListingState): ListingLink[] {
  const chips: Record<(typeof LISTING_CHIP_ORDER)[number], ListingLink[]> = {
    category: [],
    brand: [],
    stock: [],
    price:
      state.min > 0 || state.max < LISTING_PRICE_LIMIT
        ? [
            {
              label: `${formatTaka(state.min)} – ${formatTaka(state.max)}`,
              href: listingHref(state, { min: 0, max: LISTING_PRICE_LIMIT }),
            },
          ]
        : [],
  };
  groups.forEach((group) => {
    chips[group.key] = group.options
      .filter((option) => option.selected)
      .map((option) => ({ label: option.label, href: option.href }));
  });
  return LISTING_CHIP_ORDER.flatMap((key) => chips[key]);
}

export function buildListing(state: ListingState, { products, total }: ListingProducts): ListingResult {
  const shown = products.length;
  const groups = facetGroups(state);
  const chips = activeChips(groups, state);
  const sort = LISTING_SORTS.find((option) => option.value === state.sort) ?? LISTING_SORTS[0];

  return {
    products,
    total,
    shown,
    moreHref: shown < total && state.page < LISTING_MAX_PAGE ? listingHref(state, { page: state.page + 1 }) : undefined,
    filters: {
      basePath: state.path,
      baseQuery: listingQuery(state, { selected: NO_FACETS }),
      groups,
      chips,
      activeLabel: `${chips.length} ${chips.length === 1 ? "filter" : "filters"} applied`,
      clearHref: listingHref(state, CLEARED),
      price: {
        min: state.min,
        max: state.max,
        limit: LISTING_PRICE_LIMIT,
        step: LISTING_PRICE_STEP,
        basePath: state.path,
        baseQuery: listingQuery(state, { min: 0, max: LISTING_PRICE_LIMIT }),
      },
    },
    sorts: LISTING_SORTS.map((option) => ({
      value: option.value,
      label: option.label,
      href: listingHref(state, { sort: option.value }),
      selected: option.value === state.sort,
    })),
    sortLabel: sort.shortLabel,
    views: {
      grid: listingHref(state, { view: "grid", page: state.page }),
      list: listingHref(state, { view: "list", page: state.page }),
    },
    view: state.view,
    query: state.query,
  };
}

/** The page name only: the store layout adds the title template from Settings › SEO */
export const listingTitle = (title: string) => title;

export const listingMetadata = ({ title, metaTitle, metaDescription, metaImage, description, fallbackImages }: ListingMetaInput): Metadata => {
  const summary = metaDescription ?? description ?? undefined;
  const shareTitle = metaTitle ?? title;
  const images = metaImage ? [metaImage] : fallbackImages;
  return {
    title: metaTitle ? { absolute: metaTitle } : listingTitle(title),
    description: summary,
    openGraph: { type: "website", siteName: LISTING_SITE_NAME, title: shareTitle, description: summary, images },
    twitter: { card: images ? "summary_large_image" : "summary", title: shareTitle, description: summary, images },
  };
};

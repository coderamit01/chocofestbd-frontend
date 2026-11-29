import type { BreadcrumbItem } from "@/components/store/ui/breadcrumbs";
import { LISTING_PAGE_SIZE } from "@/config/store-listing";
import { buildListing, listingProductQuery, parseListingState } from "@/lib/store-listing";
import { getStoreProductPage } from "@/services/store-product.service";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ListingProducts, ListingScope, ListingSearchParams } from "@/types/store-listing";
import { ListingPage } from "./listing-page";

type ListingLoaderProps = {
  scope: ListingScope;
  params: ListingSearchParams;
  title: string;
  breadcrumbs: BreadcrumbItem[];
};

async function loadProducts(query: StoreProductQuery, pages: number): Promise<ListingProducts> {
  const results = await Promise.all(
    Array.from({ length: pages }, (_, index) => getStoreProductPage({ ...query, page: index + 1, limit: LISTING_PAGE_SIZE })),
  );
  return { products: results.flatMap((result) => result.products), total: results[0].meta.total };
}

export async function ListingLoader({ scope, params, title, breadcrumbs }: ListingLoaderProps) {
  const state = parseListingState(scope, params);
  const products = await loadProducts(listingProductQuery(state, scope.query), state.page);

  return <ListingPage title={title} breadcrumbs={breadcrumbs} result={buildListing(state, products)} />;
}

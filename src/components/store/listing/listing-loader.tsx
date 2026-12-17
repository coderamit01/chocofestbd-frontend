import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbItem } from "@/components/store/ui/breadcrumbs";
import { LISTING_PAGE_SIZE } from "@/config/store-listing";
import { buildListing, listingProductQuery, parseListingState } from "@/lib/store-listing";
import { itemListData } from "@/lib/structured-data";
import { getStoreProductPage } from "@/services/store-product.service";
import type { ListingLink, ListingScope, ListingSearchParams } from "@/types/store-listing";
import { ListingPage } from "./listing-page";
import { ListingRelated } from "./listing-related";

type ListingLoaderProps = {
  scope: ListingScope;
  params: ListingSearchParams;
  title: string;
  breadcrumbs: BreadcrumbItem[];
  description?: string | null;
  related?: ListingLink[];
};

export async function ListingLoader({ scope, params, title, breadcrumbs, description, related = [] }: ListingLoaderProps) {
  const state = parseListingState(scope, params);
  const query = { ...listingProductQuery(state, scope.query), limit: LISTING_PAGE_SIZE };
  const { products, meta } = await getStoreProductPage({ ...query, page: state.page });

  return (
    <>
      {products.length > 0 && <JsonLd data={itemListData(title, products, (state.page - 1) * LISTING_PAGE_SIZE)} />}
      <ListingPage
        title={title}
        description={state.page === 1 ? description : null}
        breadcrumbs={breadcrumbs}
        result={buildListing(state, query, { products, total: meta.total })}
        footer={<ListingRelated links={related} />}
      />
    </>
  );
}

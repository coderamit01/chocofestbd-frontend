import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingLoader } from "@/components/store/listing/listing-loader";
import { ListingSkeleton } from "@/components/store/listing/listing-skeleton";
import { LISTING_ALL_TITLE, LISTING_SEARCH_TITLE } from "@/config/store-listing";
import { shopMetadata } from "@/lib/listing-metadata";
import { categoryOptions } from "@/lib/category-tree";
import { listingFacets, listingParam, listingParamList } from "@/lib/store-listing";
import { getStoreBrands } from "@/services/store-brand.service";
import { getStoreCategoryTree } from "@/services/store-category.service";
import type { ListingSearchParams } from "@/types/store-listing";

type ShopPageProps = {
  searchParams: Promise<ListingSearchParams>;
};

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  return shopMetadata(await searchParams);
}

async function ShopListing({ searchParams }: ShopPageProps) {
  const [params, categories, brands] = await Promise.all([searchParams, getStoreCategoryTree(), getStoreBrands()]);
  const facets = listingFacets({
    categoryParam: "category",
    categories: categoryOptions(categories),
    brands: brands.filter((brand) => brand.productCount > 0),
  });
  const selected = listingParamList(params.category);
  const category = selected.length === 1 ? categories.find((item) => item.slug === selected[0]) : undefined;
  const title = listingParam(params.q) ? LISTING_SEARCH_TITLE : (category?.name ?? LISTING_ALL_TITLE);

  return (
    <ListingLoader
      scope={{ path: "/shop", query: {}, facets }}
      params={params}
      title={title}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
    />
  );
}

export default function ShopPage({ searchParams }: ShopPageProps) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <ShopListing searchParams={searchParams} />
    </Suspense>
  );
}

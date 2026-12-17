import { brandRelatedLinks } from "@/lib/listing-related";
import { listingFacets, listingIntro } from "@/lib/store-listing";
import { getStoreCategoryTree } from "@/services/store-category.service";
import type { StoreBrand } from "@/types/store-catalog";
import type { ListingSearchParams } from "@/types/store-listing";
import { ListingLoader } from "./listing-loader";

type BrandListingProps = {
  brand: StoreBrand;
  path: string;
  params: ListingSearchParams;
};

export async function BrandListing({ brand, path, params }: BrandListingProps) {
  const [categories, related] = await Promise.all([getStoreCategoryTree(), brandRelatedLinks(brand)]);
  const facets = listingFacets({ categoryParam: "category", categories });

  return (
    <ListingLoader
      scope={{ path, query: { brand: brand.slug }, facets }}
      params={params}
      title={brand.name}
      description={listingIntro(brand)}
      related={related}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: brand.name }]}
    />
  );
}

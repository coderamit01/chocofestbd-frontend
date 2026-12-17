import type { BreadcrumbItem } from "@/components/store/ui/breadcrumbs";
import { categoryHref } from "@/config/store-categories";
import { categoryRelatedLinks } from "@/lib/listing-related";
import { listingFacets, listingIntro, listingParamList } from "@/lib/store-listing";
import { getStoreBrands } from "@/services/store-brand.service";
import type { PublicCategoryDetail } from "@/types/category";
import type { ListingSearchParams } from "@/types/store-listing";
import { ListingLoader } from "./listing-loader";

type CategoryListingProps = {
  category: PublicCategoryDetail;
  params: ListingSearchParams;
};

export async function CategoryListing({ category, params }: CategoryListingProps) {
  const [brands, related] = await Promise.all([getStoreBrands(), categoryRelatedLinks(category)]);
  const path = categoryHref(category.slug);
  const facets = listingFacets({
    categoryParam: "filter",
    categories: category.children,
    brands: brands.filter((brand) => brand.productCount > 0),
  });
  const selected = listingParamList(params.filter);
  const sub = selected.length === 1 ? category.children.find((child) => child.slug === selected[0]) : undefined;
  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    ...(category.parent ? [{ label: category.parent.name, href: categoryHref(category.parent.slug) }] : []),
    { label: category.name, href: sub ? path : undefined },
    ...(sub ? [{ label: sub.name }] : []),
  ];

  return (
    <ListingLoader
      scope={{ path, query: { category: category.slug }, facets }}
      params={params}
      title={sub?.name ?? category.name}
      description={sub ? null : listingIntro(category)}
      related={related}
      breadcrumbs={breadcrumbs}
    />
  );
}

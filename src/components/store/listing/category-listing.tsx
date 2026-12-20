import type { BreadcrumbItem } from "@/components/store/ui/breadcrumbs";
import { categoryHref } from "@/config/store-categories";
import { categoryOptions, findTreeNode } from "@/lib/category-tree";
import { listingFacets, listingIntro, listingParamList } from "@/lib/store-listing";
import { getStoreBrands } from "@/services/store-brand.service";
import { getStoreCategoryTree } from "@/services/store-category.service";
import type { PublicCategoryDetail } from "@/types/category";
import type { ListingSearchParams } from "@/types/store-listing";
import { ListingLoader } from "./listing-loader";

type CategoryListingProps = {
  category: PublicCategoryDetail;
  params: ListingSearchParams;
};

export async function CategoryListing({ category, params }: CategoryListingProps) {
  const [brands, tree] = await Promise.all([getStoreBrands(), getStoreCategoryTree()]);
  const node = findTreeNode(tree, category.slug);
  const children = node ? categoryOptions(node.children) : category.children.map(({ name, slug }) => ({ name, slug, depth: 0 }));
  const path = categoryHref(category.slug);
  const facets = listingFacets({
    categoryParam: "filter",
    categories: children,
    brands: brands.filter((brand) => brand.productCount > 0),
  });
  const selected = listingParamList(params.filter);
  const sub = selected.length === 1 ? children.find((child) => child.slug === selected[0]) : undefined;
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
      breadcrumbs={breadcrumbs}
    />
  );
}

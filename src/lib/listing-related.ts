import { categoryHref } from "@/config/store-categories";
import { brandHref } from "@/config/store-listing";
import { categoriesWithProducts } from "@/lib/category-tree";
import { getListingSummary } from "@/lib/listing-summary";
import { getStoreCategoryTree } from "@/services/store-category.service";
import type { PublicCategoryDetail, PublicCategoryNode } from "@/types/category";
import type { StoreBrand } from "@/types/store-catalog";
import type { ListingLink } from "@/types/store-listing";
import type { ProductRef } from "@/types/store-product";

const toCategoryLink = ({ name, slug }: Pick<ProductRef, "name" | "slug">): ListingLink => ({ label: name, href: categoryHref(slug) });

const toBrandLink = ({ name, slug }: Pick<ProductRef, "name" | "slug">): ListingLink => ({ label: `${name} products`, href: brandHref(slug) });

const isNearby = (category: PublicCategoryDetail) => (node: PublicCategoryNode) =>
  node.id !== category.id && (node.parentId === category.id || node.parentId === category.parentId || node.id === category.parentId);

export async function categoryRelatedLinks(category: PublicCategoryDetail): Promise<ListingLink[]> {
  const [tree, summary] = await Promise.all([getStoreCategoryTree(), getListingSummary({ category: category.slug })]);
  const categories = categoriesWithProducts(tree).filter(isNearby(category));
  return [...categories.map(toCategoryLink), ...summary.brands.slice(0, 3).map(toBrandLink)];
}

export async function brandRelatedLinks(brand: StoreBrand): Promise<ListingLink[]> {
  const summary = await getListingSummary({ brand: brand.slug });
  return summary.categories.map(toCategoryLink);
}

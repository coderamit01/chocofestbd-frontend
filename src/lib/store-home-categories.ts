import { categoryHref } from "@/config/store-categories";
import type { HomeCategory } from "@/config/store-home";
import { getStoreCategoryTree } from "@/services/store-category.service";
import { getStoreSettings } from "@/services/store-setting.service";
import type { PublicCategoryNode } from "@/types/category";

const flatten = (nodes: PublicCategoryNode[]): PublicCategoryNode[] => nodes.flatMap((node) => [node, ...flatten(node.children)]);

/**
 * The categories (main or sub) picked on the admin Shop by category page, in that order.
 * Categories that were deleted or switched off are skipped.
 */
export async function getHomeCategories(): Promise<HomeCategory[]> {
  const [tree, { shopByCategory }] = await Promise.all([getStoreCategoryTree(), getStoreSettings()]);
  const categories = new Map(flatten(tree).map((category) => [category.id, category]));

  return shopByCategory.categoryIds.flatMap((id) => {
    const category = categories.get(id);
    return category ? [{ id: category.id, name: category.name, href: categoryHref(category.slug), image: category.image }] : [];
  });
}

import { categoryHref } from "@/config/store-categories";
import type { HomeCategory } from "@/config/store-home";
import { getStoreCategoryTree } from "@/services/store-category.service";

export async function getHomeCategories(): Promise<HomeCategory[]> {
  const tree = await getStoreCategoryTree();

  return tree.map((category) => ({
    id: category.id,
    name: category.name,
    href: categoryHref(category.slug),
    image: category.image,
  }));
}

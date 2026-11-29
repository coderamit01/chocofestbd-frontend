import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopByCategoryManager } from "@/components/admin/shop-by-category/shop-by-category-manager";
import { ShopByCategorySkeleton } from "@/components/admin/shop-by-category/shop-by-category-skeleton";
import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { SHOP_BY_CATEGORY_ROLES } from "@/config/shop-by-category";
import { ApiError } from "@/lib/api-client";
import { categoryChildrenMap, flattenCategories } from "@/lib/category-tree";
import { getCurrentUser } from "@/lib/current-user";
import { CategoryService } from "@/services/category.service";
import { ShopByCategoryService } from "@/services/shop-by-category.service";

export const metadata: Metadata = {
  title: "Shop by category | Chocofest BD",
};

async function loadData() {
  try {
    const [categories, { categoryIds }] = await Promise.all([CategoryService.getAllCategories(), ShopByCategoryService.get()]);
    // Every category in tree order, so sub-categories sit under their parent in the picker
    const map = categoryChildrenMap(categories.filter((category) => !category.deletedAt));
    const rows = flattenCategories(map, () => true, () => true).map(({ category, depth }) => ({ category, depth }));

    return { data: { rows, categoryIds }, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof ApiError ? error.message : "Something went wrong while loading categories. Please refresh the page.",
    };
  }
}

async function ShopByCategorySection() {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !SHOP_BY_CATEGORY_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Shop by category is only for the catalog team." />;
  }

  const { data, error } = await loadData();

  if (!data) return <LoadError title="Couldn’t load categories" message={error ?? ""} />;

  return <ShopByCategoryManager {...data} />;
}

export default function ShopByCategoryPage() {
  return (
    <Suspense fallback={<ShopByCategorySkeleton />}>
      <ShopByCategorySection />
    </Suspense>
  );
}

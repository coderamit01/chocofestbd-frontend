"use server";

import { refresh, revalidateTag } from "next/cache";
import { STORE_CATEGORIES_TAG } from "@/config/store-categories";
import { ApiError } from "@/lib/api-client";
import { CategoryService } from "@/services/category.service";
import type { ActionResult } from "@/types/api";
import { runCatalogAction } from "./catalog-action";

const revalidateStoreCategories = () => revalidateTag(STORE_CATEGORIES_TAG, "max");

export async function setCategoryActiveAction(categoryId: string, isActive: boolean) {
  const result = await runCatalogAction(() => CategoryService.setActive(categoryId, isActive));
  revalidateStoreCategories();
  return result;
}

export async function trashCategoryAction(categoryId: string) {
  const result = await runCatalogAction(() => CategoryService.moveToTrash(categoryId));
  revalidateStoreCategories();
  return result;
}

export async function reorderCategoriesAction(changes: { id: string; sortOrder: number }[]): Promise<ActionResult> {
  try {
    await Promise.all(changes.map(({ id, sortOrder }) => CategoryService.setSortOrder(id, sortOrder)));
    revalidateStoreCategories();
    refresh();
    return { success: true, message: "Order saved" };
  } catch (error) {
    revalidateStoreCategories();
    refresh();
    return { success: false, message: error instanceof ApiError ? error.message : "Something went wrong. Please try again." };
  }
}

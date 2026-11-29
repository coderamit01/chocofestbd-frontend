"use server";

import { revalidateTag } from "next/cache";
import { STORE_SETTINGS_TAG } from "@/config/store-settings";
import { ApiError } from "@/lib/api-client";
import { ShopByCategoryService } from "@/services/shop-by-category.service";
import type { ActionResult } from "@/types/api";

export async function saveShopByCategoryAction(categoryIds: string[]): Promise<ActionResult> {
  try {
    const { message } = await ShopByCategoryService.save({ categoryIds });
    revalidateTag(STORE_SETTINGS_TAG, "max");
    return { success: true, message };
  } catch (error) {
    return { success: false, message: error instanceof ApiError ? error.message : "Something went wrong. Please try again." };
  }
}

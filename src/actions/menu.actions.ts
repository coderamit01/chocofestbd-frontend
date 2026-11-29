"use server";

import { revalidateTag } from "next/cache";
import { STORE_SETTINGS_TAG } from "@/config/store-settings";
import { ApiError, type ApiFieldError } from "@/lib/api-client";
import { MenuService } from "@/services/menu.service";
import type { ActionResult } from "@/types/api";
import type { Menus } from "@/types/menu";

export type SaveMenusResult = ActionResult & { menus: Menus | null; fieldErrors: ApiFieldError[] };

export async function saveMenusAction(menus: Menus): Promise<SaveMenusResult> {
  try {
    const { data, message } = await MenuService.saveMenus(menus);
    revalidateTag(STORE_SETTINGS_TAG, "max");
    return { success: true, message, menus: data ?? null, fieldErrors: [] };
  } catch (error) {
    const apiError = error instanceof ApiError ? error : null;
    return {
      success: false,
      message: apiError?.message ?? "Something went wrong. Please try again.",
      menus: null,
      fieldErrors: apiError?.fieldErrors ?? [],
    };
  }
}

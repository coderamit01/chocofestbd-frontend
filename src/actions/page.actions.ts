"use server";

import { refresh, revalidateTag } from "next/cache";
import { STORE_PAGES_TAG } from "@/config/pages";
import { SITEMAP_TAG } from "@/config/store-settings";
import type { ApiResponse } from "@/lib/api-client";
import { PageService } from "@/services/page.service";
import type { PageFormValues } from "@/types/page";
import { runCatalogAction } from "./catalog-action";

async function runPageAction<T>(request: () => Promise<ApiResponse<T>>) {
  const result = await runCatalogAction(request);
  if (result.success) {
    revalidateTag(STORE_PAGES_TAG, "max");
    revalidateTag(SITEMAP_TAG, "max");
  }
  return result;
}

export async function savePageAction(pageId: string | null, payload: Partial<PageFormValues>) {
  return runPageAction(() => PageService.savePage(pageId, payload));
}

export async function setPagePublishedAction(pageId: string, isPublished: boolean) {
  return runPageAction(() => PageService.savePage(pageId, { isPublished }));
}

export async function deletePageAction(pageId: string) {
  return runPageAction(() => PageService.deletePage(pageId));
}

export async function refreshPagesAction() {
  revalidateTag(STORE_PAGES_TAG, "max");
  revalidateTag(SITEMAP_TAG, "max");
  refresh();
}

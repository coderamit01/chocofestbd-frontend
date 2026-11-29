"use server";

import { refresh, revalidateTag } from "next/cache";
import { STORE_FAQS_TAG } from "@/config/store-settings";
import { ApiError, type ApiResponse } from "@/lib/api-client";
import type { SortOrderChange } from "@/lib/sort-order";
import { FaqService } from "@/services/faq.service";
import type { ActionResult } from "@/types/api";
import type { FaqPayload } from "@/types/faq";
import { runCatalogAction } from "./catalog-action";

const revalidateStoreFaqs = () => revalidateTag(STORE_FAQS_TAG, "max");

async function runFaqAction<T>(request: () => Promise<ApiResponse<T>>) {
  const result = await runCatalogAction(request);
  if (result.success) revalidateStoreFaqs();
  return result;
}

export async function saveFaqAction(faqId: string | null, payload: FaqPayload) {
  return runFaqAction(() => FaqService.saveFaq(faqId, payload));
}

export async function setFaqActiveAction(faqId: string, isActive: boolean) {
  return runFaqAction(() => FaqService.updateFaq(faqId, { isActive }));
}

export async function deleteFaqAction(faqId: string) {
  return runFaqAction(() => FaqService.deleteFaq(faqId));
}

export async function reorderFaqsAction(changes: SortOrderChange[]): Promise<ActionResult> {
  try {
    await Promise.all(changes.map(({ id, sortOrder }) => FaqService.updateFaq(id, { sortOrder })));
    revalidateStoreFaqs();
    refresh();
    return { success: true, message: "Order saved" };
  } catch (error) {
    refresh();
    return { success: false, message: error instanceof ApiError ? error.message : "Something went wrong. Please try again." };
  }
}

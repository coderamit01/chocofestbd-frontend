import { cacheLife, cacheTag } from "next/cache";
import { STORE_FAQS_TAG } from "@/config/store-settings";
import { apiRequest } from "@/lib/api-client";
import type { PublicFaq } from "@/types/store-faq";

export async function getStoreFaqs(): Promise<PublicFaq[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_FAQS_TAG);

  try {
    const { data } = await apiRequest<PublicFaq[]>("/faqs");
    return data ?? [];
  } catch {
    return [];
  }
}

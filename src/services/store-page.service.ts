import { cacheLife, cacheTag } from "next/cache";
import { STORE_PAGES_TAG } from "@/config/pages";
import { apiRequest } from "@/lib/api-client";
import type { PublicPage, PublishedPageLink } from "@/types/page";

export async function getStorePage(slug: string): Promise<PublicPage | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PAGES_TAG);

  try {
    const { data } = await apiRequest<PublicPage>(`/pages/slug/${encodeURIComponent(slug)}`);
    return data ?? null;
  } catch {
    return null;
  }
}

export async function getPublishedPages(): Promise<PublishedPageLink[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(STORE_PAGES_TAG);

  try {
    const { data } = await apiRequest<PublishedPageLink[]>("/pages");
    return data ?? [];
  } catch {
    return [];
  }
}

import type { MetadataRoute } from "next";
import { getSitemap } from "@/lib/sitemap";
import { getStoreSettings } from "@/services/store-setting.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { seo } = await getStoreSettings();
  if (!seo.allowIndexing) return [];

  return (await getSitemap()).entries;
}

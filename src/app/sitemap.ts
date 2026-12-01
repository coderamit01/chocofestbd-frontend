import type { MetadataRoute } from "next";
import { getSitemap } from "@/lib/sitemap";
import { getStoreSettings } from "@/services/store-setting.service";

/** sitemap.xml. Empty while "Search engine indexing" is off in Settings › SEO. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { seo } = await getStoreSettings();
  if (!seo.allowIndexing) return [];

  const { urls, generatedAt } = await getSitemap();
  return urls.map((url) => ({ url, lastModified: generatedAt }));
}

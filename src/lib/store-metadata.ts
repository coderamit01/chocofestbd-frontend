import type { Metadata } from "next";
import { STORE_SITE_URL } from "@/config/site";
import { searchConsoleToken } from "@/lib/tracking";
import type { PublicStoreSettings } from "@/types/store-settings";

const FALLBACK_TITLE = "Chocofest BD | Imported chocolates, coffee & snacks";
const FALLBACK_DESCRIPTION = "Imported chocolates, coffee & snacks";
const FALLBACK_TEMPLATE = "%s | ChocoFest BD";

/**
 * Site-wide metadata from Settings › SEO: the home title, the title template other pages use,
 * the Open Graph and X tags for link previews, indexing, and the Search Console tag from Integrations.
 */
export function storeMetadata({ seo, general, tracking }: PublicStoreSettings): Metadata {
  const googleVerification = searchConsoleToken(tracking.searchConsoleCode);
  const title = seo.metaTitle || FALLBACK_TITLE;
  const template = seo.titleTemplate.includes("%s") ? seo.titleTemplate : FALLBACK_TEMPLATE;
  const description = seo.metaDescription || general.tagline || FALLBACK_DESCRIPTION;
  const siteName = general.storeName || "Chocofest BD";
  const images = seo.ogImage ? [{ url: seo.ogImage, alt: siteName }] : undefined;

  return {
    title: { default: title, template },
    description,
    openGraph: { type: "website", siteName, url: STORE_SITE_URL, title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
    ...(!seo.allowIndexing && { robots: { index: false, follow: false } }),
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}

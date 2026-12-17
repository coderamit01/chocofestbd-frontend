import type { Metadata } from "next";
import { SEO_HOME, SEO_LOCALE, SEO_SITE_NAME } from "@/config/seo";
import { usefulDescription } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site-url";
import { searchConsoleToken } from "@/lib/tracking";
import type { PublicStoreSettings } from "@/types/store-settings";

const FALLBACK_TEMPLATE = "%s | ChocoFest BD";

export function storeMetadata({ seo, general, tracking }: PublicStoreSettings): Metadata {
  const googleVerification = searchConsoleToken(tracking.searchConsoleCode);
  const title = seo.metaTitle || SEO_HOME.title;
  const template = seo.titleTemplate.includes("%s") ? seo.titleTemplate : FALLBACK_TEMPLATE;
  const description = usefulDescription(seo.metaDescription) ?? SEO_HOME.description;
  const siteName = general.storeName || SEO_SITE_NAME;
  const images = seo.ogImage ? [{ url: seo.ogImage, alt: siteName }] : undefined;

  return {
    title: { default: title, template },
    description,
    openGraph: { type: "website", siteName, locale: SEO_LOCALE, title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
    ...(!seo.allowIndexing && { robots: { index: false, follow: false } }),
    ...(googleVerification && { verification: { google: googleVerification } }),
  };
}

export function homeMetadata(settings: PublicStoreSettings): Metadata {
  const { openGraph, twitter, description } = storeMetadata(settings);
  const url = absoluteUrl("/");

  return {
    title: { absolute: settings.seo.metaTitle || SEO_HOME.title },
    description,
    alternates: { canonical: url },
    openGraph: { ...openGraph, url },
    twitter,
  };
}

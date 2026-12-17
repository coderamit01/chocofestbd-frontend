import type { Metadata } from "next";
import {
  NOINDEX,
  SEO_CLOSING_LINES,
  SEO_DESCRIPTION_MAX,
  SEO_DESCRIPTION_MIN,
  SEO_LOCALE,
  SEO_PAGES,
  SEO_SITE_NAME,
  SEO_TITLE_MAX,
  SEO_TITLES,
} from "@/config/seo";
import { absoluteUrl, pagedPath } from "@/lib/site-url";
import { getStoreSettings } from "@/services/store-setting.service";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  customTitle?: string | null;
  image?: string | null;
  imageAlt?: string;
  page?: number;
  noindex?: boolean;
};

const SPEC_TEXT = /^\s*(weight|origin|size|brand|country)\s*:/i;

const squash = (text: string) => text.replace(/\s+/g, " ").trim();

const sameText = (a: string, b: string) => squash(a).toLowerCase() === squash(b).toLowerCase();

export const usefulTitle = (title: string | null | undefined, name: string) =>
  title?.trim() && !sameText(title, name) ? squash(title) : null;

export const usefulDescription = (text: string | null | undefined) =>
  text && squash(text).length >= SEO_DESCRIPTION_MIN && !SPEC_TEXT.test(text) ? squash(text) : null;

export const joinSentences = (parts: (string | null | undefined | false)[]) =>
  [...parts, ...SEO_CLOSING_LINES].reduce<string>((text, part) => {
    if (!part) return text;
    const next = text ? `${text} ${part}` : part;
    return text && next.length > SEO_DESCRIPTION_MAX ? text : next;
  }, "");

const withSiteName = (title: string, template: string) => {
  const full = template.includes("%s") ? template.replace("%s", title) : `${title} | ${SEO_SITE_NAME}`;
  return full.length > SEO_TITLE_MAX ? title : full;
};

export async function seoMetadata(input: SeoInput): Promise<Metadata> {
  const { seo, general } = await getStoreSettings();
  const page = input.page ?? 1;
  const base = input.customTitle ?? input.title;
  const numbered = page > 1 ? SEO_TITLES.page(base, page) : base;
  const title = input.customTitle ? numbered : withSiteName(numbered, seo.titleTemplate);
  const url = absoluteUrl(pagedPath(input.path, page));
  const image = input.image ?? seo.ogImage;
  const images = image ? [{ url: image, alt: input.imageAlt ?? input.title }] : undefined;
  const { description } = input;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: general.storeName || SEO_SITE_NAME, locale: SEO_LOCALE, url, title, description, images },
    twitter: { card: images ? "summary_large_image" : "summary", title, description, images },
    ...(input.noindex && { robots: NOINDEX }),
  };
}

export const staticPageMetadata = (key: keyof typeof SEO_PAGES, extra: Partial<SeoInput> = {}) =>
  seoMetadata({ ...SEO_PAGES[key], ...extra });

export const privateMetadata = (title: string): Metadata => ({ title, robots: NOINDEX });

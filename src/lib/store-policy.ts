import type { Metadata } from "next";
import { storePagePath } from "@/config/pages";
import { SEO_SITE_NAME } from "@/config/seo";
import { joinSentences, seoMetadata, usefulDescription } from "@/lib/seo";
import type { PublicPage } from "@/types/page";
import type { PolicySection, StorePolicy } from "@/types/store-policy";

const PAGE_CONTENT_MIN = 80;

const HEADING = /<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi;

const updatedFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

export const splitPolicyHtml = (html: string): { intro: string; sections: PolicySection[] } => {
  const matches = [...html.matchAll(HEADING)];
  if (!matches.length) return { intro: html.trim(), sections: [] };

  const sections = matches.map((match, index) => {
    const start = (match.index ?? 0) + match[0].length;
    const end = matches[index + 1]?.index ?? html.length;
    return { id: `p${index + 1}`, title: plainText(match[1]), html: html.slice(start, end).trim() };
  });

  return { intro: html.slice(0, matches[0].index).trim(), sections };
};

export const toStorePolicy = (page: PublicPage): StorePolicy => ({
  title: page.title,
  ...splitPolicyHtml(page.content),
  updated: `Last updated ${updatedFormat.format(new Date(page.updatedAt))}`,
});

export const hasPageContent = (page: PublicPage) => plainText(page.content).length >= PAGE_CONTENT_MIN;

const pageSummary = (page: PublicPage) => {
  const text = plainText(page.content.replace(/<\/(h[1-6]|p|li)>/gi, " "));
  return joinSentences([`${page.title} at ${SEO_SITE_NAME}.`, ...(text.match(/[^.!?]+[.!?]+/g) ?? []).slice(0, 3).map((line) => line.trim())]);
};

export const pageMetadata = (page: PublicPage): Promise<Metadata> =>
  seoMetadata({
    title: page.title,
    description: usefulDescription(page.metaDescription) ?? pageSummary(page),
    path: storePagePath(page),
    image: page.thumbnail,
    noindex: !hasPageContent(page),
  });

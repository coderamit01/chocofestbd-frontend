import type { Metadata } from "next";
import type { PolicyCopy, PolicySection, StorePolicy } from "@/types/store-policy";
import type { PublicLegalPages } from "@/types/store-settings";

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

export const toStorePolicy = (copy: PolicyCopy, legal: PublicLegalPages, hours: string): StorePolicy => ({
  ...copy,
  ...splitPolicyHtml(legal[copy.legalKey] ?? ""),
  updated: legal.updatedAt ? `Last updated ${updatedFormat.format(new Date(legal.updatedAt))}` : "",
  helpText: hours ? `We’re here ${hours}.` : "We’re happy to help.",
});

export const policyMetadata = (copy: PolicyCopy): Metadata => ({
  title: `${copy.title} | Chocofest BD`,
  description: copy.description,
});

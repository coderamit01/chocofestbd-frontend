import type { Metadata } from "next";
import { SEO_LIST_LIMIT, SEO_PAGES, SEO_TITLES } from "@/config/seo";
import { LISTING_PAGE_SIZE, LISTING_SEO_FILTER_PARAMS } from "@/config/store-listing";
import { getListingSummary } from "@/lib/listing-summary";
import { joinSentences, seoMetadata, usefulDescription, usefulTitle } from "@/lib/seo";
import { listingPageNumber, listingParam } from "@/lib/store-listing";
import { formatTaka } from "@/lib/utils";
import type { StoreProductQuery } from "@/types/store-catalog";
import type { ListingSearchParams } from "@/types/store-listing";
import type { ListingSummary } from "@/types/store-listing-summary";
import type { ProductRef } from "@/types/store-product";

type ListingSubject = {
  name: string;
  metaTitle: string | null;
  metaDescription: string | null;
  metaImage: string | null;
  description: string | null;
};

type ListingMetadataInput = {
  kind: "category" | "brand";
  subject: ListingSubject;
  path: string;
  query: StoreProductQuery;
  params: ListingSearchParams;
};

const isFiltered = (params: ListingSearchParams) => LISTING_SEO_FILTER_PARAMS.some((key) => listingParam(params[key]));

const isPastEnd = (page: number, total: number) => page > Math.max(1, Math.ceil(total / LISTING_PAGE_SIZE));

const nameList = (refs: ProductRef[], except: string) => {
  const names = refs.map((ref) => ref.name).filter((name) => name.toLowerCase() !== except.toLowerCase());
  return names.slice(0, SEO_LIST_LIMIT).join(", ");
};

const describe = (kind: ListingMetadataInput["kind"], name: string, { total, minPrice, brands, categories }: ListingSummary) => {
  const products = `${total} ${total === 1 ? "product" : "products"}${minPrice ? ` from ${formatTaka(minPrice)}` : ""}`;
  if (kind === "brand") {
    const types = nameList(categories, name);
    return joinSentences([`Buy ${name} products in Bangladesh: ${products}.`, types && `Browse ${types}.`]);
  }
  const makers = nameList(brands, name);
  return joinSentences([`Shop ${name} in Bangladesh: ${products}.`, makers && `Brands include ${makers}.`]);
};

export async function listingMetadata({ kind, subject, path, query, params }: ListingMetadataInput): Promise<Metadata> {
  const summary = await getListingSummary(query);
  const page = listingPageNumber(params);

  return seoMetadata({
    title: SEO_TITLES[kind](subject.name),
    customTitle: usefulTitle(subject.metaTitle, subject.name),
    description:
      usefulDescription(subject.metaDescription) ?? usefulDescription(subject.description) ?? describe(kind, subject.name, summary),
    path,
    page,
    image: subject.metaImage,
    imageAlt: subject.name,
    noindex: !summary.total || isFiltered(params) || isPastEnd(page, summary.total),
  });
}

export async function shopMetadata(params: ListingSearchParams): Promise<Metadata> {
  const { total } = await getListingSummary({});
  const page = listingPageNumber(params);
  const search = listingParam(params.q);

  return seoMetadata({
    ...SEO_PAGES.shop,
    ...(search && { title: `Search results for “${search}”` }),
    page,
    noindex: isFiltered(params) || isPastEnd(page, total),
  });
}

import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BrandListing } from "@/components/store/listing/brand-listing";
import { ListingSkeleton } from "@/components/store/listing/listing-skeleton";
import { LISTING_BRAND_NOT_FOUND_TITLE, brandHref } from "@/config/store-listing";
import { listingMetadata, listingTitle } from "@/lib/store-listing";
import { getStoreBrand } from "@/services/store-brand.service";
import type { ListingSearchParams } from "@/types/store-listing";

type BrandPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<ListingSearchParams>;
};

export async function generateMetadata({ params }: BrandPageProps, parent: ResolvingMetadata): Promise<Metadata> {
  const brand = await getStoreBrand((await params).slug);
  if (!brand) return { title: listingTitle(LISTING_BRAND_NOT_FOUND_TITLE) };
  return listingMetadata({ title: brand.name, ...brand, fallbackImages: (await parent).openGraph?.images });
}

async function BrandContent({ params, searchParams }: BrandPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const brand = await getStoreBrand(slug);
  if (!brand) notFound();

  return <BrandListing brand={brand} path={brandHref(brand.slug)} params={query} />;
}

export default function BrandPage(props: BrandPageProps) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <BrandContent {...props} />
    </Suspense>
  );
}

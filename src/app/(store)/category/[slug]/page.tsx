import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BrandListing } from "@/components/store/listing/brand-listing";
import { CategoryListing } from "@/components/store/listing/category-listing";
import { ListingSkeleton } from "@/components/store/listing/listing-skeleton";
import { categoryHref } from "@/config/store-categories";
import { LISTING_NOT_FOUND_TITLE } from "@/config/store-listing";
import { listingMetadata, listingTitle } from "@/lib/store-listing";
import { getStoreBrand } from "@/services/store-brand.service";
import { getStoreCategory } from "@/services/store-category.service";
import type { ListingSearchParams } from "@/types/store-listing";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<ListingSearchParams>;
};

async function resolveListing(slug: string) {
  const category = await getStoreCategory(slug);
  if (category) return { category, brand: null };
  return { category: null, brand: await getStoreBrand(slug) };
}

export async function generateMetadata({ params }: CategoryPageProps, parent: ResolvingMetadata): Promise<Metadata> {
  const { category, brand } = await resolveListing((await params).slug);
  const subject = category ?? brand;
  if (!subject) return { title: listingTitle(LISTING_NOT_FOUND_TITLE) };
  return listingMetadata({ title: subject.name, ...subject, fallbackImages: (await parent).openGraph?.images });
}

async function CategoryContent({ params, searchParams }: CategoryPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const { category, brand } = await resolveListing(slug);

  if (category) return <CategoryListing category={category} params={query} />;
  if (brand) return <BrandListing brand={brand} path={categoryHref(brand.slug)} params={query} />;
  notFound();
}

export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<ListingSkeleton />}>
      <CategoryContent {...props} />
    </Suspense>
  );
}

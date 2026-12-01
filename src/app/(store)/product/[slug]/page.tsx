import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetailSkeleton } from "@/components/store/product-detail/product-detail-skeleton";
import { ProductDetailView } from "@/components/store/product-detail/product-detail-view";
import { PRODUCT_RAIL_SIZE, PRODUCT_REVIEW_LIMIT } from "@/config/store-product-detail";
import { productShareUrl } from "@/lib/store-product-detail";
import { getStoreProduct, getStoreProducts } from "@/services/store-product.service";
import { getProductReviews } from "@/services/store-review.service";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getStoreProduct((await params).slug);
  if (!product) return { title: "Product not found" };

  const title = product.metaTitle ?? product.name;
  const description = product.metaDescription ?? product.shortDescription ?? undefined;
  const url = productShareUrl(product);
  const image = { url: product.metaImage ?? product.image, alt: product.name };

  return {
    // A custom meta title is used as written; the product name gets the title template from Settings › SEO
    title: product.metaTitle ? { absolute: product.metaTitle } : product.name,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "Chocofest BD", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

async function ProductContent({ params }: PageProps<"/product/[slug]">) {
  const product = await getStoreProduct((await params).slug);
  if (!product) notFound();

  const [reviews, related] = await Promise.all([
    getProductReviews(product.id, { limit: PRODUCT_REVIEW_LIMIT }),
    product.category
      ? getStoreProducts({ category: product.category.slug, limit: PRODUCT_RAIL_SIZE + 1 })
      : Promise.resolve([]),
  ]);

  return (
    <ProductDetailView
      product={product}
      reviews={reviews}
      related={related.filter((item) => item.id !== product.id).slice(0, PRODUCT_RAIL_SIZE)}
    />
  );
}

export default function ProductPage(props: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductContent {...props} />
    </Suspense>
  );
}

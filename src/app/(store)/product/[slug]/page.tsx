import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/seo/json-ld";
import { ProductDetailSkeleton } from "@/components/store/product-detail/product-detail-skeleton";
import { ProductDetailView } from "@/components/store/product-detail/product-detail-view";
import { PRODUCT_RAIL_SIZE, PRODUCT_REVIEW_LIMIT } from "@/config/store-product-detail";
import { productDescription, productMetadata } from "@/lib/product-metadata";
import { productData } from "@/lib/structured-data";
import { getStoreBoughtTogether, getStoreProduct, getStoreProducts } from "@/services/store-product.service";
import { getProductReviews } from "@/services/store-review.service";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const product = await getStoreProduct((await params).slug);
  return product ? productMetadata(product) : { title: "Product not found" };
}

async function ProductContent({ params }: PageProps<"/product/[slug]">) {
  const product = await getStoreProduct((await params).slug);
  if (!product) notFound();

  const [reviews, related, boughtTogether] = await Promise.all([
    getProductReviews(product.id, { limit: PRODUCT_REVIEW_LIMIT }),
    product.category
      ? getStoreProducts({ category: product.category.slug, limit: PRODUCT_RAIL_SIZE + 1 })
      : Promise.resolve([]),
    getStoreBoughtTogether(product.id),
  ]);

  return (
    <>
      <JsonLd data={productData(product, productDescription(product), reviews)} />
      <ProductDetailView
        product={product}
        reviews={reviews}
        related={related.filter((item) => item.id !== product.id).slice(0, PRODUCT_RAIL_SIZE)}
        boughtTogether={boughtTogether}
      />
    </>
  );
}

export default function ProductPage(props: PageProps<"/product/[slug]">) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductContent {...props} />
    </Suspense>
  );
}

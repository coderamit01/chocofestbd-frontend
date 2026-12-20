import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { STORE_ROUTES } from "@/config/store-header";
import { toProductSnapshot } from "@/lib/store-catalog";
import { categoryHref, productBreadcrumbs } from "@/lib/store-product-detail";
import { discountPercent } from "@/lib/store-product";
import type { StoreReviewPage } from "@/types/store-catalog";
import { isInStock } from "@/lib/store-product";
import type { ProductDetail, ProductListItem, ProductSummary } from "@/types/store-product";
import { BoughtTogether } from "./bought-together";
import { ProductDetailProvider } from "./product-detail-provider";
import { ProductDetailsSection } from "./product-details-section";
import { ProductGallery } from "./product-gallery";
import { ProductInfo } from "./product-info";
import { ProductReviewsSection } from "./product-reviews-section";
import { ProductSectionNav } from "./product-section-nav";
import { RecentlyViewed } from "./recently-viewed";
import { RelatedProducts } from "./related-products";

type ProductDetailViewProps = {
  product: ProductDetail;
  reviews: StoreReviewPage;
  related: ProductSummary[];
  boughtTogether: ProductListItem[];
};

export function ProductDetailView({ product, reviews, related, boughtTogether }: ProductDetailViewProps) {
  const snapshot = toProductSnapshot(product);
  const listHref = product.category ? categoryHref(product.category) : STORE_ROUTES.shop;

  return (
    <ProductDetailProvider product={snapshot}>
      <PageContainer page>
        <Breadcrumbs className="max-[900px]:hidden" items={productBreadcrumbs(product)} />
        <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] items-start gap-7 pt-2 max-[900px]:grid-cols-1 max-[900px]:gap-0 max-[900px]:pt-0">
          <ProductGallery images={product.images} discount={discountPercent(product)} tag={product.tag} backHref={listHref} />
          <ProductInfo product={product} />
        </div>
        {boughtTogether.length > 0 && isInStock(snapshot) && (
          <BoughtTogether product={snapshot} brand={product.brand?.name ?? null} items={boughtTogether} />
        )}
        <ProductSectionNav reviewCount={reviews.reviewCount} />
        <div className="mt-[18px] grid grid-cols-1 gap-[18px] max-[900px]:gap-3">
          <ProductDetailsSection product={product} />
          <ProductReviewsSection productId={product.id} initial={reviews} />
        </div>
        <RelatedProducts products={related} moreHref={listHref} />
        <RecentlyViewed product={snapshot} />
      </PageContainer>
    </ProductDetailProvider>
  );
}

import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";
import { PageHero } from "@/components/store/ui/page-hero";
import { ProductGrid } from "@/components/store/ui/product-grid";
import { LISTING_EAGER_IMAGES, NEW_ARRIVALS_PAGE } from "@/config/store-listing";
import { staticPageMetadata } from "@/lib/seo";
import { itemListData } from "@/lib/structured-data";
import { getStoreProducts } from "@/services/store-product.service";

export const generateMetadata = () => staticPageMetadata("newArrivals");

export default async function NewArrivalsPage() {
  const products = await getStoreProducts({ sortBy: "newest", limit: NEW_ARRIVALS_PAGE.limit });

  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: NEW_ARRIVALS_PAGE.title }]} />
      <PageHero title={NEW_ARRIVALS_PAGE.title} description={NEW_ARRIVALS_PAGE.description} />
      {products.length > 0 && <JsonLd data={itemListData(NEW_ARRIVALS_PAGE.title, products)} />}
      <ProductGrid products={products} eagerCount={LISTING_EAGER_IMAGES} />
    </PageContainer>
  );
}

import { SectionMoreLink } from "@/components/store/home/section-more-link";
import { PageSection } from "@/components/store/ui/page-section";
import { ProductGrid } from "@/components/store/ui/product-grid";
import { DEAL_PRODUCT_LIMIT, DEAL_SOURCE_LIMIT } from "@/config/store-offers";
import { pickDeals } from "@/lib/store-offers";
import { getStoreProducts } from "@/services/store-product.service";

export async function DealProducts() {
  const products = await getStoreProducts({ sortBy: "popular", limit: DEAL_SOURCE_LIMIT });
  const deals = pickDeals(products, DEAL_PRODUCT_LIMIT);

  if (!deals.length) return null;

  return (
    <PageSection title="On sale now" action={<SectionMoreLink href="/shop" label="Filter all deals" />}>
      <ProductGrid products={deals} />
    </PageSection>
  );
}

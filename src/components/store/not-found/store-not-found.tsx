import { PageContainer } from "@/components/store/ui/page-container";
import { PageSection } from "@/components/store/ui/page-section";
import { ProductGrid } from "@/components/store/ui/product-grid";
import { NOT_FOUND_PICK_LIMIT } from "@/config/store-not-found";
import { toProductSnapshot } from "@/lib/store-catalog";
import { getStoreProducts } from "@/services/store-product.service";
import { NotFoundMessage } from "./not-found-message";

export async function StoreNotFound() {
  const picks = await getStoreProducts({ sortBy: "popular", limit: NOT_FOUND_PICK_LIMIT });

  return (
    <PageContainer page>
      <NotFoundMessage />
      {picks.length > 0 && (
        <PageSection title="Popular right now">
          <ProductGrid products={picks.map(toProductSnapshot)} />
        </PageSection>
      )}
    </PageContainer>
  );
}

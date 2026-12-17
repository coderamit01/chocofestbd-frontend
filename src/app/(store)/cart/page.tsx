import { CartEmpty } from "@/components/store/cart/cart-empty";
import { CartView } from "@/components/store/cart/cart-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { EMPTY_CART_PICK_LIMIT, UPSELL_LIMIT, UPSELL_MAX_PRICE } from "@/config/store-cart";
import { getDeliveryZones, getPaymentOptions } from "@/services/store-checkout.service";
import { getStoreProducts } from "@/services/store-product.service";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Your cart");

export default async function CartPage() {
  const [zones, payments, upsell, picks] = await Promise.all([
    getDeliveryZones(),
    getPaymentOptions(),
    getStoreProducts({ sortBy: "popular", maxPrice: UPSELL_MAX_PRICE, inStock: true, limit: UPSELL_LIMIT * 2 }),
    getStoreProducts({ sortBy: "popular", inStock: true, limit: EMPTY_CART_PICK_LIMIT }),
  ]);

  return (
    <PageContainer page>
      <CartView
        zones={zones}
        payments={payments.map((payment) => payment.id)}
        upsell={upsell}
        empty={<CartEmpty products={picks} />}
      />
    </PageContainer>
  );
}

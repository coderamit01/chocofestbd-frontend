import { CheckoutHeader } from "@/components/store/checkout/checkout-header";
import { CheckoutView } from "@/components/store/checkout/checkout-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { getDeliveryZones, getDistricts, getPaymentOptions } from "@/services/store-checkout.service";
import { getStoreSettings } from "@/services/store-setting.service";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Checkout");

export default async function CheckoutPage() {
  const [zones, payments, districts, { paymentNote }] = await Promise.all([getDeliveryZones(), getPaymentOptions(), getDistricts(), getStoreSettings()]);

  return (
    <PageContainer page>
      <CheckoutHeader />
      <CheckoutView zones={zones} payments={payments} message={paymentNote} districts={districts} />
    </PageContainer>
  );
}

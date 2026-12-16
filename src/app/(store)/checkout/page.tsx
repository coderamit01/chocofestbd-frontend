import type { Metadata } from "next";
import { CheckoutHeader } from "@/components/store/checkout/checkout-header";
import { CheckoutView } from "@/components/store/checkout/checkout-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { getDeliveryZones, getDistricts, getPaymentOptions } from "@/services/store-checkout.service";
import { getStoreSettings } from "@/services/store-setting.service";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Add your delivery address, pick a delivery option and pay with cash on delivery, bKash or Nagad.",
};

export default async function CheckoutPage() {
  const [zones, payments, districts, { paymentNote }] = await Promise.all([getDeliveryZones(), getPaymentOptions(), getDistricts(), getStoreSettings()]);

  return (
    <PageContainer page>
      <CheckoutHeader />
      <CheckoutView zones={zones} payments={payments} message={paymentNote} districts={districts} />
    </PageContainer>
  );
}

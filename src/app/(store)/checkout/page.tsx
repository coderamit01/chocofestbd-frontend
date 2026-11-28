import type { Metadata } from "next";
import { CheckoutHeader } from "@/components/store/checkout/checkout-header";
import { CheckoutView } from "@/components/store/checkout/checkout-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { getDeliveryZones, getDistricts, getPaymentOptions } from "@/services/store-checkout.service";

export const metadata: Metadata = {
  title: "Checkout | Chocofest BD",
  description: "Add your delivery address, pick a delivery option and pay with cash on delivery, bKash or Nagad.",
};

export default async function CheckoutPage() {
  const [zones, payments, districts] = await Promise.all([getDeliveryZones(), getPaymentOptions(), getDistricts()]);

  return (
    <PageContainer page>
      <CheckoutHeader />
      <CheckoutView zones={zones} payments={payments} districts={districts} />
    </PageContainer>
  );
}

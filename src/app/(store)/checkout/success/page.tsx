import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderSuccessView } from "@/components/store/checkout/order-success-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { toStoreContact } from "@/lib/store-settings";
import { getStoreSettings } from "@/services/store-setting.service";

export const metadata: Metadata = {
  title: "Order placed | Chocofest BD",
  description: "Thank you for your order. Here is what happens next.",
  robots: { index: false },
};

export default async function CheckoutSuccessPage() {
  const { general } = await getStoreSettings();

  return (
    <PageContainer page>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <OrderSuccessView contact={toStoreContact(general)} />
      </Suspense>
    </PageContainer>
  );
}

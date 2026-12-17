import { Suspense } from "react";
import { OrderSuccessView } from "@/components/store/checkout/order-success-view";
import { PageContainer } from "@/components/store/ui/page-container";
import { toStoreContact } from "@/lib/store-settings";
import { getStoreSettings } from "@/services/store-setting.service";
import { privateMetadata } from "@/lib/seo";

export const metadata = privateMetadata("Order placed");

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

import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderSuccessView } from "@/components/store/checkout/order-success-view";
import { PageContainer } from "@/components/store/ui/page-container";

export const metadata: Metadata = {
  title: "Order placed | Chocofest BD",
  description: "Thank you for your order. Here is what happens next.",
  robots: { index: false },
};

export default function CheckoutSuccessPage() {
  return (
    <PageContainer page>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <OrderSuccessView />
      </Suspense>
    </PageContainer>
  );
}

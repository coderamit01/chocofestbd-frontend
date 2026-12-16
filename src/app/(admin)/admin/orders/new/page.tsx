import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderCreatePage } from "@/components/admin/order-create/order-create-page";
import { OrderCreateSkeleton } from "@/components/admin/order-create/order-create-skeleton";

export const metadata: Metadata = {
  title: "New order | Chocofest BD",
};

export default function NewOrderPage() {
  return (
    <Suspense fallback={<OrderCreateSkeleton />}>
      <OrderCreatePage />
    </Suspense>
  );
}

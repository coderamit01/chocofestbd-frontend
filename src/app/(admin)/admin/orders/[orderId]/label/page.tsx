import type { Metadata } from "next";
import { Suspense } from "react";
import { InvoiceSkeleton } from "@/components/admin/invoice/invoice-skeleton";
import { ParcelLabelPage } from "@/components/admin/parcel-label/parcel-label-page";

export const metadata: Metadata = {
  title: "Parcel label | Chocofest BD",
};

type LabelPageProps = {
  params: Promise<{ orderId: string }>;
};

async function LabelSection({ params }: LabelPageProps) {
  const { orderId } = await params;
  return <ParcelLabelPage orderId={orderId} />;
}

export default function OrderLabelPage({ params }: LabelPageProps) {
  return (
    <Suspense fallback={<InvoiceSkeleton />}>
      <LabelSection params={params} />
    </Suspense>
  );
}

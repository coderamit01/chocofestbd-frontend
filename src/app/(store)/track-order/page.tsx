import { Suspense } from "react";
import type { Metadata } from "next";
import { TrackOrder } from "@/components/store/track/track-order";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";

export const metadata: Metadata = {
  title: "Track order | Chocofest BD",
};

const firstParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

async function TrackOrderFromQuery({ searchParams }: Pick<PageProps<"/track-order">, "searchParams">) {
  const { order, phone } = await searchParams;
  return <TrackOrder initialOrder={firstParam(order)} initialPhone={firstParam(phone)} />;
}

export default function TrackOrderPage({ searchParams }: PageProps<"/track-order">) {
  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Track order" }]} />
      <Suspense fallback={<TrackOrder />}>
        <TrackOrderFromQuery searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}

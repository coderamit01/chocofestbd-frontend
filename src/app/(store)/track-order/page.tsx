import { Suspense } from "react";
import { staticPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { TrackOrder } from "@/components/store/track/track-order";
import { Breadcrumbs } from "@/components/store/ui/breadcrumbs";
import { PageContainer } from "@/components/store/ui/page-container";

export async function generateMetadata({ searchParams }: PageProps<"/track-order">): Promise<Metadata> {
  const { order } = await searchParams;
  return staticPageMetadata("trackOrder", { noindex: Boolean(order) });
}

const firstParam = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

async function TrackOrderFromQuery({ searchParams }: Pick<PageProps<"/track-order">, "searchParams">) {
  const { order, phone } = await searchParams;
  return <TrackOrder initialOrder={firstParam(order)} initialPhone={firstParam(phone)} />;
}

export default function TrackOrderPage({ searchParams }: PageProps<"/track-order">) {
  return (
    <PageContainer page>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Track order" }]} />
      <Suspense fallback={<span className="skel mt-2.5 block h-[470px] w-[380px] max-w-full rounded-[20px]" />}>
        <TrackOrderFromQuery searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}

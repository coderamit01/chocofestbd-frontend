import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PolicyPage } from "@/components/store/policy/policy-page";
import { pageMetadata } from "@/lib/store-policy";
import { getStorePage } from "@/services/store-page.service";

type StorePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const page = await getStorePage(decodeURIComponent((await params).slug));
  return page ? pageMetadata(page) : {};
}

async function StorePageContent({ params }: StorePageProps) {
  const page = await getStorePage(decodeURIComponent((await params).slug));

  if (!page) notFound();

  return <PolicyPage page={page} />;
}

export default function StorePage(props: StorePageProps) {
  return (
    <Suspense>
      <StorePageContent {...props} />
    </Suspense>
  );
}

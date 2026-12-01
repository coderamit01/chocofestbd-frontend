import type { Metadata } from "next";
import { AppToaster } from "@/components/shared/app-toaster";
import { StoreFooter } from "@/components/store/footer/store-footer";
import { StoreHeader } from "@/components/store/header/store-header";
import { ScrollToTop } from "@/components/store/shared/scroll-to-top";
import { StoreTrackingTags } from "@/components/store/shared/store-tracking-tags";
import { storeMetadata } from "@/lib/store-metadata";
import { getStoreSettings } from "@/services/store-setting.service";

/** Title, description and share image from Settings › SEO. Pages with their own (like products) override these. */
export async function generateMetadata(): Promise<Metadata> {
  return storeMetadata(await getStoreSettings());
}

export default function StoreLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <StoreHeader />
      <main className="flex-1">{children}</main>
      <StoreFooter />
      <ScrollToTop />
      <AppToaster />
      <StoreTrackingTags />
    </div>
  );
}

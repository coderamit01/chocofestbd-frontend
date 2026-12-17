import type { ReactNode } from "react";
import { AppToaster } from "@/components/shared/app-toaster";
import { StoreFooter } from "@/components/store/footer/store-footer";
import { StoreHeader } from "@/components/store/header/store-header";
import { ScrollToTop } from "@/components/store/shared/scroll-to-top";
import { StoreTrackingTags } from "@/components/store/shared/store-tracking-tags";

export function StoreShell({ children }: { children: ReactNode }) {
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

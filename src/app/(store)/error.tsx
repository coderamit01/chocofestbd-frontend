"use client";

import { PageContainer } from "@/components/store/ui/page-container";
import { StoreButton } from "@/components/store/ui/store-button";

export default function StoreError({ reset }: { error: Error; reset: () => void }) {
  return (
    <PageContainer page className="flex flex-col items-center gap-3.5 pt-20 text-center">
      <h1 className="m-0 font-heading text-[28px] leading-[1.2] font-bold text-ink">We could not load this page</h1>
      <p className="m-0 max-w-[460px] font-sans text-[15px] leading-[1.6] text-ink-2">
        Something went wrong on our side. Please try again in a moment.
      </p>
      <StoreButton onClick={reset}>Try again</StoreButton>
    </PageContainer>
  );
}

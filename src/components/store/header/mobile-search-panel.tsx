"use client";

import { useHeader } from "./header-provider";
import { SearchForm } from "./search-form";

export function MobileSearchPanel() {
  const { mobileSearchOpen, closeMobileSearch } = useHeader();
  if (!mobileSearchOpen) return null;

  return (
    <div
      onSubmit={closeMobileSearch}
      className="fixed right-3 bottom-[calc(104px+env(safe-area-inset-bottom))] left-3 z-61 hidden animate-sbn-up rounded-[20px] bg-white p-2.5 shadow-[0_12px_32px_rgba(61,17,4,.18)] max-[900px]:block"
    >
      <SearchForm autoFocus />
    </div>
  );
}

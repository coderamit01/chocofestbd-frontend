"use client";

import { Icon } from "@/components/shared/icon";
import { useHeader } from "./header-provider";
import { SearchForm } from "./search-form";
import { useOverlay } from "./use-overlay";

export function MobileSearchPanel({ popularSearches }: { popularSearches: string[] }) {
  const { mobileSearchOpen, closeMobileSearch } = useHeader();
  useOverlay<HTMLDivElement>(mobileSearchOpen, closeMobileSearch);

  if (!mobileSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
      className="fixed inset-0 z-[70] hidden animate-fade-in flex-col bg-white max-[900px]:flex"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#f0ebe6] px-4 pt-[calc(14px+env(safe-area-inset-top))] pb-3">
        <b className="font-heading text-lg leading-none font-bold text-ink">Search</b>
        <button
          type="button"
          aria-label="Close search"
          onClick={closeMobileSearch}
          className="flex size-10 cursor-pointer items-center justify-center rounded-full border-0 bg-surface-2 text-ink transition-colors hover:bg-surface-3"
        >
          <Icon name="close" size={18} strokeWidth={2} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain px-4 pt-3 pb-[calc(24px+env(safe-area-inset-bottom))]">
        <SearchForm withSuggestions inline autoFocus popularSearches={popularSearches} onNavigate={closeMobileSearch} />
      </div>
    </div>
  );
}

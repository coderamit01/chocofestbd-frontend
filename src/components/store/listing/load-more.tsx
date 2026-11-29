"use client";

import { useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { StoreButton } from "@/components/store/ui/store-button";

type LoadMoreProps = {
  shown: number;
  total: number;
  href?: string;
};

/** Start loading a little before the bottom, so new products are ready when the shopper gets there. */
const PRELOAD_MARGIN = "600px 0px";

export function LoadMore({ shown, total, href }: LoadMoreProps) {
  const router = useRouter();
  const sentinel = useRef<HTMLDivElement>(null);
  const [isLoading, startLoading] = useTransition();

  useEffect(() => {
    const node = sentinel.current;
    if (!href || !node || isLoading) return;

    // A fresh observer for each next page: if the new products still don't fill the screen, it loads again.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // replace, not push: scrolling shouldn't fill the back button with one entry per page
        startLoading(() => router.replace(href, { scroll: false }));
      },
      { rootMargin: PRELOAD_MARGIN },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [href, isLoading, router]);

  return (
    <div ref={sentinel} className="flex flex-col items-center gap-2.5 pt-[18px] pb-1 font-sans text-[13px] text-[#8a7f79]">
      <span aria-live="polite">{isLoading ? "Loading more products…" : `Showing ${shown} of ${total}`}</span>
      <span
        role="progressbar"
        aria-label="Products shown"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={shown}
        className="h-1 w-[220px] overflow-hidden rounded-[9px] bg-[#ebe4de]"
      >
        <i
          className={isLoading ? "block h-full w-1/3 animate-pulse rounded-[9px] bg-brand" : "block h-full rounded-[9px] bg-brand"}
          style={isLoading ? undefined : { width: `${total ? (shown / total) * 100 : 0}%` }}
        />
      </span>
      {/* Without JavaScript there is no scroll loading, so keep the plain link */}
      {href && (
        <noscript>
          <StoreButton href={href} scroll={false} variant="ghost">
            Load more products
          </StoreButton>
        </noscript>
      )}
    </div>
  );
}

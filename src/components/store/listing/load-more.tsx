"use client";

import { useEffect, useRef, useState } from "react";
import { StoreButton } from "@/components/store/ui/store-button";

type LoadMoreProps = {
  shown: number;
  total: number;
  onLoad?: () => Promise<void>;
};

type LoadState = "idle" | "loading" | "failed";

const PRELOAD_MARGIN = "600px 0px";

const STATUS_TEXT: Record<Exclude<LoadState, "idle">, string> = {
  loading: "Loading more products…",
  failed: "Could not load more products",
};

export function LoadMore({ shown, total, onLoad }: LoadMoreProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<LoadState>("idle");
  const loading = state === "loading";

  const load = async () => {
    if (!onLoad || loading) return;
    setState("loading");
    try {
      await onLoad();
      setState("idle");
    } catch {
      setState("failed");
    }
  };

  useEffect(() => {
    const node = sentinel.current;
    if (!onLoad || !node || state !== "idle") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void load();
      },
      { rootMargin: PRELOAD_MARGIN },
    );

    observer.observe(node);
    return () => observer.disconnect();
  });

  return (
    <div ref={sentinel} className="flex flex-col items-center gap-2.5 pt-[18px] pb-1 font-sans text-[13px] text-[#8a7f79]">
      <span aria-live="polite">{state === "idle" ? `Showing ${shown} of ${total}` : STATUS_TEXT[state]}</span>
      <span
        role="progressbar"
        aria-label="Products shown"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={shown}
        className="h-1 w-[220px] overflow-hidden rounded-[9px] bg-[#ebe4de]"
      >
        <i
          className={loading ? "block h-full w-1/3 animate-pulse rounded-[9px] bg-brand" : "block h-full rounded-[9px] bg-brand"}
          style={loading ? undefined : { width: `${total ? (shown / total) * 100 : 0}%` }}
        />
      </span>
      {state === "failed" && (
        <StoreButton variant="ghost" size="sm" onClick={load}>
          Try again
        </StoreButton>
      )}
    </div>
  );
}

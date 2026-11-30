"use client";

import Link from "next/link";
import { cn } from "cn";
import { Icon } from "@/components/shared/icon";
import { BOTTOM_NAV_LEFT, BOTTOM_NAV_RIGHT } from "@/config/store-header";
import { useCartCount } from "@/hooks/use-store-cart";
import type { BottomNavItem } from "@/types/store";
import { useHeader } from "./header-provider";
import { isActivePath } from "./is-active-path";

const ITEM_CLASS =
  "group relative flex h-[54px] min-w-0 flex-[1_1_0] flex-col items-center justify-center gap-1 rounded-2xl font-sans text-[11px] leading-none font-medium text-[#8a7f79] no-underline [-webkit-tap-highlight-color:transparent] hover:text-[#8a7f79] focus-visible:outline-none";

const ON_CLASS =
  "font-semibold text-[#c2410c] hover:text-[#c2410c] after:absolute after:-bottom-[5px] after:left-1/2 after:h-[3px] after:w-[18px] after:-translate-x-1/2 after:rounded-[3px] after:bg-brand after:content-['']";

function NavIcon({ path, on, badge }: { path: string; on: boolean; badge?: number }) {
  return (
    <span
      className={cn(
        "relative flex h-[30px] w-[46px] items-center justify-center rounded-full transition-[background-color,color,transform] duration-200 group-hover:bg-[#f6f1ed] group-hover:text-[#5f5450] group-focus-visible:shadow-[0_0_0_3px_rgba(238,86,21,.28)] group-active:scale-[.92]",
        on && "bg-[#fff1e8] text-brand group-hover:bg-[#fff1e8] group-hover:text-brand",
      )}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        fillOpacity={on ? 0.18 : 0}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
      {!!badge && (
        <span className="absolute -top-1 right-[3px] box-border h-[18px] min-w-[18px] rounded-full border-2 border-white bg-brand px-[5px] text-center font-sans text-[10px] leading-[14px] font-semibold text-white">
          {badge}
        </span>
      )}
    </span>
  );
}

export function BottomNav({ pathname }: { pathname: string | null }) {
  const { panel, openPanel, mobileSearchOpen, toggleMobileSearch, closeMobileSearch } = useHeader();
  const count = useCartCount();

  const renderItem = (item: BottomNavItem) => {
    const on = [item.href, ...(item.activePaths ?? [])].some((path) => isActivePath(pathname, path));

    if (item.key === "cart") {
      return (
        <button
          key={item.key}
          type="button"
          aria-label={`${item.label}, ${count} items`}
          aria-expanded={panel === "cart"}
          onClick={() => openPanel("cart")}
          className={cn(ITEM_CLASS, "cursor-pointer border-0 bg-transparent p-0", on && ON_CLASS)}
        >
          <NavIcon path={item.icon} on={on} badge={count} />
          {item.label}
        </button>
      );
    }

    return (
      <Link
        key={item.key}
        href={item.href}
        aria-current={on ? "page" : undefined}
        onClick={closeMobileSearch}
        className={cn(ITEM_CLASS, on && ON_CLASS)}
      >
        <NavIcon path={item.icon} on={on} />
        {item.label}
      </Link>
    );
  };

  return (
    <div className="fixed right-3 bottom-[calc(12px+env(safe-area-inset-bottom))] left-3 z-60 hidden h-[68px] drop-shadow-[0_8px_18px_rgba(61,17,4,.13)] max-[900px]:block">
      <button
        type="button"
        aria-label="Search products"
        aria-expanded={mobileSearchOpen}
        onClick={toggleMobileSearch}
        className={cn(
          "absolute top-[-33px] left-1/2 z-2 flex size-[54px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border-0 p-0 text-white transition-[transform,background-color] duration-200 focus-visible:shadow-[0_0_0_4px_rgba(238,86,21,.35)] focus-visible:outline-none active:scale-[.94]",
          mobileSearchOpen
            ? "bg-choco shadow-[0_8px_18px_-4px_rgba(61,17,4,.45)]"
            : "bg-brand shadow-[0_8px_20px_rgba(238,86,21,.38)] hover:bg-[#dc4a0c]",
        )}
      >
        <Icon name="search" size={22} strokeWidth={2.3} />
      </button>
      <nav
        aria-label="Main navigation"
        className="flex h-[68px] items-center justify-between gap-0.5 rounded-3xl bg-white px-1.5 mask-notch"
      >
        {BOTTOM_NAV_LEFT.map(renderItem)}
        <span className="relative block flex-[0_0_120px] self-stretch">
          <span className="pointer-events-none absolute right-0 bottom-[11px] left-0 text-center font-sans text-[11px] leading-none font-medium text-[#8a7f79]">
            Search
          </span>
        </span>
        {BOTTOM_NAV_RIGHT.map(renderItem)}
      </nav>
    </div>
  );
}

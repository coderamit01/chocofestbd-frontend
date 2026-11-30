"use client";

import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "cn";
import { SEARCH_PLACEHOLDER, STICKY_HEADER_OFFSET, STORE_ROUTES } from "@/config/store-header";
import { useCartSummary } from "@/hooks/use-store-cart";
import { useStoreWishlist } from "@/hooks/use-store-wishlist";
import { formatTaka } from "@/lib/utils";
import { CategoriesIcon } from "./categories-icon";
import { useHeader } from "./header-provider";
import { useStoreAccount } from "./use-store-account";

const ICON_LINK_CLASS =
  "flex size-11 items-center justify-center rounded-[12px] text-[#3f3531] no-underline transition-[background-color,color] duration-150 hover:bg-[#f6f3f0] hover:text-brand focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[rgba(238,86,21,.35)]";

function Svg({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <span
      aria-hidden="true"
      className="absolute -top-2 -right-2.5 box-content h-4 min-w-4 rounded-full border-2 border-white bg-brand px-1 text-center font-sans text-[10px] leading-4 font-semibold text-white"
    >
      {count}
    </span>
  );
}

function useStuck() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const update = () => setStuck(window.scrollY > STICKY_HEADER_OFFSET);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return stuck;
}

export function StickyHeader() {
  const stuck = useStuck();
  const { openPanel } = useHeader();
  const { count, subtotal } = useCartSummary();
  const { count: wishCount } = useStoreWishlist();
  const account = useStoreAccount();

  if (!stuck) return null;

  const subtotalText = formatTaka(subtotal);

  return (
    <div
      role="banner"
      className="fixed top-0 right-0 left-0 z-55 animate-sticky-in border-b border-[#f0e8e2] bg-white/94 font-sans text-ink shadow-[0_10px_30px_-14px_rgba(61,17,4,.28)] backdrop-blur-[12px] backdrop-saturate-[1.4] motion-reduce:animate-none"
    >
      <div className="mx-auto flex h-[68px] w-full max-w-[1320px] items-center gap-4 px-6 max-[900px]:h-[60px] max-[900px]:gap-2.5 max-[900px]:px-4">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => openPanel("menu")}
          className="relative order-3 hidden size-11 flex-none cursor-pointer items-center justify-center rounded-[12px] border-0 bg-[#f6f3f0] text-[#3f3531] hover:bg-[#efe7e1] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[rgba(238,86,21,.35)] max-[900px]:inline-flex"
        >
          <Svg size={22}>
            <path d="M4 7h16M4 12h16M4 17h10" />
          </Svg>
        </button>

        <Link href={STORE_ROUTES.home} aria-label="ChocoFest BD home" className="flex flex-none items-center">
          <Image
            src="/brand/logo.png"
            alt="ChocoFest BD"
            width={641}
            height={360}
            className="block h-[38px] w-auto max-[900px]:h-[34px]"
          />
        </Link>

        <button
          type="button"
          onClick={() => openPanel("menu")}
          className="inline-flex h-11 flex-none cursor-pointer items-center gap-2 rounded-[12px] border-0 bg-choco px-4 font-sans text-[13.5px] leading-none font-semibold text-white transition-[background-color] duration-150 hover:bg-[#5a1d08] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[rgba(238,86,21,.35)] max-[900px]:hidden"
        >
          <CategoriesIcon />
          Categories
        </button>

        <Form
          action={STORE_ROUTES.search}
          className="flex h-[46px] max-w-[620px] min-w-0 flex-1 items-center gap-2 rounded-[14px] border-[1.5px] border-transparent bg-[#f6f3f0] pr-[5px] pl-3.5 transition-[border-color,background-color] duration-150 focus-within:border-brand focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(238,86,21,.12)] max-[900px]:hidden"
        >
          <span className="flex text-[#8a7f79]">
            <Svg size={18}>
              <path d="M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4" />
            </Svg>
          </span>
          <input
            type="search"
            name="q"
            aria-label="Search products"
            autoComplete="off"
            placeholder={SEARCH_PLACEHOLDER}
            className="min-w-0 flex-1 border-0 bg-transparent font-sans text-sm text-ink outline-0 focus-visible:shadow-none"
          />
          <button
            type="submit"
            className="h-9 flex-none cursor-pointer rounded-[10px] border-0 bg-brand px-4 font-sans text-[13px] leading-none font-semibold text-white hover:bg-[#dc4a0c]"
          >
            Search
          </button>
        </Form>

        <div className="order-2 ml-auto flex items-center gap-1.5">
          <Link href={STORE_ROUTES.trackOrder} aria-label="Track order" title="Track order" className={cn(ICON_LINK_CLASS, "max-[900px]:hidden")}>
            <Svg size={21}>
              <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
            </Svg>
          </Link>
          <Link
            href={account.href}
            aria-label={account.signedIn ? "My account" : "Sign in"}
            title="Account"
            className={cn(ICON_LINK_CLASS, "max-[900px]:hidden")}
          >
            <Svg size={21}>
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0" />
            </Svg>
          </Link>
          <Link href={STORE_ROUTES.wishlist} aria-label={`Wishlist, ${wishCount} items`} title="Wishlist" className={ICON_LINK_CLASS}>
            <span className="relative flex items-center justify-center">
              <Svg size={21}>
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
              </Svg>
              <Badge count={wishCount} />
            </span>
          </Link>
          <button
            type="button"
            aria-label={`Cart, ${count} items, ${subtotalText}`}
            onClick={() => openPanel("cart")}
            className="ml-1 flex h-[46px] cursor-pointer items-center gap-2.5 rounded-[14px] border-0 bg-[#fff1e8] pr-3.5 pl-3 text-brand transition-[background-color] duration-150 hover:bg-[#ffe5d4] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[rgba(238,86,21,.35)] max-[900px]:hidden"
          >
            <span className="relative flex items-center justify-center">
              <Svg size={20}>
                <path d="M3 4h2.2l2.3 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.4M9.5 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zM17 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z" />
              </Svg>
              <Badge count={count} />
            </span>
            <span className="flex flex-col items-start gap-0.5">
              <small className="font-sans text-[10.5px] leading-none font-medium text-[#9a6a52]">My cart</small>
              <b className="font-heading text-sm leading-none font-bold text-choco">{subtotalText}</b>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

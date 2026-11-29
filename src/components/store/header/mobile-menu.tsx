"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/shared/icon";
import { STORE_ROUTES } from "@/config/store-header";
import type { StoreCategory, StoreIconLink } from "@/types/store";
import { CategoryTile } from "./category-tile";
import { DrawerHeader } from "./drawer-header";
import { useHeader } from "./header-provider";
import { HotTag } from "./hot-tag";
import { MobileCategoryAccordion } from "./mobile-category-accordion";
import { Scrim } from "./scrim";
import { SectionLabel } from "./section-label";
import { SideDrawer } from "./side-drawer";
import { storeButtonClass } from "@/components/store/ui/store-button";
import { useOverlay } from "./use-overlay";
import { useStoreAccount } from "./use-store-account";

type MobileMenuProps = {
  categories: StoreCategory[];
  links: StoreIconLink[];
  phoneHref: string | null;
};

export function MobileMenu({ categories, links, phoneHref }: MobileMenuProps) {
  const { panel, closePanel } = useHeader();
  const open = panel === "menu";
  const closeRef = useOverlay<HTMLButtonElement>(open, closePanel);
  const account = useStoreAccount();

  if (!open) return null;

  return (
    <>
      <Scrim onClick={closePanel} />
      <SideDrawer side="left" aria-label="Menu" className="gap-4 overflow-auto p-4">
        <DrawerHeader closeLabel="Close menu" onClose={closePanel} closeRef={closeRef} className="pb-3.5">
          <Image src="/brand/logo.png" alt="ChocoFest BD" width={641} height={360} className="h-11 w-auto" />
        </DrawerHeader>

        <Link
          href={account.href}
          onClick={closePanel}
          className="flex items-center gap-3 rounded-xl bg-store-cream p-3 text-ink hover:text-ink"
        >
          <CategoryTile icon="user" tone="brand" size={44} />
          <span className="flex flex-col gap-0.5">
            <b className="font-bold">{account.signedIn ? account.name : "Sign in or create account"}</b>
            <span className="text-xs leading-normal text-ink-3">
              {account.signedIn ? "My orders, profile & addresses" : "Track orders & save addresses"}
            </span>
          </span>
        </Link>

        <SectionLabel className="px-1 py-0">Categories</SectionLabel>
        <MobileCategoryAccordion categories={categories} onNavigate={closePanel} />

        <div className="flex flex-col gap-0.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closePanel}
              className="flex items-center gap-3 border-t border-store-line-faint px-1 py-3 font-sans text-[14.5px] leading-none font-medium text-ink hover:text-ink"
            >
              <Icon name={link.icon} size={18} strokeWidth={1.8} />
              {link.label}
              {link.tag && <HotTag label={link.tag} />}
            </Link>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2.5 border-t border-store-line pt-3">
          <Link
            href={STORE_ROUTES.trackOrder}
            onClick={closePanel}
            className={storeButtonClass({ variant: "ghost", className: "h-[42px] flex-1" })}
          >
            <Icon name="truck" size={16} strokeWidth={1.8} />
            Track order
          </Link>
          {phoneHref && (
            <a href={phoneHref} className={storeButtonClass({ variant: "ghost", className: "h-[42px] flex-1" })}>
              <Icon name="phone" size={16} strokeWidth={1.8} />
              Call us
            </a>
          )}
        </div>
      </SideDrawer>
    </>
  );
}

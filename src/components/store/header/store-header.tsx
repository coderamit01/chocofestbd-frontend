import { Suspense } from "react";
import { BOTTOM_NAV_ITEMS } from "@/config/store-header";
import { toHeaderNavLinks, toSearchScopes, toStoreCategories } from "@/lib/store-header";
import { toStoreContact } from "@/lib/store-settings";
import { getStoreCategoryTree } from "@/services/store-category.service";
import { getStoreSettings } from "@/services/store-setting.service";
import { ActiveBottomNav } from "./active-bottom-nav";
import { AnnouncementBar } from "./announcement-bar";
import { BottomNav } from "./bottom-nav";
import { CartDrawer } from "./cart-drawer";
import { HeaderProvider } from "./header-provider";
import { MainBar } from "./main-bar";
import { MainNav } from "./main-nav";
import { MobileMenu } from "./mobile-menu";
import { SideCart } from "./side-cart";

export async function StoreHeader() {
  const [tree, { general, storefront, menus }] = await Promise.all([getStoreCategoryTree(), getStoreSettings()]);
  const categories = toStoreCategories(tree);
  const contact = toStoreContact(general);

  return (
    <HeaderProvider>
      <header className="relative z-40 font-sans text-ink">
        <AnnouncementBar contact={contact} messages={storefront.announcements} trust={storefront.announcementTrust} />
        <MainBar scopes={toSearchScopes(tree)} popularSearches={storefront.popularSearches} />
        <MainNav categories={categories} links={toHeaderNavLinks(menus.header)} />
        <SideCart />
        <CartDrawer />
        <MobileMenu categories={categories} links={storefront.mobileLinks} phoneHref={contact.phone?.href ?? null} />
        <Suspense fallback={<BottomNav items={BOTTOM_NAV_ITEMS} pathname={null} />}>
          <ActiveBottomNav items={BOTTOM_NAV_ITEMS} />
        </Suspense>
      </header>
    </HeaderProvider>
  );
}

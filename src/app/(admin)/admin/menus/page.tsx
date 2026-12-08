import type { Metadata } from "next";
import { Suspense } from "react";
import { MenusManager } from "@/components/admin/menus/menus-manager";
import { MenusSkeleton } from "@/components/admin/menus/menus-skeleton";
import { AccessDenied } from "@/components/shared/access-denied";
import { LoadError } from "@/components/shared/load-error";
import { MENU_ROLES } from "@/config/menus";
import { ApiError } from "@/lib/api-client";
import { getCurrentUser } from "@/lib/current-user";
import { toCategoryOptions, toPageOptions } from "@/lib/menus";
import { displayPhone } from "@/lib/store-settings";
import { CategoryService } from "@/services/category.service";
import { MenuService } from "@/services/menu.service";
import { getPublishedPages } from "@/services/store-page.service";
import { getStoreSettings } from "@/services/store-setting.service";
import type { UserRole } from "@/types/auth";
import type { MenuStoreDetails } from "@/types/menu";

export const metadata: Metadata = {
  title: "Menus | Chocofest BD",
};

const SETTINGS_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN"];

async function loadMenus() {
  try {
    const [menus, categories, { general }, customPages] = await Promise.all([
      MenuService.getMenus(),
      CategoryService.getAllCategories(),
      getStoreSettings(),
      getPublishedPages(),
    ]);

    const store: MenuStoreDetails = {
      storeName: general.storeName,
      footerText: general.footerText,
      phone: general.phone ? displayPhone(general.phone) : "",
      whatsapp: general.whatsapp ? displayPhone(general.whatsapp) : "",
      email: general.email,
      address: general.address,
      hours: general.businessHours,
    };

    return { data: { menus, categoryOptions: toCategoryOptions(categories), pageOptions: toPageOptions(customPages), store }, error: null };
  } catch (error) {
    return {
      data: null,
      error: error instanceof ApiError ? error.message : "Something went wrong while loading menus. Please refresh the page.",
    };
  }
}

async function MenusSection() {
  const currentUser = await getCurrentUser();

  if (!currentUser?.role || !MENU_ROLES.includes(currentUser.role)) {
    return <AccessDenied message="Menus are only for the content team." />;
  }

  const { data, error } = await loadMenus();

  if (!data) return <LoadError title="Couldn’t load menus" message={error ?? ""} />;

  return <MenusManager {...data} canEditSettings={SETTINGS_ROLES.includes(currentUser.role)} />;
}

export default function MenusPage() {
  return (
    <Suspense fallback={<MenusSkeleton />}>
      <MenusSection />
    </Suspense>
  );
}

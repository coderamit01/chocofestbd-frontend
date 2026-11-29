import type { IconName } from "@/components/shared/icon";
import type { SettingsTileTone } from "@/components/admin/settings/settings-field";
import type { UserRole } from "@/types/auth";
import type { MenuItemType, MenuLocation, MenuSource } from "@/types/menu";

export const MENU_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN", "MANAGER"];

export const MENUS_PATH = "/admin/menus";

export const MENU_LOCATIONS: { key: MenuLocation; name: string; sub: string; icon: IconName; tone: SettingsTileTone }[] = [
  { key: "header", name: "Header menu", sub: "Main navigation, top of every page", icon: "header", tone: "brand" },
  { key: "footer1", name: "Footer 1", sub: "Footer column 1", icon: "footer", tone: "amber" },
  { key: "footer2", name: "Footer 2", sub: "Footer column 2", icon: "footer", tone: "mint" },
  { key: "footer3", name: "Footer 3", sub: "Footer column 3", icon: "footer", tone: "lav" },
];

export const MENU_LIMITS = { header: 40, footer: 12 };

export const MENU_SOURCES: { value: MenuSource; label: string }[] = [
  { value: "category", label: "Categories" },
  { value: "page", label: "Pages" },
  { value: "custom", label: "Custom" },
];

export const MENU_TYPE_LABELS: Record<MenuItemType, string> = {
  CATEGORY: "Category",
  PAGE: "Page",
  CUSTOM: "Custom",
};

export const MENU_TYPE_STYLES: Record<MenuItemType, string> = {
  CATEGORY: "bg-[#fff1e8] text-[#c2410c]",
  PAGE: "bg-[#eef4ff] text-[#2f5fb3]",
  CUSTOM: "bg-[#f3eefc] text-[#6b46b8]",
};

/** Pages that exist on the storefront and can be added to a menu. */
export const MENU_STORE_PAGES: { label: string; url: string }[] = [
  { label: "Home", url: "/" },
  { label: "Shop all", url: "/shop" },
  { label: "Offers", url: "/offers" },
  { label: "Track order", url: "/track-order" },
  { label: "Delivery info", url: "/delivery" },
  { label: "Returns & refunds", url: "/returns" },
  { label: "FAQ", url: "/faq" },
  { label: "Contact", url: "/contact" },
  { label: "Wishlist", url: "/wishlist" },
  { label: "My account", url: "/account" },
  { label: "Privacy policy", url: "/privacy" },
  { label: "Terms", url: "/terms" },
];

export const MENU_BADGE_MAX = 8;

export const MENU_LABEL_MAX = 40;

import type { BottomNavItem, CategoryTileStyle, SearchScope } from "@/types/store";

export const STORE_ROUTES = {
  home: "/",
  shop: "/shop",
  search: "/shop",
  cart: "/cart",
  checkout: "/checkout",
  login: "/login",
  account: "/account",
  wishlist: "/wishlist",
  trackOrder: "/track-order",
  bestSellers: "/shop?sort=best-sellers",
};

export const SEARCH_ALL_SCOPE: SearchScope = { value: "all", label: "All categories" };

export const SEARCH_PLACEHOLDER = "Search Lindt, KitKat, gift boxes…";
export const SEARCH_LISTENING_PLACEHOLDER = "Listening… say a product or brand";
export const SEARCH_SUGGESTION_LIMIT = 4;
export const SEARCH_SUGGESTION_DELAY = 250;

export const CATEGORY_TILE_STYLES: CategoryTileStyle[] = [
  { icon: "products", tone: "brand" },
  { icon: "gift", tone: "rose" },
  { icon: "box", tone: "amber" },
  { icon: "cash", tone: "sky" },
  { icon: "star", tone: "lav" },
  { icon: "percent", tone: "mint" },
];

export const MEGA_MENU_GROUP_LIMIT = 3;

export const MEGA_MENU_LINK_LIMIT = 6;

export const MEGA_MENU_COPY = {
  subcategoriesHeading: "Browse",
  allLabel: (name: string) => `All ${name}`,
  promoTag: "Shop all",
  promoSubtitle: "Authentic imports, delivered fast",
};

export const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { label: "Home", icon: "home", href: "/" },
  { label: "Categories", icon: "grid", action: "menu" },
  { label: "Cart", icon: "cart", action: "cart" },
  { label: "Account", icon: "user", href: STORE_ROUTES.account },
];

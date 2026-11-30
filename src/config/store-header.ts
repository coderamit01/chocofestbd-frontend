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

export const STICKY_HEADER_OFFSET = 180;

export const SCROLL_TOP_OFFSET = 600;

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
};

export const BOTTOM_NAV_LEFT: BottomNavItem[] = [
  { key: "home", label: "Home", href: STORE_ROUTES.home, icon: "M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  {
    key: "shop",
    label: "Shop",
    href: STORE_ROUTES.shop,
    activePaths: ["/category", "/brand", "/product"],
    icon: "M5 8h14l-1.2 12.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9zM9 8V6.5a3 3 0 0 1 6 0V8",
  },
];

export const BOTTOM_NAV_RIGHT: BottomNavItem[] = [
  {
    key: "cart",
    label: "Cart",
    href: STORE_ROUTES.cart,
    icon: "M3 4h2.2l2.3 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.4M9.5 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4zM17 21a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4z",
  },
  { key: "account", label: "Account", href: STORE_ROUTES.account, icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0z" },
];

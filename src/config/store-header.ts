import type { BottomNavItem, CategoryTileStyle, SearchScope, StoreIconLink, StoreNavLink } from "@/types/store";

export const STORE_HOTLINE = {
  display: "01711-223344",
  href: "tel:01711223344",
  hours: "10 AM – 10 PM",
};

export const ANNOUNCEMENT_MESSAGES = [
  "Free delivery inside Dhaka on orders over ৳1,500",
  "Cash on delivery all over Bangladesh — pay when it arrives",
  "Use code CHOCO10 for 10% off your first order",
];

export const ANNOUNCEMENT_TRUST = "100% authentic · Cash on delivery";

export const STORE_ROUTES = {
  home: "/",
  shop: "/shop",
  search: "/shop",
  cart: "/cart",
  checkout: "/checkout",
  login: "/login",
  wishlist: "/wishlist",
  trackOrder: "/track-order",
  bestSellers: "/shop?sort=best-sellers",
};

export const SEARCH_ALL_SCOPE: SearchScope = { value: "all", label: "All categories" };

export const SEARCH_PLACEHOLDER = "Search Lindt, KitKat, gift boxes…";
export const SEARCH_LISTENING_PLACEHOLDER = "Listening… say a product or brand";
export const POPULAR_SEARCHES = ["Lindt", "Ferrero Rocher", "KitKat", "Gift box", "Dark chocolate"];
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

export const MAIN_NAV_LINKS: StoreNavLink[] = [
  { label: "Home", href: "/" },
  { label: "Chocolates", href: "/category/chocolate" },
  { label: "Gift boxes", href: "/category/gift-boxes" },
  { label: "Offers", href: "/offers", tag: "Hot" },
  { label: "Brands", href: "/brands" },
  { label: "New arrivals", href: "/new-arrivals" },
  { label: "Blog", href: "/blog" },
];

export const MOBILE_MENU_LINKS: StoreIconLink[] = [
  { label: "Offers", href: "/offers", icon: "percent", tag: "Hot" },
  { label: "Gift boxes", href: "/category/gift-boxes", icon: "gift" },
  { label: "Track order", href: STORE_ROUTES.trackOrder, icon: "truck" },
  { label: "Wishlist", href: STORE_ROUTES.wishlist, icon: "heart" },
];

export const BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { label: "Home", icon: "home", href: "/" },
  { label: "Categories", icon: "grid", action: "menu" },
  { label: "Cart", icon: "cart", action: "cart" },
  { label: "Account", icon: "user", href: STORE_ROUTES.login },
];

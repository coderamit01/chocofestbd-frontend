import { AUTH_ROUTES } from "@/config/routes";
import { SEO_PAGES } from "@/config/seo";

export const STORE_PATHS = new Set([
  "/",
  "/cart",
  "/checkout",
  "/wishlist",
  "/account",
  "/admin",
  ...AUTH_ROUTES,
  ...Object.values(SEO_PAGES).map((page) => page.path),
]);

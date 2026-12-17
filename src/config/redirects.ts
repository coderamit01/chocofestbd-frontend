import type { Redirect } from "next/dist/lib/load-custom-routes";

const permanent = true;

const OLD_WORDPRESS_PATHS: Redirect[] = [
  { source: "/product-category/:parents*/:slug/page/:page(\\d+){/}?", destination: "/category/:slug?page=:page", permanent },
  { source: "/product-category/:parents*/:slug{/}?", destination: "/category/:slug", permanent },
  { source: "/product-tag/:path*{/}?", destination: "/shop", permanent },
  { source: "/shop/page/:page(\\d+){/}?", destination: "/shop?page=:page", permanent },
  { source: "/my-account/:path*{/}?", destination: "/account", permanent },
  { source: "/", has: [{ type: "query", key: "s", value: "(?<term>.+)" }], destination: "/shop?q=:term", permanent },
];

const MOVED_PATHS: Redirect[] = [
  { source: "/privacy-policy{/}?", destination: "/privacy", permanent },
  { source: "/pages/:slug{/}?", destination: "/:slug", permanent },
];

const TRAILING_SLASH: Redirect = { source: "/:path+/", destination: "/:path+", permanent };

export const storeRedirects = (siteUrl: string): Redirect[] => {
  const { hostname, origin, protocol } = new URL(siteUrl);
  const fromWww: Redirect[] =
    protocol === "https:" && !hostname.startsWith("www.")
      ? [{ source: "/:path*", has: [{ type: "host", value: `www.${hostname}` }], destination: `${origin}/:path*`, permanent }]
      : [];
  return [...fromWww, ...OLD_WORDPRESS_PATHS, ...MOVED_PATHS, TRAILING_SLASH];
};

import type { NextConfig } from "next";
import { storeRedirects } from "./src/config/redirects";
import { STORE_SITE_URL } from "./src/config/site";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL ?? "https://cdn.chocofestbd.com";
const isDev = process.env.NODE_ENV !== "production";
const imagePatterns = [new URL(`${apiUrl}/uploads/**`), new URL(`${cdnUrl}/**`)];

if (isDev) imagePatterns.push(new URL("http://localhost:5000/uploads/**"));

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]),
];

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  skipTrailingSlashRedirect: true,
  htmlLimitedBots: /bot|crawl|spider|slurp|google|lighthouse|facebookexternalhit|facebookcatalog|whatsapp|yandex|sogou|tumblr|vkshare|quora|ia_archiver|bingpreview|skypeuripreview|yeti/i,
  images: {
    remotePatterns: imagePatterns,
    dangerouslyAllowLocalIP: isDev,
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400,
    deviceSizes: [360, 640, 828, 1200, 1600],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [70],
  },
  experimental: {
    globalNotFound: true,
    optimizePackageImports: ["react-icons", "@base-ui/react"],
  },
  redirects: async () => storeRedirects(STORE_SITE_URL),
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

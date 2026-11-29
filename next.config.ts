import type { NextConfig } from "next";

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const cdnUrl = process.env.NEXT_PUBLIC_CDN_URL ?? "https://cdn.chocofestbd.com";
const isDev = process.env.NODE_ENV !== "production";
const imagePatterns = [new URL(`${apiUrl}/uploads/**`), new URL(`${cdnUrl}/**`)];

if (isDev) imagePatterns.push(new URL("http://localhost:5000/uploads/**"));

const nextConfig: NextConfig = {
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: imagePatterns,
    dangerouslyAllowLocalIP: isDev,
  },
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

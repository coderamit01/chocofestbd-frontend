import { cacheLife, cacheTag } from "next/cache";
import { STORE_SITE_URL } from "@/config/site";
import { storePagePath } from "@/config/pages";
import { categoryHref } from "@/config/store-categories";
import { brandHref } from "@/config/store-listing";
import { SITEMAP_TAG } from "@/config/store-settings";
import { productHref } from "@/lib/store-product";
import { getStoreBrands } from "@/services/store-brand.service";
import { getStoreCategoryTree } from "@/services/store-category.service";
import { getPublishedPages } from "@/services/store-page.service";
import { getStoreProductPage } from "@/services/store-product.service";
import type { PublicCategoryNode } from "@/types/category";

const STATIC_PAGES = ["/", "/shop", "/offers", "/contact", "/faq", "/track-order"];
const PRODUCTS_PER_REQUEST = 100;
const MAX_PRODUCT_REQUESTS = 50;

const flatten = (nodes: PublicCategoryNode[]): PublicCategoryNode[] => nodes.flatMap((node) => [node, ...flatten(node.children)]);

/** Every public store URL, rebuilt hourly or when Regenerate is pressed in Settings › SEO. */
export async function getSitemap() {
  "use cache";
  cacheLife("hours");
  cacheTag(SITEMAP_TAG);

  const [categories, brands, first, customPages] = await Promise.all([
    getStoreCategoryTree(),
    getStoreBrands(),
    getStoreProductPage({ page: 1, limit: PRODUCTS_PER_REQUEST }),
    getPublishedPages(),
  ]);
  const pages = Math.min(first.meta.totalPages, MAX_PRODUCT_REQUESTS);
  const rest = await Promise.all(
    Array.from({ length: Math.max(0, pages - 1) }, (_, index) => getStoreProductPage({ page: index + 2, limit: PRODUCTS_PER_REQUEST })),
  );
  const products = [first, ...rest].flatMap((page) => page.products);

  const paths = [
    ...STATIC_PAGES,
    ...customPages.map(storePagePath),
    ...flatten(categories).map((category) => categoryHref(category.slug)),
    ...brands.map((brand) => brandHref(brand.slug)),
    ...products.map(productHref),
  ];

  return {
    generatedAt: new Date().toISOString(),
    urls: [...new Set(paths)].map((path) => `${STORE_SITE_URL}${path === "/" ? "" : path}`),
  };
}

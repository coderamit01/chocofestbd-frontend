import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { storePagePath } from "@/config/pages";
import { SEO_PAGES } from "@/config/seo";
import { PRODUCT_IMAGE_FALLBACK } from "@/config/store-catalog";
import { categoryHref } from "@/config/store-categories";
import { brandHref } from "@/config/store-listing";
import { SITEMAP_TAG } from "@/config/store-settings";
import { categoriesWithProducts } from "@/lib/category-tree";
import { absoluteUrl } from "@/lib/site-url";
import { hasPageContent } from "@/lib/store-policy";
import { productHref } from "@/lib/store-product";
import { getStoreBrands } from "@/services/store-brand.service";
import { getStoreCategoryTree } from "@/services/store-category.service";
import { getPublishedPages, getStorePage } from "@/services/store-page.service";
import { getAllStoreProducts } from "@/services/store-product.service";

type SitemapEntry = MetadataRoute.Sitemap[number];

const entry = (path: string, lastModified?: string, image?: string): SitemapEntry => ({
  url: absoluteUrl(path),
  ...(lastModified && { lastModified }),
  ...(image && image !== PRODUCT_IMAGE_FALLBACK && { images: [image.replaceAll("&", "&amp;")] }),
});

const getIndexablePages = async () => {
  const links = await getPublishedPages();
  const pages = await Promise.all(links.map(({ slug }) => getStorePage(slug)));
  return pages.filter((page) => page !== null).filter(hasPageContent);
};

const STATIC_PATHS = ["/", ...Object.values(SEO_PAGES).map((page) => page.path)];

export async function getSitemap() {
  "use cache";
  cacheTag(SITEMAP_TAG);

  const [categories, brands, products, pages] = await Promise.all([
    getStoreCategoryTree(),
    getStoreBrands(),
    getAllStoreProducts(),
    getIndexablePages(),
  ]);
  if (products.length) cacheLife("hours");
  else cacheLife("minutes");

  const entries = [
    ...STATIC_PATHS.map((path) => entry(path)),
    ...pages.map((page) => entry(storePagePath(page), page.updatedAt)),
    ...categoriesWithProducts(categories).map(({ slug, updatedAt }) => entry(categoryHref(slug), updatedAt)),
    ...brands.filter((brand) => brand.productCount > 0).map(({ slug, updatedAt }) => entry(brandHref(slug), updatedAt)),
    ...products.map((product) => entry(productHref(product), product.updatedAt, product.image)),
  ];

  return { generatedAt: new Date().toISOString(), entries: [...new Map(entries.map((item) => [item.url, item])).values()] };
}

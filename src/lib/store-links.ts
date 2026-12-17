import { STORE_PATHS } from "@/config/store-paths";
import { flattenTree } from "@/lib/category-tree";
import { getStoreBrands } from "@/services/store-brand.service";
import { getStoreCategoryTree } from "@/services/store-category.service";
import { getPublishedPages } from "@/services/store-page.service";
import type { PublicMenuLink } from "@/types/menu";

type LinkCheck = (href: string) => boolean;

const pathOf = (href: string) => href.split(/[?#]/)[0].replace(/(.)\/+$/, "$1") || "/";

export async function getLiveLinkCheck(): Promise<LinkCheck> {
  const [tree, brands, pages] = await Promise.all([getStoreCategoryTree(), getStoreBrands(), getPublishedPages()]);
  if (!tree.length) return () => true;

  const brandSlugs = brands.map((brand) => brand.slug);
  const livePaths = new Set([
    ...STORE_PATHS,
    ...pages.map((page) => `/${page.slug}`),
    ...[...flattenTree(tree).map((category) => category.slug), ...brandSlugs].map((slug) => `/category/${slug}`),
    ...brandSlugs.map((slug) => `/brand/${slug}`),
  ]);

  return (href) => {
    if (!href.startsWith("/")) return true;
    const path = pathOf(href);
    return livePaths.has(path) || /^\/(product|account)\//.test(path);
  };
}

export const liveMenuLinks = (links: PublicMenuLink[], isLive: LinkCheck): PublicMenuLink[] =>
  links.flatMap((link) => {
    const children = liveMenuLinks(link.children, isLive);
    if (isLive(link.href)) return [{ ...link, children }];
    return children;
  });

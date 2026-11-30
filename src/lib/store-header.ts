import { categoryHref } from "@/config/store-categories";
import {
  CATEGORY_TILE_STYLES,
  MEGA_MENU_COPY,
  MEGA_MENU_GROUP_LIMIT,
  MEGA_MENU_LINK_LIMIT,
  SEARCH_ALL_SCOPE,
} from "@/config/store-header";
import type { PublicCategoryNode } from "@/types/category";
import type { PublicMenuLink } from "@/types/menu";
import type { MegaGroup, SearchScope, StoreCategory, StoreLink, StoreNavLink } from "@/types/store";

const toLink = ({ name, slug }: PublicCategoryNode): StoreLink => ({ label: name, href: categoryHref(slug) });

const allLink = ({ name, slug }: PublicCategoryNode): StoreLink => ({
  label: MEGA_MENU_COPY.allLabel(name),
  href: categoryHref(slug),
});

const toGroup = (heading: string, parent: PublicCategoryNode, children: PublicCategoryNode[]): MegaGroup => ({
  heading,
  links: [...children.slice(0, MEGA_MENU_LINK_LIMIT - 1).map(toLink), allLink(parent)],
});

const descendants = (category: PublicCategoryNode): PublicCategoryNode[] =>
  category.children.flatMap((child) => [child, ...descendants(child)]);

function megaGroups(category: PublicCategoryNode): MegaGroup[] {
  const leaves = category.children.filter((child) => !child.children.length);
  const branches = category.children.filter((child) => child.children.length);

  return [
    toGroup(MEGA_MENU_COPY.subcategoriesHeading, category, leaves),
    ...branches.map((branch) => toGroup(branch.name, branch, branch.children)),
  ].slice(0, MEGA_MENU_GROUP_LIMIT);
}

export const toStoreCategories = (tree: PublicCategoryNode[]): StoreCategory[] =>
  tree.map((category, index) => ({
    name: category.name,
    href: categoryHref(category.slug),
    ...CATEGORY_TILE_STYLES[index % CATEGORY_TILE_STYLES.length],
    groups: megaGroups(category),
    subcategories: descendants(category).map(toLink),
  }));

export const toSearchScopes = (tree: PublicCategoryNode[]): SearchScope[] => [
  SEARCH_ALL_SCOPE,
  ...tree.map(({ name, slug }) => ({ value: slug, label: name })),
];

export const toHeaderNavLinks = (links: PublicMenuLink[]): StoreNavLink[] =>
  links.map((link) => ({
    label: link.label,
    href: link.href,
    tag: link.badge,
    newTab: link.newTab,
    children: toHeaderNavLinks(link.children),
  }));

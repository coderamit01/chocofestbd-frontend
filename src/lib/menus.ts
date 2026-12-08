import { MENU_STORE_PAGES } from "@/config/menus";
import { storePagePath } from "@/config/pages";
import type { Category } from "@/types/category";
import type { PublishedPageLink } from "@/types/page";
import type { FooterLocation, MenuItem, MenuLocation, MenuPickOption, Menus, MenuSource } from "@/types/menu";

export const isHeaderLocation = (location: MenuLocation): location is "header" => location === "header";

export const isMenuUrl = (url: string) => /^(\/|https?:\/\/)/i.test(url.trim());

export const newMenuItemId = () => `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

export const sameMenus = (a: Menus, b: Menus) => JSON.stringify(a) === JSON.stringify(b);

export const menuItemCount = (menus: Menus, location: MenuLocation) => menus[location].items.length;

/** Categories first by tree order, so children sit under their parent in the picker. */
export const toCategoryOptions = (categories: Category[]): MenuPickOption[] => {
  const live = categories.filter((category) => !category.deletedAt);
  const byParent = new Map<string | null, Category[]>();
  for (const category of live) {
    const key = category.parent?.id ?? null;
    byParent.set(key, [...(byParent.get(key) ?? []), category]);
  }

  const ordered: MenuPickOption[] = [];
  const walk = (parentId: string | null, depth: number) => {
    const children = (byParent.get(parentId) ?? []).sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name));
    for (const category of children) {
      ordered.push({
        key: `category:${category.id}`,
        label: `${depth ? "– ".repeat(depth) : ""}${category.name}`,
        url: `/category/${category.slug}`,
        categoryId: category.id,
      });
      walk(category.id, depth + 1);
    }
  };
  walk(null, 0);

  return ordered;
};

export const toPageOptions = (customPages: PublishedPageLink[]): MenuPickOption[] =>
  [
    ...MENU_STORE_PAGES,
    ...customPages.map((page) => ({ label: page.title, url: storePagePath(page) })),
  ].map((page) => ({
    key: `page:${page.url}`,
    label: page.label,
    url: page.url,
    categoryId: null,
  }));

export const toMenuItem = (option: MenuPickOption, source: Exclude<MenuSource, "custom">): MenuItem => ({
  id: newMenuItemId(),
  label: option.label.replace(/^(– )+/, ""),
  type: source === "category" ? "CATEGORY" : "PAGE",
  categoryId: option.categoryId,
  url: option.url,
  level: 0,
  badge: "",
  newTab: false,
  visible: true,
});

/** Swaps an item with its neighbour. The first item can never be a dropdown item. */
export const moveMenuItem = (items: MenuItem[], index: number, direction: -1 | 1) => {
  const target = index + direction;
  if (target < 0 || target >= items.length) return items;

  const next = items.slice();
  [next[index], next[target]] = [next[target], next[index]];
  if (next[0]?.level) next[0] = { ...next[0], level: 0 };
  return next;
};

/** Removes an item. A removed top-level header item's dropdown items move up to the top level. */
export const removeMenuItem = (items: MenuItem[], id: string) => {
  const index = items.findIndex((item) => item.id === id);
  if (index < 0) return items;

  const next = items.filter((item) => item.id !== id);
  if (items[index].level === 0) {
    for (let position = index; position < next.length && next[position].level === 1; position++) {
      next[position] = { ...next[position], level: 0 };
    }
  }
  return next;
};

export const hasDropdownItems = (items: MenuItem[], id: string) => {
  const index = items.findIndex((item) => item.id === id);
  return index >= 0 && items[index].level === 0 && items[index + 1]?.level === 1;
};

export type HeaderPreviewItem = { id: string; label: string; badge: string; hasChildren: boolean };

export const toHeaderPreview = (items: MenuItem[]): HeaderPreviewItem[] =>
  items.flatMap((item, index) => {
    if (item.level !== 0 || !item.visible) return [];
    const children: MenuItem[] = [];
    for (let position = index + 1; position < items.length && items[position].level === 1; position++) children.push(items[position]);
    return [{ id: item.id, label: item.label, badge: item.badge, hasChildren: children.some((child) => child.visible) }];
  });

export const FOOTER_LOCATIONS: FooterLocation[] = ["footer1", "footer2", "footer3"];

/** Maps an API error path such as "header.items.2.url" to the item it belongs to. */
export const menuErrorKey = (field: string) => {
  const match = /^(header|footer[123])\.items\.(\d+)/.exec(field);
  return match ? `${match[1]}.${match[2]}` : field.split(".").slice(0, 2).join(".");
};

export type MenuItemType = "CATEGORY" | "PAGE" | "CUSTOM";

export type MenuItem = {
  id: string;
  label: string;
  type: MenuItemType;
  categoryId: string | null;
  url: string;
  /** 0 = top level, 1 = dropdown item under the item above (header only) */
  level: 0 | 1;
  /** Small orange tag next to the label (header only) */
  badge: string;
  newTab: boolean;
  visible: boolean;
};

export type HeaderMenu = { items: MenuItem[] };

export type FooterMenu = { title: string; visible: boolean; items: MenuItem[] };

export type Menus = {
  header: HeaderMenu;
  footer1: FooterMenu;
  footer2: FooterMenu;
  footer3: FooterMenu;
};

export type MenuLocation = keyof Menus;

export type FooterLocation = Exclude<MenuLocation, "header">;

export type MenuSource = "category" | "page" | "custom";

export type MenuPickOption = { key: string; label: string; url: string; categoryId: string | null };

export type PublicMenuLink = {
  label: string;
  href: string;
  badge: string;
  newTab: boolean;
  children: PublicMenuLink[];
};

export type PublicFooterColumn = {
  heading: string;
  links: { label: string; href: string; newTab: boolean }[];
};

export type PublicMenus = {
  header: PublicMenuLink[];
  footer: PublicFooterColumn[];
};

/** Store details shown read-only on the Menus page and in its footer preview. */
export type MenuStoreDetails = {
  storeName: string;
  footerText: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
};

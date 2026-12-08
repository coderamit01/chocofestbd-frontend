import type { UserRole } from "@/types/auth";

export const PAGE_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN", "MANAGER"];

export const PAGE_DELETE_ROLES: UserRole[] = ["SUPER_ADMIN", "ADMIN"];

export const PAGES_PATH = "/admin/pages";
export const NEW_PAGE_PATH = "/admin/pages/new";
export const pageEditPath = (pageId: string) => `${PAGES_PATH}/${pageId}`;

export const PAGE_LIST_LIMIT = 100;

export const STORE_PAGES_TAG = "store-pages";

export const storePagePath = (page: { slug: string }) => `/${page.slug}`;

export const PAGE_TITLE_MAX = 150;
export const PAGE_META_DESCRIPTION_MAX = 300;

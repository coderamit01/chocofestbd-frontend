import { STORE_SITE_URL } from "@/config/site";

export const absoluteUrl = (path: string) => `${STORE_SITE_URL}${path === "/" ? "" : path}`;

export const pagedPath = (path: string, page = 1) => (page > 1 ? `${path}?page=${page}` : path);

import { STORE_PATHS } from "@/config/store-paths";
import { AUTH_API_URL } from "@/lib/session";

const PAGE_ENDPOINTS = ["pages/slug"];

const SLUG_ENDPOINTS: Record<string, string[]> = {
  product: ["products"],
  category: ["categories", "brands"],
  brand: ["brands"],
};

const IMAGE_FILE = /\.(png|jpe?g|webp|avif|gif|svg|ico)$/i;

const FOUND_TTL_MS = 10 * 60_000;
const MISSING_TTL_MS = 60_000;
const CHECK_TIMEOUT_MS = 3000;
const CACHE_LIMIT = 2000;

const cache = new Map<string, { missing: boolean; expires: number }>();

const remember = (key: string, missing: boolean) => {
  if (cache.size >= CACHE_LIMIT) cache.clear();
  cache.set(key, { missing, expires: Date.now() + (missing ? MISSING_TTL_MS : FOUND_TTL_MS) });
  return missing;
};

const isGone = async (endpoint: string, slug: string) => {
  const response = await fetch(`${AUTH_API_URL}/api/v1/${endpoint}/${slug}`, {
    signal: AbortSignal.timeout(CHECK_TIMEOUT_MS),
    cache: "no-store",
  });
  await response.body?.cancel();
  return response.status === 404;
};

const slugTarget = (pathname: string) => {
  const [, section, slug, ...rest] = pathname.split("/");
  if (rest.some(Boolean) || !section || IMAGE_FILE.test(pathname)) return null;
  if (!slug) return STORE_PATHS.has(`/${section}`) ? null : { section: "", slug: section, endpoints: PAGE_ENDPOINTS };
  return Object.hasOwn(SLUG_ENDPOINTS, section) ? { section, slug, endpoints: SLUG_ENDPOINTS[section] } : null;
};

export async function isMissingSlug(pathname: string): Promise<boolean> {
  const target = slugTarget(pathname);
  if (!target || !AUTH_API_URL) return false;

  const { section, slug, endpoints } = target;
  const key = `${section}/${slug}`;
  const saved = cache.get(key);
  if (saved && saved.expires > Date.now()) return saved.missing;

  try {
    for (const endpoint of endpoints) {
      if (!(await isGone(endpoint, slug))) return remember(key, false);
    }
    return remember(key, true);
  } catch {
    return false;
  }
}

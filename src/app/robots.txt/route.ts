import { STORE_SITE_URL } from "@/config/site";
import { getStoreSettings } from "@/services/store-setting.service";

// Always blocked, whatever robots.txt says in Settings › SEO
const ALWAYS_BLOCKED = ["/admin", "/account", "/cart", "/checkout"];

const DEFAULT_ROBOTS = ["User-agent: *", "Allow: /", `Sitemap: ${STORE_SITE_URL}/sitemap.xml`].join("\n");

const withBlockedPages = (text: string) => {
  const missing = ALWAYS_BLOCKED.filter((path) => !new RegExp(`^Disallow:\\s*${path}/?\\s*$`, "im").test(text)).map(
    (path) => `Disallow: ${path}`,
  );
  if (!missing.length) return text;

  // Into the existing "User-agent: *" group, or a new one when there isn't one
  const group = /^User-agent:\s*\*\s*$/im;
  return group.test(text) ? text.replace(group, (line) => [line, ...missing].join("\n")) : [`User-agent: *`, ...missing, "", text].join("\n");
};

/** robots.txt from Settings › SEO. Turning indexing off there blocks the whole store. */
export async function GET() {
  const { seo } = await getStoreSettings();
  const body = seo.allowIndexing ? withBlockedPages(seo.robotsTxt.trim() || DEFAULT_ROBOTS) : "User-agent: *\nDisallow: /";

  return new Response(`${body.trim()}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

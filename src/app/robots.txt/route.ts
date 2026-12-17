import { STORE_SITE_URL } from "@/config/site";
import { getStoreSettings } from "@/services/store-setting.service";

const ALWAYS_BLOCKED = ["/admin", "/account", "/checkout"];

const DEFAULT_ROBOTS = ["User-agent: *", "Allow: /"].join("\n");

const SITEMAP_LINE = `Sitemap: ${STORE_SITE_URL}/sitemap.xml`;

const withSitemap = (text: string) => (/^Sitemap:/im.test(text) ? text : `${text.trim()}\n\n${SITEMAP_LINE}`);

const withBlockedPages = (text: string) => {
  const missing = ALWAYS_BLOCKED.filter((path) => !new RegExp(`^Disallow:\\s*${path}/?\\s*$`, "im").test(text)).map(
    (path) => `Disallow: ${path}`,
  );
  if (!missing.length) return text;

  const group = /^User-agent:\s*\*\s*$/im;
  return group.test(text) ? text.replace(group, (line) => [line, ...missing].join("\n")) : [`User-agent: *`, ...missing, "", text].join("\n");
};

export async function GET() {
  const { seo } = await getStoreSettings();
  const body = seo.allowIndexing ? withSitemap(withBlockedPages(seo.robotsTxt.trim() || DEFAULT_ROBOTS)) : "User-agent: *\nDisallow: /";

  return new Response(`${body.trim()}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

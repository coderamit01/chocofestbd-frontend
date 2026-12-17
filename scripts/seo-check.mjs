const base = new URL(process.argv[2] ?? "http://localhost:3000").origin;
const USER_AGENT = "ChocoFestSeoCheckBot/1.0";
const CONCURRENCY = 4;
const TIMEOUT_MS = 30_000;
const DESCRIPTION_MIN = 70;
const DESCRIPTION_MAX = 160;
const SHOWN_PER_PROBLEM = 8;

const MUST_BE_404 = ["/product/seo-check-missing", "/category/seo-check-missing", "/brand/seo-check-missing", "/seo-check-missing"];

const MUST_REDIRECT = [
  ["/product-category/a/seo-check/", "/category/seo-check"],
  ["/product-category/seo-check/page/2/", "/category/seo-check?page=2"],
  ["/product-tag/seo-check/", "/shop"],
  ["/shop/page/2/", "/shop?page=2"],
  ["/my-account/orders/", "/account"],
  ["/privacy-policy/", "/privacy"],
];

const MUST_BE_NOINDEX = ["/cart", "/wishlist", "/login", "/signup", "/checkout", "/shop?q=lindt", "/shop?sort=newest", "/track-order?order=CF-1"];

const ENTITIES = { "&amp;": "&", "&quot;": '"', "&#x27;": "'", "&#39;": "'", "&lt;": "<", "&gt;": ">" };
const decode = (text = "") => text.replace(/&(amp|quot|#x27|#39|lt|gt);/g, (entity) => ENTITIES[entity]);

const request = async (path) => {
  try {
    const response = await fetch(new URL(path, base), {
      redirect: "manual",
      headers: { "user-agent": USER_AGENT },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const body = await response.text();
    return { status: response.status, headers: response.headers, text: () => body };
  } catch {
    return { status: "no answer", headers: new Headers(), text: () => "" };
  }
};

const inParallel = async (items, run) => {
  const queue = [...items];
  const worker = async () => {
    while (queue.length) await run(queue.shift());
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
};

const attribute = (tag, name) => decode(tag?.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]);
const findTag = (html, pattern) => html.match(pattern)?.[0];

const readPage = (html) => {
  const markup = html.replace(/<script(?![^>]*ld\+json)[\s\S]*?<\/script>/g, "");
  const head = markup.slice(0, markup.indexOf("</head>"));
  const schemas = [...markup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, text]) => {
    try {
      const data = JSON.parse(text);
      return (data["@graph"] ?? [data]).map((item) => item["@type"]);
    } catch {
      return ["INVALID"];
    }
  });
  return {
    title: decode(head.match(/<title>([\s\S]*?)<\/title>/)?.[1]),
    description: attribute(findTag(head, /<meta name="description"[^>]*>/), "content") ?? "",
    canonical: attribute(findTag(head, /<link rel="canonical"[^>]*>/), "href"),
    robots: attribute(findTag(head, /<meta name="robots"[^>]*>/), "content") ?? "",
    headings: (markup.match(/<h1[\s>]/g) ?? []).length,
    emptyAlts: (markup.match(/<img(?![^>]*\salt=)[^>]*>/g) ?? []).length,
    schemas,
    links: [...markup.matchAll(/<a\s[^>]*href="(\/[^"#]*)/g)].map(([, href]) => decode(href)).filter((href) => !href.startsWith("//")),
    bytes: html.length,
  };
};

const problems = new Map();
const report = (kind, detail) => problems.set(kind, [...(problems.get(kind) ?? []), detail]);

const sitemap = await (await request("/sitemap.xml")).text();
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => decode(url));
if (!sitemapUrls.length) report("sitemap is empty", "/sitemap.xml");

const links = new Map();
const pages = [];

await inParallel(sitemapUrls, async (url) => {
  const { pathname, search } = new URL(url);
  const path = `${pathname}${search}`;
  const response = await request(path);
  if (response.status !== 200) {
    report("sitemap page is not 200", `${path} → ${response.status}`);
    return;
  }
  const page = { path, ...readPage(await response.text()) };
  pages.push(page);
  page.links.forEach((href) => links.set(href, links.get(href) ?? path));

  if (!page.title) report("title is missing in head", path);
  if (!page.description) report("description is missing", path);
  else if (page.description.length < DESCRIPTION_MIN || page.description.length > DESCRIPTION_MAX) {
    report(`description is not ${DESCRIPTION_MIN}-${DESCRIPTION_MAX} characters`, `${path} (${page.description.length})`);
  }
  if (page.canonical !== url && page.canonical !== `${url}/`) report("canonical is not the page itself", `${path} → ${page.canonical ?? "none"}`);
  if (/noindex/.test(page.robots)) report("sitemap page is noindex", path);
  if (page.headings !== 1) report("page does not have one H1", `${path} (${page.headings})`);
  if (!page.schemas.length) report("no JSON-LD", path);
  if (page.schemas.includes("INVALID")) report("JSON-LD is invalid", path);
  if (page.emptyAlts) report("image without alt", `${path} (${page.emptyAlts})`);
});

for (const field of ["title", "description"]) {
  const groups = Map.groupBy(pages.filter((page) => page[field]), (page) => page[field]);
  groups.forEach((group, value) => {
    if (group.length > 1) report(`duplicate ${field}`, `“${value}” on ${group.map((page) => page.path).join(", ")}`);
  });
}

const crawled = new Set(pages.map((page) => page.path));
await inParallel([...links].filter(([href]) => !crawled.has(href)), async ([href, from]) => {
  const { status } = await request(href);
  if (status >= 400 || status === "no answer") report("broken internal link", `${href} (on ${from}) → ${status}`);
});

for (const path of MUST_BE_404) {
  const { status } = await request(path);
  if (status !== 404) report("missing page is not 404", `${path} → ${status}`);
}

for (const [path, target] of MUST_REDIRECT) {
  const response = await request(path);
  const location = response.headers.get("location");
  const landed = location && new URL(location, base);
  if (response.status !== 308 && response.status !== 301) report("old URL does not redirect", `${path} → ${response.status}`);
  else if (`${landed.pathname}${landed.search}` !== target) report("old URL goes to the wrong page", `${path} → ${location}`);
}

for (const path of MUST_BE_NOINDEX) {
  const response = await request(path);
  if (response.status === 200 && !/noindex/.test(readPage(await response.text()).robots)) report("private or filtered page is indexable", path);
}

const robots = await (await request("/robots.txt")).text();
if (!/^Sitemap:/im.test(robots)) report("robots.txt has no Sitemap line", "/robots.txt");

const home = pages.find((page) => page.path === "/");
const schemaTypes = [...new Set(pages.flatMap((page) => page.schemas))].sort();

console.log(`SEO check of ${base}`);
console.log(`Sitemap pages: ${sitemapUrls.length}, internal links checked: ${links.size}`);
console.log(`Home HTML: ${home ? `${Math.round(home.bytes / 1024)} KB` : "not found"}`);
console.log(`JSON-LD types: ${schemaTypes.join(", ") || "none"}`);

if (!problems.size) {
  console.log("\nNo problems found.");
} else {
  for (const [kind, details] of problems) {
    console.log(`\n${kind}: ${details.length}`);
    details.slice(0, SHOWN_PER_PROBLEM).forEach((detail) => console.log(`  - ${detail}`));
    if (details.length > SHOWN_PER_PROBLEM) console.log(`  … and ${details.length - SHOWN_PER_PROBLEM} more`);
  }
  process.exitCode = 1;
}

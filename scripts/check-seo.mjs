import assert from "node:assert/strict";

const base = process.argv[2] || "http://localhost:3000";
const canonicalOrigin = "https://www.theojw.com";
const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => {
  assert.equal(r.status, 200, "sitemap status");
  return r.text();
});
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(urls.length, 9, "all five main pages and four services are in the sitemap");
assert.equal(new Set(urls).size, urls.length, "no duplicate sitemap URLs");
const titles = new Set();
const internalLinks = new Set();
for (const url of urls) {
  assert.equal(new URL(url).origin, canonicalOrigin);
  const path = new URL(url).pathname;
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, path);
  assert(!response.headers.get("x-robots-tag")?.includes("noindex"));
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title?.includes("Theo"), `${path}: descriptive title`);
  assert(!titles.has(title), `${path}: unique title`);
  titles.add(title);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `${path}: exactly one H1`);
  assert(html.includes('name="description" content="'), `${path}: description`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, new URL(url).href, `${path}: self canonical`);
  assert(!/<meta name="robots" content="[^"]*noindex/.test(html), `${path}: indexable`);
  for (const property of ["og:title", "og:description", "og:url", "og:image", "og:type"]) {
    assert(html.includes(`property="${property}"`), `${path}: ${property}`);
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  assert(schemas.some((s) => s["@type"] === "Person"), `${path}: person identity`);
  assert(schemas.some((s) => s["@type"] === "WebSite"), `${path}: site identity`);
  if (path.startsWith("/services/")) {
    assert(schemas.some((s) => s["@type"] === "Service"), `${path}: service schema`);
    assert(html.includes("What your scope can include"), `${path}: service detail rendered on server`);
  }
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)[^\"]*"/g)) {
    if (!href.startsWith("/_next/")) internalLinks.add(href);
  }
  console.log(`PASS ${path}: title, canonical, metadata, structured data, H1`);
}
for (const path of internalLinks) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, `internal link ${path}`);
}
const robots = await fetch(`${base}/robots.txt`).then((r) => r.text());
assert(robots.includes(`Sitemap: ${canonicalOrigin}/sitemap.xml`));
assert(!robots.includes("Disallow: /\n"));
for (const path of ["/opengraph-image", "/twitter-image", "/apple-icon"]) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, path);
  assert(response.headers.get("content-type")?.includes("image/png"), path);
  assert((await response.arrayBuffer()).byteLength > 1000, `${path}: nonempty image`);
}
for (const path of ["/seo-test-page-that-does-not-exist", "/services/no-such-service"]) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 404, `real 404: ${path}`);
}
console.log(`PASS ${internalLinks.size} internal links, robots, social images, and 404 responses`);

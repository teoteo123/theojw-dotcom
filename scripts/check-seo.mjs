import assert from "node:assert/strict";

const base = process.argv[2] || "http://localhost:3000";
const canonicalOrigin = "https://www.theojw.com";
const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => {
  assert.equal(r.status, 200, "sitemap status");
  return r.text();
});
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
assert.equal(urls.length, 10, "all six main pages and four services are in the sitemap");
assert.equal(new Set(urls).size, urls.length, "no duplicate sitemap URLs");
assert(urls.includes(`${canonicalOrigin}/portfolio`), "portfolio in sitemap");
const titles = new Set();
const descriptions = new Set();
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
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
  assert.equal(headings[0], 1, `${path}: first heading is H1`);
  assert.equal(headings.lastIndexOf(1), 0, `${path}: exactly one H1`);
  for (let i = 1; i < headings.length; i++) {
    assert(headings[i] <= headings[i - 1] + 1, `${path}: skipped heading level from H${headings[i - 1]} to H${headings[i]}`);
  }
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]?.trim();
  assert(description, `${path}: description`);
  const length = description.replace(/&(?:amp|lt|gt|quot|#x27);/g, " ").length;
  assert(length >= 120 && length <= 160, `${path}: description is ${length} characters, expected 120–160`);
  assert(!descriptions.has(description), `${path}: unique description`);
  descriptions.add(description);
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
  console.log(`PASS ${path}: title, canonical, metadata, structured data, heading order`);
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

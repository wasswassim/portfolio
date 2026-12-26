import assert from "node:assert/strict";
import { test } from "node:test";
import { checkFacts, checkPage, checkSet, parsePage, resolve } from "../checks";

const URL_A = "https://site.test/en/a/";
const good = (over = "") => `<!DOCTYPE html><html lang="en"><head><title>Good &amp; short</title><meta name="description" content="Fine"/><meta name="viewport" content="width=device-width"/>
<link rel="canonical" href="${URL_A}"/><link rel="alternate" hrefLang="en" href="${URL_A}"/><link rel="alternate" hrefLang="fr" href="https://site.test/fr/a/"/></head><body><h1 id="top">A</h1><a href="/en/b/#s">b</a><img src="/x.webp" alt=""/>
<script>self.x="<h1>copy</h1><img src='/no.png'>"</script>${over}</body></html>`;

test("a healthy page has no findings, and markup inside scripts is ignored", () => {
  const p = parsePage(good());
  assert.equal(p.title, "Good & short");
  assert.equal(p.h1, 1);
  assert.deepEqual(p.assets, ["/x.webp"]);
  assert.deepEqual(p.alternates, { en: URL_A, fr: "https://site.test/fr/a/" });
  assert.ok(p.ids.has("top"));
  assert.deepEqual(checkPage(URL_A, p, 1000), []);
});

test("finds broken structured data, missing alt, extra H1, noindex and a wrong canonical", () => {
  const html = good(`<h1>again</h1><img src="/y.webp"><script type="application/ld+json">{bad</script>`).replace(`href="${URL_A}"`, `href="https://site.test/other/"`).replace("</head>", `<meta name="robots" content="noindex, follow"></head>`);
  assert.deepEqual(checkPage(URL_A, parsePage(html), 1000).map((f) => f.check).sort(), ["alt", "canonical", "h1", "noindex-in-sitemap", "structured-data"]);
});

test("collects videos, posters, icons and the sharing image", () => {
  const p = parsePage(`<html><head><meta property="og:image" content="/og.png"><link rel="icon" href="/i.ico"></head><body><video poster="/p.webp"><source src="/v.mp4"></video></body></html>`);
  assert.deepEqual([...p.assets].sort(), ["/i.ico", "/og.png", "/p.webp", "/v.mp4"]);
});

test("recognises a page that only forwards", () => {
  assert.ok(parsePage(`<html><meta http-equiv="refresh" content="0; url=/x/"></html>`).redirect);
  assert.ok(!parsePage(good()).redirect);
});

test("resolves links and skips mailto, tel and bad URLs", () => {
  assert.deepEqual(resolve("../b/#x%20y", URL_A), { url: "https://site.test/en/b/", hash: "x y" });
  for (const bad of ["mailto:a@b.c", "tel:1", "javascript:void(0)", "http://[", "#%E0%A4%A"]) assert.equal(resolve(bad, URL_A), null);
});

test("finds repeated titles and one-way hreflang", () => {
  const a = parsePage(good());
  const FR = "https://site.test/fr/a/";
  const b = parsePage(good().replace(/<link rel="alternate"[^>]*>/g, ""));
  const checks = checkSet(new Map([[URL_A, a], [FR, b]]), new Set([URL_A, FR])).map((f) => f.check);
  // One for the missing link back, one for the French page that lost its own tags
  assert.deepEqual(checks.sort(), ["duplicate-description", "duplicate-title", "hreflang", "hreflang"]);
  assert.deepEqual(checkSet(new Map([[URL_A, a]]), new Set([URL_A, FR])), [], "a page that did not load is reported elsewhere");
  assert.equal(checkSet(new Map([[URL_A, a]]), new Set([URL_A])).length, 1);
});

test("flags old and never verified facts", () => {
  const out = checkFacts([
    { id: "old", updatedAt: "2026-12-01", lastVerified: "2026-01-01" },
    { id: "never", updatedAt: "2026-12-01", lastVerified: null },
    { id: "fresh", updatedAt: "2026-12-01", lastVerified: "2026-12-01" },
  ], new Date("2026-12-26T00:00:00Z"));
  assert.deepEqual(out.map((f) => [f.page, f.check]), [["old", "old-facts"], ["never", "unverified-facts"]]);
});

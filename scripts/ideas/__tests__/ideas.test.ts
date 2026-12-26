import assert from "node:assert/strict";
import { test } from "node:test";
import { cell, decode, parseFeed, pool } from "../../lib/web";
import { loadIndex } from "../../seo/registry";
import { mentions, recent, toSearches } from "../collect";
import { render } from "../run";
import { TOPIC_SOURCES } from "../sources";

test("parses RSS, Atom and Google Trends items", () => {
  const rss = parseFeed(`<rss><channel><title>Feed</title><item><title><![CDATA[A & B]]></title><link>https://x.test/a</link><pubDate>Sat, 26 Dec 2026 11:30:00 -0800</pubDate><ht:news_item_title>Bitcoin &amp; co</ht:news_item_title></item></channel></rss>`);
  assert.deepEqual(rss, [{ title: "A & B", url: "https://x.test/a", date: "2026-12-26", extra: "Bitcoin & co" }]);
  const atom = parseFeed(`<feed><entry><title type="html">Hi</title><link rel="alternate" href="https://x.test/b?a=1&amp;b=2"/><updated>2026-12-20T00:00:00Z</updated></entry></feed>`);
  assert.equal(atom[0].url, "https://x.test/b?a=1&b=2");
  assert.equal(atom[0].date, "2026-12-20");
});

test("drops items without a web link and survives broken input", () => {
  assert.deepEqual(parseFeed("<item><title>x</title><link>javascript:alert(1)</link></item>"), []);
  assert.deepEqual(parseFeed("not xml"), []);
  assert.equal(decode("&#x1F600; &#999999999; &unknown;"), "😀 &#999999999; &unknown;");
});

test("a feed of unclosed items is read quickly", () => {
  const start = Date.now();
  assert.deepEqual(parseFeed("<item><title ".repeat(200_000)), []);
  assert.ok(Date.now() - start < 1000);
});

test("keeps recent, dated items once, newest first", () => {
  const item = (title: string, date: string | null) => ({ title, url: "https://x.test", date, extra: "" });
  const out = recent([item("Old", "2026-11-01"), item("One", "2026-12-20"), item("one", "2026-12-19"), item("Two", "2026-12-25"), item("No date", null)], new Date("2026-12-26T00:00:00Z"));
  assert.deepEqual(out.map((i) => i.title), ["Two", "One"]);
});

test("matches topic words as whole words only", () => {
  assert.ok(mentions("Solana ETF approved", ["sol", "solana"]));
  assert.ok(!mentions("Resolution of the console bug", ["sol"]));
  assert.ok(mentions("What is prompt injection?", ["prompt injection"]));
});

test("marks searches an existing post covers", () => {
  const { entries } = loadIndex();
  const out = toSearches([{ query: "redotpay tunisie", market: "tn:fr" }, { query: "RedotPay Tunisie", market: "tn:fr" }, { query: "solana staking", market: "us:en" }], entries);
  assert.equal(out.length, 2);
  assert.equal(out[0].covered, "redotpay-tunisia");
  assert.equal(out[1].covered, null);
});

test("outside text cannot break out of the report", () => {
  const md = render({ date: "2026-12-26", sources: [], topics: [{ id: "crypto", name: "Crypto", searches: [], trending: [], stories: [{ source: "s", title: "a](https://evil.test) <img>\n# x", url: "https://x.test/(a)", date: null }] }] });
  assert.ok(!md.includes("<img>"));
  assert.ok(!md.includes("\n# x"));
  assert.ok(md.includes("a\\](https://evil.test)"));
  assert.ok(md.includes("(https://x.test/%28a%29)"));
  assert.equal(cell("a\\](x)"), "a\\\\\\](x)");
  assert.equal(cell("x".repeat(500)).length, 161);
});

test("source ids and feeds are unique", () => {
  assert.equal(new Set(TOPIC_SOURCES.map((t) => t.id)).size, 3);
  for (const t of TOPIC_SOURCES) assert.equal(new Set(t.feeds.map((f) => f.url)).size, t.feeds.length);
});

test("pool keeps the order and the limit", async () => {
  let active = 0, max = 0;
  const out = await pool([3, 1, 2], 2, async (n) => {
    max = Math.max(max, ++active);
    await new Promise((r) => setTimeout(r, n * 3));
    active--;
    return n * 2;
  });
  assert.deepEqual(out, [6, 2, 4]);
  assert.equal(max, 2);
});

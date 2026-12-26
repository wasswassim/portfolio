// Pure checks of the site audit, so tests can run them on small HTML samples.
import { decode } from "../lib/web";

export type Severity = "high" | "medium" | "low";
export type Finding = { severity: Severity; check: string; page: string; detail: string };

export type Parsed = {
  title: string;
  description: string;
  canonical: string;
  noindex: boolean;
  /** An old URL that only forwards to the current one */
  redirect: boolean;
  h1: number;
  lang: string;
  viewport: boolean;
  alternates: Record<string, string>;
  links: string[];
  /** Images, videos, scripts, stylesheets, icons and the sharing image */
  assets: string[];
  ids: Set<string>;
  imagesWithoutAlt: number;
  badJsonLd: number;
  forms: number;
};

const attrs = (tag: string) => Object.fromEntries([...tag.matchAll(/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'))?/g)].slice(1).map((m) => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? "")]));

export function parsePage(html: string): Parsed {
  const jsonLd = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  // Script contents hold escaped copies of the markup, so only the tags themselves are kept
  const dom = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1").replace(/<!--[\s\S]*?-->/g, "");
  const tags = (name: string) => [...dom.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));
  const metas = tags("meta");
  const links = tags("link");
  const meta = (name: string) => metas.find((m) => m.name === name)?.content ?? "";
  const images = tags("img");
  return {
    title: decode(/<title[^>]*>([\s\S]*?)<\/title>/i.exec(dom)?.[1] ?? "").trim(),
    description: meta("description"),
    canonical: links.find((l) => l.rel === "canonical")?.href ?? "",
    noindex: /noindex/.test(meta("robots")),
    redirect: metas.some((m) => m["http-equiv"]?.toLowerCase() === "refresh"),
    h1: tags("h1").length,
    lang: tags("html")[0]?.lang ?? "",
    viewport: meta("viewport") !== "",
    alternates: Object.fromEntries(links.filter((l) => l.rel === "alternate" && l.hreflang).map((l) => [l.hreflang, l.href])),
    links: tags("a").map((a) => a.href ?? "").filter(Boolean),
    assets: [...images.map((i) => i.src), ...tags("video").flatMap((v) => [v.src, v.poster]), ...tags("source").map((s) => s.src), metas.find((m) => m.property === "og:image")?.content, ...tags("script").map((s) => s.src), ...links.filter((l) => /^(stylesheet|icon|shortcut icon|apple-touch-icon)$/.test(l.rel ?? "")).map((l) => l.href)].filter((s): s is string => !!s),
    ids: new Set([...dom.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1]))),
    imagesWithoutAlt: images.filter((i) => !("alt" in i)).length,
    badJsonLd: jsonLd.filter((j) => {
      try {
        JSON.parse(j);
        return false;
      } catch {
        return true;
      }
    }).length,
    forms: tags("form").length,
  };
}

/** Absolute URL without the hash, or null for mailto:, tel:, javascript: and bad links. */
export function resolve(href: string, base: string): { url: string; hash: string } | null {
  try {
    const u = new URL(href, base);
    if (!/^https?:$/.test(u.protocol)) return null;
    const hash = decodeURIComponent(u.hash.slice(1));
    u.hash = "";
    return { url: u.href, hash };
  } catch {
    return null;
  }
}

/** Problems of one indexable page, on its own. */
export function checkPage(url: string, p: Parsed, htmlBytes: number): Finding[] {
  const out: Finding[] = [];
  const add = (severity: Severity, check: string, detail: string) => out.push({ severity, check, page: url, detail });
  if (p.noindex) add("high", "noindex-in-sitemap", "The sitemap lists this page but it tells Google not to index it");
  if (!p.title) add("high", "title", "No title");
  else if ([...p.title].length > 65) add("low", "title", `Title is ${[...p.title].length} characters, Google may cut it`);
  if (!p.description) add("medium", "description", "No meta description");
  else if ([...p.description].length > 165) add("low", "description", `Description is ${[...p.description].length} characters, Google may cut it`);
  if (!p.canonical) add("medium", "canonical", "No canonical URL");
  else if (p.canonical !== url) add("high", "canonical", `Canonical points to ${p.canonical}`);
  if (p.h1 !== 1) add("medium", "h1", `${p.h1} H1 headings instead of 1`);
  if (!p.lang) add("medium", "lang", "No lang on <html>");
  if (!p.viewport) add("high", "viewport", "No mobile viewport");
  if (p.imagesWithoutAlt) add("medium", "alt", `${p.imagesWithoutAlt} image(s) without an alt attribute`);
  if (p.badJsonLd) add("high", "structured-data", `${p.badJsonLd} block(s) of structured data are not valid JSON`);
  if (htmlBytes > 600_000) add("low", "size", `HTML is ${Math.round(htmlBytes / 1000)} KB`);
  return out;
}

/**
 * Problems between pages: repeated titles or descriptions, and missing or one-way hreflang.
 * `listed` holds every sitemap URL, also the ones that did not load (those have their own finding).
 */
export function checkSet(pages: Map<string, Parsed>, listed: ReadonlySet<string>): Finding[] {
  const out: Finding[] = [];
  for (const field of ["title", "description"] as const) {
    const seen = new Map<string, string>();
    for (const [url, p] of pages) {
      if (!p[field]) continue;
      const first = seen.get(p[field]);
      if (first) out.push({ severity: "medium", check: `duplicate-${field}`, page: url, detail: `Same ${field} as ${first}` });
      else seen.set(p[field], url);
    }
  }
  for (const [url, p] of pages) {
    if (/^\/(en|fr|ar)\//.test(new URL(url).pathname) && !Object.values(p.alternates).includes(url)) {
      out.push({ severity: "medium", check: "hreflang", page: url, detail: "No hreflang tag for its own language" });
    }
    for (const [lang, target] of Object.entries(p.alternates)) {
      if (lang === "x-default" || target === url) continue;
      const other = pages.get(target);
      if (!other && listed.has(target)) continue;
      if (!other) out.push({ severity: "medium", check: "hreflang", page: url, detail: `${lang} version is not in the sitemap: ${target}` });
      else if (!Object.values(other.alternates).includes(url)) out.push({ severity: "medium", check: "hreflang", page: url, detail: `${lang} version does not link back: ${target}` });
    }
  }
  return out;
}

/** Posts whose facts were last checked (or, failing that, updated) more than `maxDays` ago. */
export function checkFacts(articles: { id: string; updatedAt: string; lastVerified: string | null }[], today: Date, maxDays = 180): Finding[] {
  return articles.flatMap((a): Finding[] => {
    const since = a.lastVerified ?? a.updatedAt;
    const days = Math.floor((today.getTime() - Date.parse(since)) / 86_400_000);
    if (days > maxDays) return [{ severity: "medium", check: "old-facts", page: a.id, detail: `${a.lastVerified ? "Verified" : "Never verified, updated"} ${days} days ago (${since})` }];
    if (!a.lastVerified) return [{ severity: "low", check: "unverified-facts", page: a.id, detail: `Never marked as verified (updated ${a.updatedAt})` }];
    return [];
  });
}

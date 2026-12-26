// Small helpers shared by the idea finder and the site audit: polite fetching and feed parsing.
const UA = "Mozilla/5.0 (compatible; blog-tools/1.0)";

export type Page = { url: string; status: number; finalUrl: string; type: string; body: string; ms: number; error?: string };

/** Bigger answers are cut here, so one huge file cannot fill the memory */
const MAX_BYTES = 5_000_000;

async function readBody(res: Response): Promise<string> {
  if (!res.body) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for await (const chunk of res.body as unknown as AsyncIterable<Uint8Array>) {
    chunks.push(chunk);
    size += chunk.length;
    if (size >= MAX_BYTES) break;
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

/** GET that never throws: a network error or timeout comes back as status 0. */
export async function get(url: string, opts: { timeout?: number; method?: "GET" | "HEAD" } = {}): Promise<Page> {
  const start = Date.now();
  try {
    const res = await fetch(url, {
      method: opts.method ?? "GET",
      headers: { "User-Agent": UA, Accept: "*/*" },
      redirect: "follow",
      signal: AbortSignal.timeout(opts.timeout ?? 15_000),
    });
    const body = opts.method === "HEAD" ? "" : await readBody(res);
    return { url, status: res.status, finalUrl: res.url, type: res.headers.get("content-type") ?? "", body, ms: Date.now() - start };
  } catch (err) {
    const e = err as Error & { cause?: { code?: string } };
    return { url, status: 0, finalUrl: url, type: "", body: "", ms: Date.now() - start, error: e.cause?.code ?? e.name };
  }
}

/** Runs `fn` over the items with at most `limit` at a time, keeping the order. */
export async function pool<T, R>(items: readonly T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
}

const NAMED: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
export const decode = (s: string) =>
  s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (all, hex, dec, name) => {
    if (name) return NAMED[name.toLowerCase()] ?? all;
    const code = hex ? parseInt(hex, 16) : Number(dec);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : all;
  });

export type FeedItem = { title: string; url: string; date: string | null; extra: string };

/**
 * Items of an RSS or Atom feed. `extra` holds related headlines (Google Trends) for topic matching.
 * Closing tags are found with indexOf, so a broken feed cannot make a regex run for minutes.
 */
export function parseFeed(xml: string): FeedItem[] {
  const inside = (block: string, tag: string) => {
    const open = new RegExp(`<${tag}(?:\\s[^<>]*)?>`, "i").exec(block);
    if (!open) return "";
    const from = open.index + open[0].length;
    const to = block.indexOf(`</${tag}>`, from);
    return to < 0 ? "" : block.slice(from, to);
  };
  const text = (block: string, tag: string) =>
    decode(inside(block, tag).replace(/<!\[CDATA\[|\]\]>/g, "")).replace(/<[^<>]+>/g, "").replace(/\s+/g, " ").trim();

  const blocks: string[] = [];
  const opening = /<(item|entry)(?:\s[^<>]*)?>/g;
  for (let m = opening.exec(xml); m; m = opening.exec(xml)) {
    const end = xml.indexOf(`</${m[1]}>`, opening.lastIndex);
    if (end < 0) break;
    blocks.push(xml.slice(opening.lastIndex, end));
    opening.lastIndex = end;
  }
  return blocks.flatMap((block) => {
    const title = text(block, "title");
    const atom = /<link\b[^<>]*href="([^"<>]+)"/i.exec(block);
    const url = text(block, "link") || (atom ? decode(atom[1]) : "");
    const when = Date.parse(text(block, "pubDate") || text(block, "published") || text(block, "updated"));
    const extra = [...block.matchAll(/<ht:news_item_title>([^<]*)</g)].map((m) => decode(m[1])).join(" | ");
    return title && /^https?:\/\//.test(url) ? [{ title, url, date: Number.isNaN(when) ? null : new Date(when).toISOString().slice(0, 10), extra }] : [];
  });
}

/** One line of outside text made safe for a Markdown table or list. */
export const cell = (s: string, max = 160) => {
  const line = s.replace(/[\r\n]+/g, " ").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/([\\|[\]`])/g, "\\$1");
  return line.length > max ? line.slice(0, max).trimEnd() + "…" : line;
};

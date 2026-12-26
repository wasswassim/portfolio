import { bestMatch, detectLang, normalize, type IndexEntry } from "../seo/analyze";
import { get, parseFeed, pool, type FeedItem } from "../lib/web";
import { TOPIC_SOURCES, TREND_GEOS, type TopicSources } from "./sources";

export type Suggestion = { query: string; market: string; /** Post that already covers it, if any */ covered: string | null };
export type Story = { source: string; title: string; url: string; date: string | null; points?: number };
export type TopicIdeas = { id: TopicSources["id"]; name: string; searches: Suggestion[]; trending: Story[]; stories: Story[] };
export type SourceStatus = { name: string; ok: boolean; items: number; note: string };
export type Ideas = { date: string; topics: TopicIdeas[]; sources: SourceStatus[] };

/** Stories older than this are not news any more */
export const MAX_AGE_DAYS = 14;
const PER_FEED = 8;
/** At or above this score an existing post already answers the search */
const COVERED = 0.75;

/** True when the text holds one of the topic's words or phrases as whole words. */
export function mentions(text: string, words: readonly string[]): boolean {
  const t = ` ${normalize(text)} `;
  return words.some((w) => t.includes(` ${normalize(w)} `));
}

/** Recent items only (undated ones are dropped), newest first, one per title. */
export function recent(items: FeedItem[], today: Date, limit = PER_FEED): FeedItem[] {
  const min = new Date(today.getTime() - MAX_AGE_DAYS * 86_400_000).toISOString().slice(0, 10);
  const seen = new Set<string>();
  return items
    .filter((i) => i.date !== null && i.date >= min)
    .sort((a, b) => b.date!.localeCompare(a.date!))
    .filter((i) => {
      const key = normalize(i.title);
      return seen.has(key) ? false : (seen.add(key), true);
    })
    .slice(0, limit);
}

/** Autocomplete answers without repeats, each marked with the post that already covers it. */
export function toSearches(found: { query: string; market: string }[], entries: IndexEntry[]): Suggestion[] {
  const seen = new Set<string>();
  return found.flatMap(({ query, market }) => {
    const key = normalize(query);
    if (!key || seen.has(key)) return [];
    seen.add(key);
    const m = bestMatch(query, detectLang(query).lang, entries);
    return [{ query, market, covered: m && m.score >= COVERED ? m.id : null }];
  });
}

const json = (body: string): unknown => {
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
};
const rec = (v: unknown) => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
const arr = (v: unknown) => (Array.isArray(v) ? v : []);
const str = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : undefined);

export async function collect(entries: IndexEntry[], today = new Date()): Promise<Ideas> {
  const sources: SourceStatus[] = [];
  const note = (name: string, page: { status: number; error?: string }, items: number) =>
    sources.push({ name, ok: page.status === 200 && items > 0, items, note: page.status === 200 ? (items ? "" : "no usable items") : (page.error ?? `HTTP ${page.status}`) });

  const trendsJob = pool(TREND_GEOS, 4, async (geo) => {
    const page = await get(`https://trends.google.com/trending/rss?geo=${geo}`);
    const items = page.status === 200 ? parseFeed(page.body) : [];
    note(`Google Trends today (${geo})`, page, items.length);
    return items.map((i) => ({ ...i, source: `Google Trends ${geo}` }));
  });

  const since = Math.floor(today.getTime() / 1000) - MAX_AGE_DAYS * 86_400;
  const topicsJob = Promise.all(
    TOPIC_SOURCES.map(async (topic) => {
      const jobs = topic.suggest.flatMap(({ market, seeds }) => seeds.map((seed) => ({ market, seed })));
      const suggestJob = pool(jobs, 4, async ({ market, seed }) => {
        const [gl, hl] = market.split(":");
        const page = await get(`https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&hl=${hl}&gl=${gl}&q=${encodeURIComponent(seed)}`);
        const list = arr(arr(json(page.body))[1]).map(str).filter(Boolean);
        return { page, list: list.map((query) => ({ query, market })) };
      });
      const feedJob = pool(topic.feeds, 4, async (feed) => {
        const page = await get(feed.url);
        const items = page.status === 200 ? recent(parseFeed(page.body), today) : [];
        note(feed.name, page, items.length);
        // A real feed without recent items works, it just has no news this fortnight
        if (page.status === 200 && !items.length && /<(rss|feed)\b/i.test(page.body)) Object.assign(sources[sources.length - 1], { ok: true, note: "nothing new" });
        return items.map((i): Story => ({ source: feed.name, title: i.title, url: i.url, date: i.date }));
      });
      const extraJob = topic.id === "crypto" ? coingecko(note) : topic.id === "ai-app-development" ? hackerNews(since, note, sources) : Promise.resolve([]);
      const [suggest, feeds, extra] = await Promise.all([suggestJob, feedJob, extraJob]);
      const failed = suggest.find((s) => s.page.status !== 200);
      note(`Google autocomplete: ${topic.name}`, failed?.page ?? { status: 200 }, suggest.reduce((n, s) => n + s.list.length, 0));
      return { topic, searches: toSearches(suggest.flatMap((s) => s.list), entries), stories: [...extra, ...feeds.flat()] };
    }),
  );

  const [trends, topics] = await Promise.all([trendsJob, topicsJob]);
  return {
    date: today.toISOString().slice(0, 10),
    topics: topics.map(({ topic, searches, stories }) => ({
      id: topic.id,
      name: topic.name,
      searches,
      trending: trends.flat().filter((t) => mentions(`${t.title} ${t.extra}`, topic.words)).map(({ source, title, url, date }) => ({ source, title, url, date })),
      stories,
    })),
    sources,
  };
}

type Note = (name: string, page: { status: number; error?: string }, items: number) => void;

async function coingecko(note: Note): Promise<Story[]> {
  const page = await get("https://api.coingecko.com/api/v3/search/trending");
  const coins = arr(rec(json(page.body)).coins).map((c) => rec(rec(c).item));
  note("CoinGecko trending", page, coins.length);
  const names = coins.map((c) => `${str(c.name)} (${str(c.symbol)})`).filter((n) => n.length > 3).slice(0, 10);
  return names.length ? [{ source: "CoinGecko trending", title: `Most searched coins now: ${names.join(", ")}`, url: "https://www.coingecko.com/en/highlights/trending-crypto", date: null }] : [];
}

async function hackerNews(since: number, note: Note, sources: SourceStatus[]): Promise<Story[]> {
  const lists = await pool(["vibe coding", "coding agent", "prompt injection"], 3, async (q) => {
    const page = await get(`https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=6&numericFilters=${encodeURIComponent(`created_at_i>${since},points>20`)}&query=${encodeURIComponent(q)}`);
    const found = rec(json(page.body)).hits;
    const hits = arr(found).map(rec);
    note(`Hacker News: ${q}`, page, hits.length);
    if (Array.isArray(found) && !hits.length) Object.assign(sources[sources.length - 1], { ok: true, note: "nothing new" });
    return hits.map((h): Story => ({
      source: "Hacker News",
      title: str(h.title),
      url: `https://news.ycombinator.com/item?id=${str(h.objectID)}`,
      date: str(h.created_at).slice(0, 10) || null,
      points: num(h.points),
    }));
  });
  const byUrl = new Map(lists.flat().filter((s) => s.title).map((s) => [s.url, s]));
  return [...byUrl.values()].sort((a, b) => (b.points ?? 0) - (a.points ?? 0));
}

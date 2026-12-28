import type { Lang } from "@/lib/i18n/config";
import type { Block } from "./types";

export type Heading = { id: string; text: string; level: 2 | 3 };

/** Table-of-contents entries (h2/h3 blocks plus FAQ/sources blocks that carry their own id + title). */
export function headingsOf(body: Block[]): Heading[] {
  return body.flatMap((b): Heading[] => {
    if (b.type === "h2" || b.type === "h3") {
      return [{ id: b.id, text: stripMarkup(b.text), level: b.type === "h2" ? 2 : 3 }];
    }
    if ((b.type === "faq" || b.type === "sources") && b.id && b.title) {
      return [{ id: b.id, text: stripMarkup(b.title), level: 2 }];
    }
    return [];
  });
}

/** Every heading id in a block list; used to reject duplicates at build time. */
export function headingIdsOf(blocks: Block[]): string[] {
  return headingsOf(blocks).map((h) => h.id);
}

export function stripMarkup(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\((?:[^()\s]|\([^()\s]*\))+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

function blockText(b: Block): string {
  switch (b.type) {
    case "h2":
    case "h3":
    case "p":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "callout":
    case "quote":
      return b.text;
    case "figure":
      return b.caption;
    case "table":
      return [b.caption, ...b.head, ...b.rows.flat()].join(" ");
    case "gallery":
      return b.items.map((i) => i.label).join(" ") + " " + b.caption;
    case "video":
      return b.title + " " + b.caption;
    case "steps":
      return b.items.map((i) => `${i.title} ${i.text}`).join(" ");
    case "keyFacts":
      return b.items.map((i) => `${i.label} ${i.value}`).join(" ");
    case "faq":
      return b.items.map((i) => `${i.q} ${i.a}`).join(" ");
    case "fees":
    case "referral":
      return b.text ?? "";
    case "code":
      return b.caption;
    case "sources":
      return "";
  }
}

const WORDS_PER_MINUTE: Record<Lang, number> = { en: 220, fr: 200, ar: 180 };

export function readingMinutes(lang: Lang, summary: string, body: Block[]): number {
  const text = stripMarkup([summary, ...body.map(blockText)].join(" "));
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE[lang]));
}

export function wordCountOf(summary: string, body: Block[]): number {
  return stripMarkup([summary, ...body.map(blockText)].join(" ")).split(/\s+/).filter(Boolean).length;
}

export type VideoBlock = Extract<Block, { type: "video" }>;

export function videosOf(blocks: Block[]): VideoBlock[] {
  return blocks.filter((b): b is VideoBlock => b.type === "video");
}

/** Official sources listed on the page (sources blocks), published as the article's citations in JSON-LD. */
export function sourcesOf(blocks: Block[]): { name: string; url: string }[] {
  return blocks.flatMap((b) =>
    b.type === "sources" ? b.items.map((i) => ({ name: stripMarkup(i.label), url: i.url })) : [],
  );
}

/** Plain-text FAQ pairs for FAQPage JSON-LD (markup stripped). */
export function faqPairsOf(body: Block[]): { q: string; a: string }[] {
  return body.flatMap((b) =>
    b.type === "faq" ? b.items.map((i) => ({ q: stripMarkup(i.q), a: stripMarkup(i.a) })) : [],
  );
}

/** True when a post shows a referral link, so the page adds the affiliate disclosure at the top. */
export function hasReferral(blocks: Block[]): boolean {
  return blocks.some((b) => b.type === "referral") || JSON.stringify(blocks).includes("](ref:");
}

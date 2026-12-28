import type { Lang } from "@/lib/i18n/config";
import type { FeeId } from "@/content/fees";
import type { ReferralId } from "@/content/referrals";
import type { CountryId } from "./topics";

/** Each category belongs to one topic (topics.ts): Europe, crypto or AI app development. */
export type CategoryId =
  | "documents" | "work" | "studies" | "language" | "daily-life" | "money"
  | "bitcoin" | "solana" | "crypto-basics"
  | "ai-coding" | "architecture" | "security";

/**
 * Article body as typed blocks. Text fields accept light inline markup:
 * **bold**, *italic*, `code` and [label](https://url). See components/blog/Inline.tsx.
 */
export type Block =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "callout"; tone: "tip" | "warning" | "note"; title?: string; text: string }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "keyFacts"; items: { label: string; value: string }[] }
  | {
      type: "figure";
      /** Path under /public, e.g. "/blog/colosseum-rome.webp" */
      src: string;
      width: number;
      height: number;
      alt: string;
      caption: string;
      /** Required for CC BY / CC BY-SA images; omit for own work and CC0 */
      credit?: { text: string; url: string };
    }
  | {
      type: "video";
      /** YouTube and Vimeo use their privacy-friendly embeds; "file" plays a self-hosted video under /public */
      provider: "youtube" | "vimeo" | "file";
      /** Video id for youtube/vimeo, or a path like "/blog/intro.mp4" for "file" */
      id: string;
      /** Accessible iframe title and VideoObject name */
      title: string;
      /** VideoObject description (what the video covers) */
      description: string;
      caption: string;
      /** ISO date the video was published (VideoObject uploadDate) */
      uploadDate: string;
      /** Path under /public. YouTube falls back to its own thumbnail; vimeo/file need one for VideoObject. */
      thumbnail?: string;
      /** ISO 8601 duration, e.g. "PT3M20S" */
      duration?: string;
      /** Aspect ratio source; defaults to 16:9 */
      width?: number;
      height?: number;
      /** Optional WebVTT captions for provider "file" */
      captions?: { src: string; lang: string; label: string };
      credit?: { text: string; url: string };
    }
  | {
      type: "gallery";
      /** Shown under the grid, e.g. what the trades have in common */
      caption: string;
      /** 3 to 9 photos; the first one is the large tile. Use small files (800 px wide) under /public/blog/gallery/ */
      items: {
        src: string;
        width: number;
        height: number;
        alt: string;
        /** Short label on the tile, e.g. "Hospitality" */
        label: string;
        credit: { text: string; url: string };
      }[];
    }
  | {
      type: "table";
      /** Short sentence above the table saying what it shows */
      caption: string;
      /** Column headings (2 to 4 columns keep it readable on phones) */
      head: string[];
      /** One array per row, same length as head; cells accept inline markup */
      rows: string[][];
    }
  /** Code sample, always shown left to right. Keep `code` in the article's code.ts, shared by the three languages. */
  | { type: "code"; caption: string; code: string }
  | { type: "quote"; text: string; cite?: string }
  /**
   * Fee box: amounts come from src/content/fees.ts (never typed in the article). `total` adds a
   * sum row (same currency only), `tnd` shows "about X TND" for EUR rows, `hub` links to the
   * payment guide. No `id` field, so the cross-language id check is not affected.
   */
  | { type: "fees"; title?: string; text?: string; feeIds: FeeId[]; total?: boolean; tnd?: boolean; hub?: boolean }
  /** Referral card for a provider in src/content/referrals.ts; adds the affiliate disclosure. */
  | { type: "referral"; provider: ReferralId; text?: string }
  // id + title give the block its own h2 (and a table-of-contents entry); without them a default label is used
  | { type: "faq"; id?: string; title?: string; items: { q: string; a: string }[] }
  | { type: "sources"; id?: string; title?: string; items: { label: string; url: string }[] };

/** Per-language fields. Slugs are translated, so they differ between languages. */
export type ArticleTranslation = {
  slug: string;
  /** Old slugs of this page: each one gets a static page that forwards to the current URL */
  formerSlugs?: string[];
  title: string;
  /** Short link label (e.g. on the blog index persona cards). Falls back to the title. */
  shortTitle?: string;
  /** Second line under the H1 when the full title is long (e.g. what the guide covers) */
  subtitle?: string;
  seoTitle: string;
  metaDescription: string;
  /** Answer-first summary; shown at the top of the guide card and quoted by answer engines. */
  summary: string;
  /** The article itself. Shown in the main column, so readers see it immediately. */
  body: Block[];
  /** Explanation and guidance (key facts, steps, FAQ, sources). Shown in the scrollable side card. */
  guide?: Block[];
  /** Alt text for the share image (og:image / JSON-LD image) */
  imageAlt?: string;
  /** Primary search phrases for this language; used in JSON-LD only, never rendered */
  keywords?: string[];
};

export type Article = {
  /** Shared across languages; the language switcher maps through this. */
  id: string;
  category: CategoryId;
  /** Europe topic only: the country the post is about. Omitted = Italy. */
  country?: CountryId;
  /** ISO dates (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt: string;
  /** Null until the facts in the article have been checked against an official source. */
  lastVerified: string | null;
  /** Share image (Open Graph + JSON-LD). 1200x630 recommended. */
  image?: { src: string; width: number; height: number };
  /** A language may be missing while a translation is in progress. */
  translations: Partial<Record<Lang, ArticleTranslation>>;
};

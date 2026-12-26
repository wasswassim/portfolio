// What the idea finder reads for each blog topic. Every source is free and needs no key.
// The topic ids match src/content/articles/topics.ts.
export type Feed = { name: string; url: string };
export type TopicSources = {
  id: "study-work-europe" | "crypto" | "ai-app-development";
  name: string;
  /** Google autocomplete seeds, per market ("gl:hl") */
  suggest: { market: string; seeds: string[] }[];
  feeds: Feed[];
  /** Words that tie a trending search or a story to the topic (plain text, matched as whole words) */
  words: string[];
};

const news = (q: string, hl: string, gl: string): Feed => ({
  name: `Google News: ${q}`,
  url: `https://news.google.com/rss/search?q=${encodeURIComponent(`${q} when:14d`)}&hl=${hl}&gl=${gl}&ceid=${gl}:${hl.split("-")[0]}`,
});

/** Countries the blog covers (owner decision 2026-12-26: Germany after Italy). Add a new one here and to the feeds below. */
export const EUROPE_COUNTRIES = ["en italie", "en allemagne"];

export const TOPIC_SOURCES: readonly TopicSources[] = [
  {
    id: "study-work-europe",
    name: "Study and work in Europe",
    suggest: [
      { market: "tn:fr", seeds: EUROPE_COUNTRIES.flatMap((c) => [`étudier ${c} tunisien`, `travailler ${c} tunisien`, `contrat de travail ${c} tunisien`]) },
      { market: "tn:fr", seeds: ["ausbildung tunisie", "ausbildung allemagne tunisien", "visa allemagne tunisie", "goethe institut tunis", "compte bloqué allemagne", "chancenkarte tunisie"] },
      { market: "tn:ar", seeds: ["الدراسة في إيطاليا للتونسيين", "العمل في إيطاليا للتونسيين", "الدراسة في ألمانيا للتونسيين", "العمل في ألمانيا للتونسيين"] },
    ],
    feeds: [
      news("visa étudiant tunisiens", "fr", "TN"),
      news("Allemagne visa tunisiens", "fr", "TN"),
      news("Ausbildung Tunisie", "fr", "TN"),
      news("ausländische Studierende Visum Deutschland", "de", "DE"),
      news("decreto flussi tunisini", "it", "IT"),
      news("studenti stranieri università permesso di soggiorno", "it", "IT"),
    ],
    words: ["visa", "universitaly", "ausbildung", "daad", "goethe", "chancenkarte", "visum", "bourse", "permesso", "flussi", "schengen", "tls", "vfs", "erasmus", "تأشيرة", "منحة"],
  },
  {
    id: "crypto",
    name: "Crypto (BTC and Solana)",
    suggest: [
      { market: "us:en", seeds: ["bitcoin how", "what is bitcoin", "solana how to", "what is solana", "solana vs", "bitcoin wallet"] },
      { market: "tn:fr", seeds: ["bitcoin tunisie", "crypto tunisie", "solana"] },
    ],
    feeds: [
      news("bitcoin", "en-US", "US"),
      news("solana", "en-US", "US"),
      news("site:solana.com", "en-US", "US"),
      news("crypto tunisie", "fr", "TN"),
      { name: "Decrypt", url: "https://decrypt.co/feed" },
      { name: "Cointelegraph: Bitcoin", url: "https://cointelegraph.com/rss/tag/bitcoin" },
      { name: "Bitcoin Optech (developers)", url: "https://bitcoinops.org/feed.xml" },
      { name: "Bitcoin Core (releases)", url: "https://bitcoincore.org/en/rss.xml" },
    ],
    words: ["bitcoin", "btc", "solana", "sol", "crypto", "stablecoin", "usdc", "mica"],
  },
  {
    id: "ai-app-development",
    name: "AI app development",
    suggest: [
      { market: "us:en", seeds: ["vibe coding", "vibe coding how to", "ai coding agent", "claude code how to", "cursor ai how to", "ai app security", "ai app architecture"] },
      { market: "fr:fr", seeds: ["vibe coding", "créer une application avec ia"] },
    ],
    feeds: [
      news('"vibe coding"', "en-US", "US"),
      news("AI coding agent security", "en-US", "US"),
      { name: "OWASP GenAI Security", url: "https://genai.owasp.org/feed/" },
      { name: "GitHub blog", url: "https://github.blog/feed/" },
      { name: "Simon Willison", url: "https://simonwillison.net/atom/everything/" },
      { name: "OpenAI news", url: "https://openai.com/news/rss.xml" },
    ],
    words: ["vibe coding", "ai coding", "coding agent", "claude", "cursor", "copilot", "codex", "prompt injection", "llm", "mcp", "ai agent", "ai agents"],
  },
];

/** Google's daily trending searches, for the readers' countries */
export const TREND_GEOS = ["TN", "IT", "DE", "US"];

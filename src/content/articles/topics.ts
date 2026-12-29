import type { Lang } from "@/lib/i18n/config";
import type { CategoryId } from "./types";

/**
 * The blog's topics. Each one gets a page at /{lang}/blog/topic/{id}/ as soon as it has a post.
 * A post's topic comes from its category, so existing posts need no extra field and their URLs
 * never change. Country grouping applies to the Europe topic only (see COUNTRIES).
 *
 * The blog index (/{lang}/blog/) shows one card per topic. The Europe topic opens on its countries,
 * and each country with posts has its own page (/{lang}/blog/topic/study-work-europe/italy/).
 */
export type Topic = {
  /** Also the URL segment, the same in every language */
  id: string;
  categories: readonly CategoryId[];
  /** Short name on the topic cards, in breadcrumbs and in llms.txt */
  name: Record<Lang, string>;
  /** H1 of the topic page */
  heading: Record<Lang, string>;
  /** Intro of the topic page, also the text of its card on the blog index */
  lead: Record<Lang, string>;
  /** 30 to 60 characters */
  seoTitle: Record<Lang, string>;
  /** 120 to 160 characters */
  metaDescription: Record<Lang, string>;
};

export const TOPICS = [
  {
    id: "study-work-europe",
    categories: ["documents", "work", "studies", "language", "daily-life", "money"],
    name: {
      en: "Study and work in Europe",
      fr: "Étudier et travailler en Europe",
      ar: "الدراسة والعمل في أوروبا",
    },
    heading: {
      en: "Study and work in Europe: guides for Tunisians, by country",
      fr: "Étudier et travailler en Europe : guides par pays pour les Tunisiens",
      ar: "الدراسة والعمل في أوروبا: أدلة للتونسيين حسب البلد",
    },
    lead: {
      en: "Applications, visas, work contracts, housing, money and paperwork, one country at a time, with links to the official sources.",
      fr: "Candidatures, visas, contrats de travail, logement, argent et démarches, pays par pays, avec les liens vers les sources officielles.",
      ar: "الترشح والتأشيرة وعقد العمل والسكن والمال والوثائق، بلدًا بعد بلد، مع روابط المصادر الرسمية.",
    },
    seoTitle: {
      en: "Study and Work in Europe for Tunisians: Guides by Country",
      fr: "Étudier et travailler en Europe : guides pour les Tunisiens",
      ar: "الدراسة والعمل في أوروبا للتونسيين: أدلة حسب البلد",
    },
    metaDescription: {
      en: "Practical guides for Tunisians who want to study or work in Europe, sorted by country: applications, visas, contracts, housing and fees, with sources.",
      fr: "Guides pratiques pour les Tunisiens qui veulent étudier ou travailler en Europe, classés par pays : candidatures, visas, contrats, logement et frais.",
      ar: "أدلة عملية للتونسيين الراغبين في الدراسة أو العمل في أوروبا، مرتبة حسب البلد: الترشح والتأشيرة وعقود العمل والسكن والمصاريف، مع روابط المصادر الرسمية.",
    },
  },
  {
    id: "crypto",
    categories: ["bitcoin", "solana", "crypto-basics"],
    name: { en: "Crypto", fr: "Crypto", ar: "العملات الرقمية" },
    heading: {
      en: "Crypto explained: Bitcoin, Solana and how to stay safe",
      fr: "La crypto expliquée : Bitcoin, Solana et sécurité",
      ar: "شرح العملات الرقمية: بيتكوين وسولانا وقواعد الأمان",
    },
    lead: {
      en: "How Bitcoin and Solana work, what the news means and which risks to know. No price predictions and no investment advice.",
      fr: "Comment fonctionnent Bitcoin et Solana, ce que signifie l'actualité et les risques à connaître. Ni prévision de prix, ni conseil en investissement.",
      ar: "كيف تعمل بيتكوين وسولانا، وماذا تعني الأخبار، وما المخاطر التي يجب معرفتها. دون توقعات للأسعار ودون نصائح استثمارية.",
    },
    seoTitle: {
      en: "Crypto Explained: Bitcoin and Solana Guides",
      fr: "La crypto expliquée : guides Bitcoin et Solana",
      ar: "شرح العملات الرقمية: أدلة بيتكوين وسولانا",
    },
    metaDescription: {
      en: "Plain guides to Bitcoin and Solana: how they work, what the news means, wallets, fees, security and legal limits. No price predictions, no advice.",
      fr: "Guides clairs sur Bitcoin et Solana : fonctionnement, actualité, portefeuilles, frais, sécurité et limites légales. Sans prévision de prix ni conseil.",
      ar: "أدلة واضحة حول بيتكوين وسولانا: طريقة العمل ومعنى الأخبار والمحافظ والرسوم والأمان والحدود القانونية، دون توقعات للأسعار ودون نصائح استثمارية.",
    },
  },
  {
    id: "ai-app-development",
    categories: ["ai-coding", "architecture", "security"],
    name: { en: "AI app development", fr: "Développer des apps avec l'IA", ar: "تطوير التطبيقات بالذكاء الاصطناعي" },
    heading: {
      en: "Building apps with AI: vibe coding with good practices",
      fr: "Créer des apps avec l'IA : le vibe coding avec de bonnes pratiques",
      ar: "بناء التطبيقات بالذكاء الاصطناعي: vibe coding بممارسات سليمة",
    },
    lead: {
      en: "How to build real apps with AI coding tools: clear prompts, sound system architecture and security checks before you ship.",
      fr: "Comment créer de vraies applications avec les outils d'IA : prompts clairs, architecture solide et contrôles de sécurité avant la mise en ligne.",
      ar: "كيف تبني تطبيقات حقيقية بأدوات الذكاء الاصطناعي: تعليمات واضحة وبنية نظام سليمة وفحوصات أمنية قبل النشر.",
    },
    seoTitle: {
      en: "Building Apps with AI: Vibe Coding Done Right",
      fr: "Créer des apps avec l'IA : guides de vibe coding",
      ar: "بناء التطبيقات بالذكاء الاصطناعي: أدلة vibe coding",
    },
    metaDescription: {
      en: "Guides to building apps with AI coding tools: prompts, system architecture, testing and cyber security, so what you ship keeps working and stays safe.",
      fr: "Guides pour créer des apps avec les outils d'IA : prompts, architecture système, tests et cybersécurité, pour des projets fiables, sûrs et maintenables.",
      ar: "أدلة لبناء التطبيقات بأدوات الذكاء الاصطناعي: كتابة التعليمات وبنية النظام والاختبار والأمن السيبراني، حتى يعمل ما تنشره بثبات ويبقى آمنًا.",
    },
  },
] as const satisfies readonly Topic[];

export type TopicId = (typeof TOPICS)[number]["id"];

/**
 * Countries of the Europe topic, in display order. To open a new one, add it here and set
 * `country` in the article (npm run new-article -- <id> <category> <country>).
 */
export const COUNTRIES = {
  italy: { en: "Italy", fr: "Italie", ar: "إيطاليا" },
  germany: { en: "Germany", fr: "Allemagne", ar: "ألمانيا" },
} as const satisfies Record<string, Record<Lang, string>>;

export type CountryId = keyof typeof COUNTRIES;

/** Text of a country's card on the Europe page. A country without posts shows as "coming soon". */
export const COUNTRY_LEADS: Record<CountryId, Record<Lang, string>> = {
  italy: {
    en: "University applications, the student visa, work contracts, residenza, housing and daily life in Rome.",
    fr: "Candidatures à l'université, visa étudiant, contrats de travail, residenza, logement et vie quotidienne à Rome.",
    ar: "الترشح للجامعة وتأشيرة الطالب وعقود العمل والـ residenza والسكن والحياة اليومية في روما.",
  },
  germany: {
    en: "Studying, vocational training and working in Germany.",
    fr: "Études, formation professionnelle et travail en Allemagne.",
    ar: "الدراسة والتكوين المهني والعمل في ألمانيا.",
  },
};

/** Posts written before the Europe topic have no `country` field: they are all about Italy. */
export const DEFAULT_COUNTRY: CountryId = "italy";

export const EUROPE_TOPIC: TopicId = "study-work-europe";

const topicByCategory = new Map<CategoryId, Topic & { id: TopicId }>();
for (const topic of TOPICS) {
  for (const category of topic.categories) {
    if (topicByCategory.has(category)) throw new Error(`Category "${category}" is in more than one topic`);
    topicByCategory.set(category, topic);
  }
}

export function topicOfCategory(category: CategoryId): Topic & { id: TopicId } {
  const topic = topicByCategory.get(category);
  if (!topic) throw new Error(`Category "${category}" has no topic (see src/content/articles/topics.ts)`);
  return topic;
}

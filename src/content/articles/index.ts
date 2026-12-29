import { LANGS, type Lang } from "@/lib/i18n/config";
import { articlePath, countryPath, topicPath } from "@/lib/i18n/routes";
import { headingIdsOf } from "./blocks";
import { workInItalyFromTunisia } from "./data/work-in-italy-from-tunisia/article";
import { workContractInItaly } from "./data/work-contract-in-italy/article";
import { studyInItaly } from "./data/study-in-italy/article";
import { applyUniversityRome } from "./data/apply-university-rome/article";
import { documentsForItaly } from "./data/documents-for-italy/article";
import { lazioDiscoScholarship } from "./data/lazio-disco-scholarship/article";
import { italyStudentVisa } from "./data/italy-student-visa/article";
import { arrivingInRome } from "./data/arriving-in-rome/article";
import { studentHousingRome } from "./data/student-housing-rome/article";
import { internationalCardTunisia } from "./data/international-card-tunisia/article";
import { technologyCardTunisia } from "./data/technology-card-tunisia/article";
import { payPagopaFromAbroad } from "./data/pay-pagopa-from-abroad/article";
import { redotpayTunisia } from "./data/redotpay-tunisia/article";
import { bankAccountItalyStudent } from "./data/bank-account-italy-student/article";
import { residenzaRome } from "./data/residenza-rome/article";
import { studentJobsRome } from "./data/student-jobs-rome/article";
import { wscTunisia } from "./data/wsc-tunisia/article";
import { firstYearBudget } from "./data/first-year-budget/article";
import { residenceFormRome } from "./data/residence-form-rome/article";
import { iseeParificatoDocuments } from "./data/isee-parificato-documents/article";
import { convertTunisianDrivingLicenceItaly } from "./data/convert-tunisian-driving-licence-italy/article";
import { cryptoLegalTunisia } from "./data/crypto-legal-tunisia/article";
import { aiAppArchitecture } from "./data/ai-app-architecture/article";
import { SERIES, type Series } from "./series";
import { COUNTRIES, DEFAULT_COUNTRY, EUROPE_TOPIC, TOPICS, topicOfCategory, type CountryId, type Topic, type TopicId } from "./topics";
import type { Article, ArticleTranslation } from "./types";

// One file per article under ./data; add it to this list to publish it.
export const ARTICLES: readonly Article[] = [
  workInItalyFromTunisia,
  workContractInItaly,
  studyInItaly,
  applyUniversityRome,
  documentsForItaly,
  lazioDiscoScholarship,
  italyStudentVisa,
  arrivingInRome,
  studentHousingRome,
  internationalCardTunisia,
  technologyCardTunisia,
  payPagopaFromAbroad,
  redotpayTunisia,
  bankAccountItalyStudent,
  residenzaRome,
  studentJobsRome,
  wscTunisia,
  firstYearBudget,
  residenceFormRome,
  iseeParificatoDocuments,
  convertTunisianDrivingLicenceItaly,
  cryptoLegalTunisia,
  aiAppArchitecture,
];

// Countries group the Europe topic only, so a country on any other post is a mistake.
for (const article of ARTICLES) {
  if (article.country && topicOfCategory(article.category).id !== EUROPE_TOPIC) {
    throw new Error(`Article "${article.id}": only posts of the Europe topic have a country`);
  }
}

// Fail the build on content mistakes: duplicate heading ids would break the table of
// contents and in-page links.
for (const article of ARTICLES) {
  for (const lang of LANGS) {
    const t = article.translations[lang];
    if (!t) continue;
    const ids = headingIdsOf([...t.body, ...(t.guide ?? [])]);
    const dupe = ids.find((id, i) => ids.indexOf(id) !== i);
    if (dupe) throw new Error(`Article "${article.id}" (${lang}): duplicate heading id "${dupe}"`);
    for (const b of [...t.body, ...(t.guide ?? [])]) {
      if (b.type === "table" && b.rows.some((r) => r.length !== b.head.length)) {
        throw new Error(`Article "${article.id}" (${lang}): a table row does not have ${b.head.length} cells ("${b.caption}")`);
      }
    }
  }
}

// A series may only list published articles, and an article may sit in one series only.
const seriesOfArticle = new Map<string, Series>();
for (const series of SERIES) {
  for (const id of series.articleIds) {
    if (!ARTICLES.some((a) => a.id === id)) throw new Error(`Series "${series.id}": unknown article "${id}"`);
    if (seriesOfArticle.has(id)) throw new Error(`Article "${id}" is in more than one series`);
    seriesOfArticle.set(id, series);
  }
}

function articleById(id: string): Article | undefined {
  return ARTICLES.find((a) => a.id === id);
}

export function articleBySlug(
  lang: Lang,
  slug: string,
): { article: Article; translation: ArticleTranslation } | undefined {
  for (const article of ARTICLES) {
    const translation = article.translations[lang];
    if (translation && translation.slug === slug) return { article, translation };
  }
  return undefined;
}

/**
 * Resolves an in-text link to another article, written `article:<id>` or `article:<id>#<heading>`,
 * to its path in the given language. Null when the article has no translation in that language.
 */
export function resolveArticleLink(lang: Lang, href: string): string | null {
  const m = /^article:([a-z0-9-]+)(#[a-z0-9-]+)?$/.exec(href);
  const t = m ? articleById(m[1])?.translations[lang] : undefined;
  return t ? articlePath(lang, t.slug) + (m?.[2] ?? "") : null;
}

/** Path and short label of an article in a language, for links built in code. Throws (fails the build) when it has no translation there. */
export function articleLink(lang: Lang, id: string): { href: string; label: string } {
  const t = articleById(id)?.translations[lang];
  if (!t) throw new Error(`Article "${id}" has no ${lang} translation`);
  return { href: articlePath(lang, t.slug), label: t.shortTitle ?? t.title };
}

export type ArticlePhoto = { src: string; width: number; height: number; alt: string; credit?: { text: string; url: string } };

/** A picture from an article (figure or gallery tile), with its alt text and credit in that language. Throws when it is not there. */
export function articlePhoto(lang: Lang, id: string, src: string): ArticlePhoto {
  const t = articleById(id)?.translations[lang];
  for (const b of t ? [...t.body, ...(t.guide ?? [])] : []) {
    if (b.type === "figure" && b.src === src) return { src, width: b.width, height: b.height, alt: b.alt, credit: b.credit };
    if (b.type === "gallery") {
      const item = b.items.find((i) => i.src === src);
      if (item) return { src, width: item.width, height: item.height, alt: item.alt, credit: item.credit };
    }
  }
  throw new Error(`Article "${id}" (${lang}) has no picture "${src}"`);
}

export type SeriesPart = { article: Article; translation: ArticleTranslation; part: number };

export type SeriesPosition = {
  series: Series;
  /** 1-based part number of the current article */
  part: number;
  total: number;
  parts: SeriesPart[];
  hub: SeriesPart;
  prev?: SeriesPart;
  next?: SeriesPart;
};

/** Where an article sits in its series, counting only the parts that exist in this language. */
export function seriesPosition(article: Article, lang: Lang): SeriesPosition | undefined {
  const series = seriesOfArticle.get(article.id);
  if (!series) return undefined;
  const parts = series.articleIds.flatMap((id): SeriesPart[] => {
    const a = articleById(id);
    const translation = a?.translations[lang];
    return a && translation ? [{ article: a, translation, part: 0 }] : [];
  });
  parts.forEach((p, i) => (p.part = i + 1));
  const index = parts.findIndex((p) => p.article.id === article.id);
  if (index < 0 || parts.length < 2) return undefined;
  return {
    series,
    part: index + 1,
    total: parts.length,
    parts,
    hub: parts[0],
    prev: parts[index - 1],
    next: parts[index + 1],
  };
}

/** Current slug of the article a former (renamed) slug belonged to, in that language. */
export function slugForFormerSlug(lang: Lang, slug: string): string | undefined {
  for (const article of ARTICLES) {
    const translation = article.translations[lang];
    if (translation?.formerSlugs?.includes(slug)) return translation.slug;
  }
  return undefined;
}

/** (lang, slug) pairs of former slugs, so each old URL still gets a page (a redirect). */
export function formerArticleParams(): { lang: Lang; slug: string }[] {
  return ARTICLES.flatMap((article) =>
    LANGS.flatMap((lang) => (article.translations[lang]?.formerSlugs ?? []).map((slug) => ({ lang, slug }))),
  );
}

/** (lang, slug) pairs for generateStaticParams; only languages that exist for the article. */
export function allArticleParams(): { lang: Lang; slug: string }[] {
  const out: { lang: Lang; slug: string }[] = [];
  for (const article of ARTICLES) {
    for (const lang of LANGS) {
      const t = article.translations[lang];
      if (t) out.push({ lang, slug: t.slug });
    }
  }
  return out;
}

/**
 * Newest first, but the parts of a series stay together in reading order (hub first),
 * placed where the series' newest part would be.
 */
export function articlesForLang(lang: Lang): { article: Article; translation: ArticleTranslation }[] {
  const groupDate = (a: Article) => {
    const series = seriesOfArticle.get(a.id);
    if (!series) return a.publishedAt;
    return series.articleIds.map((id) => articleById(id)!.publishedAt).sort().at(-1)!;
  };
  const partIndex = (a: Article) => seriesOfArticle.get(a.id)?.articleIds.indexOf(a.id) ?? 0;
  const groupId = (a: Article) => seriesOfArticle.get(a.id)?.id ?? a.id;
  return ARTICLES.flatMap((article) => {
    const translation = article.translations[lang];
    return translation ? [{ article, translation }] : [];
  }).sort(
    (a, b) =>
      groupDate(b.article).localeCompare(groupDate(a.article)) ||
      groupId(a.article).localeCompare(groupId(b.article)) ||
      partIndex(a.article) - partIndex(b.article),
  );
}

/** Topics with at least one post in this language, in display order. */
export function liveTopics(lang: Lang): (Topic & { id: TopicId })[] {
  return TOPICS.filter((topic) => articlesForTopic(lang, topic.id).length > 0);
}

/** Posts of one topic, in the same order as articlesForLang. */
export function articlesForTopic(lang: Lang, topicId: TopicId): { article: Article; translation: ArticleTranslation }[] {
  return articlesForLang(lang).filter(({ article }) => topicOfCategory(article.category).id === topicId);
}

/** Posts of the Europe topic about one country, in the same order as articlesForLang. */
export function articlesForCountry(lang: Lang, country: CountryId): { article: Article; translation: ArticleTranslation }[] {
  return articlesForTopic(lang, EUROPE_TOPIC).filter(({ article }) => (article.country ?? DEFAULT_COUNTRY) === country);
}

/** Countries with at least one post in this language, in display order. */
export function liveCountries(lang: Lang): CountryId[] {
  return (Object.keys(COUNTRIES) as CountryId[]).filter((country) => articlesForCountry(lang, country).length > 0);
}

/** The pages above a post, outermost first: its topic, then its country for the Europe topic. The last one lists the post. */
export function parentPages(lang: Lang, article: Article): { name: string; path: string }[] {
  const topic = topicOfCategory(article.category);
  const pages = [{ name: topic.name[lang], path: topicPath(lang, topic.id) }];
  if (topic.id === EUROPE_TOPIC) {
    const country = article.country ?? DEFAULT_COUNTRY;
    pages.push({ name: COUNTRIES[country][lang], path: countryPath(lang, topic.id, country) });
  }
  return pages;
}

export type TopicGroup = { id: string; title: string | null; posts: { article: Article; translation: ArticleTranslation }[] };
export type TopicSection = { country: CountryId | null; name: string | null; groups: TopicGroup[] };

/**
 * A topic page's posts: one section per country (Europe topic) or a single unnamed one, each split
 * into its series in display order. Posts outside a series come last, in a group without a title.
 */
export function topicSections(lang: Lang, topicId: TopicId): TopicSection[] {
  const posts = articlesForTopic(lang, topicId);
  const groupsOf = (list: typeof posts): TopicGroup[] => {
    const groups = new Map<string, TopicGroup>();
    const rest: TopicGroup = { id: "more", title: null, posts: [] };
    for (const post of list) {
      const series = seriesOfArticle.get(post.article.id);
      if (!series) {
        rest.posts.push(post);
        continue;
      }
      const group = groups.get(series.id) ?? { id: series.id, title: (series.topic ?? series.title)[lang], posts: [] };
      group.posts.push(post);
      groups.set(series.id, group);
    }
    return [...groups.values(), ...(rest.posts.length ? [rest] : [])];
  };
  if (topicId !== EUROPE_TOPIC) return posts.length ? [{ country: null, name: null, groups: groupsOf(posts) }] : [];
  return (Object.keys(COUNTRIES) as CountryId[]).flatMap((country) => {
    const list = articlesForCountry(lang, country);
    return list.length ? [{ country, name: COUNTRIES[country][lang], groups: groupsOf(list) }] : [];
  });
}

/** Languages that have at least one published article (empty language landings stay out of the sitemap and hreflang). */
export function langsWithArticles(): Lang[] {
  return LANGS.filter((lang) => ARTICLES.some((a) => a.translations[lang]));
}

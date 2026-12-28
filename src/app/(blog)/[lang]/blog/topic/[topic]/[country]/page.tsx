import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, DEFAULT_LANG, LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { articlePath, blogPath, countryPath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { articlesForCountry, liveCountries, resolveArticleLink, seriesPosition } from "@/content/articles";
import { COUNTRIES, COUNTRY_LEADS, EUROPE_TOPIC, TOPICS, type CountryId } from "@/content/articles/topics";
import { stripMarkup } from "@/content/articles/blocks";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/seo/site";
import { JsonLd, personLd, breadcrumbLd, collectionPageLd, faqLd } from "@/lib/seo/jsonld";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import BidiText from "@/components/blog/BidiText";
import BlogCardList, { type BlogCardItem } from "@/components/blog/BlogCardList";
import BlogPersonas from "@/components/blog/BlogPersonas";
import BlogFaq from "@/components/blog/BlogFaq";
import type { ArticleTranslation } from "@/content/articles/types";
import type { SearchDoc } from "@/lib/blog-search";

export const dynamicParams = false;

// Markdown to plain text for the search index: links keep their anchor, emphasis marks go
const plain = (s: string) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");

/** What the list search looks at for one post: keywords, summary, section headings and FAQ. */
function searchDoc(t: ArticleTranslation, extra: string[]): SearchDoc {
  const blocks = [...t.body, ...(t.guide ?? [])];
  return {
    title: t.title,
    description: [t.metaDescription, ...extra].join(" "),
    keywords: (t.keywords ?? []).join(" "),
    body: [t.summary, ...blocks.flatMap((b) => (b.type === "h2" || b.type === "h3" ? [b.text] : []))].map(plain).join(" "),
    faq: blocks.flatMap((b) => (b.type === "faq" ? b.items.map(({ q, a }) => ({ q: plain(q), a: plain(a) })) : [])),
  };
}

// Inline drops a link it cannot resolve, so a mistyped article id in the FAQ fails the build instead
function checkFaqLinks(lang: Lang, items: readonly { a: string }[]) {
  for (const { a } of items) {
    for (const [, href] of a.matchAll(/\]\((article:[^)\s]+)\)/g)) {
      if (!resolveArticleLink(lang, href)) throw new Error(`Blog index FAQ (${lang}): broken link "${href}"`);
    }
  }
}

type Props = { params: Promise<{ lang: string; topic: string; country: string }> };

// Only countries with posts get a page
export function generateStaticParams() {
  return LANGS.flatMap((lang) => liveCountries(lang).map((country) => ({ lang, topic: EUROPE_TOPIC, country })));
}

async function load({ params }: Props) {
  const { lang, topic, country: id } = await params;
  if (!isLang(lang) || topic !== EUROPE_TOPIC) notFound();
  const country = liveCountries(lang).find((c) => c === id);
  if (!country) notFound();
  return { lang: lang as Lang, country };
}

/** Title, description, heading and lead. Italy has its own full introduction, other countries use a short one. */
function introOf(lang: Lang, country: CountryId) {
  if (country === "italy") return getDictionary(lang).landing;
  const topic = TOPICS.find((t) => t.id === EUROPE_TOPIC)!;
  const name = COUNTRIES[country][lang];
  return {
    seoTitle: `${name} | ${topic.name[lang]}`,
    metaDescription: `${topic.name[lang]}, ${name}. ${COUNTRY_LEADS[country][lang]}`,
    heading: `${topic.name[lang]}: ${name}`,
    lead: COUNTRY_LEADS[country][lang],
  };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, country } = await load(props);
  const intro = introOf(lang, country);
  const pathFor = (l: Lang) => (liveCountries(l).includes(country) ? countryPath(l, EUROPE_TOPIC, country) : null);
  return buildMetadata({
    lang,
    path: countryPath(lang, EUROPE_TOPIC, country),
    title: intro.seoTitle,
    description: intro.metaDescription,
    languages: languageAlternates(pathFor, preferredPath(pathFor, blogPath(DEFAULT_LANG))),
  });
}

export default async function CountryPage(props: Props) {
  const { lang, country } = await load(props);
  const dict = getDictionary(lang);
  const intro = introOf(lang, country);
  const topic = TOPICS.find((t) => t.id === EUROPE_TOPIC)!;
  const path = countryPath(lang, EUROPE_TOPIC, country);
  const items = articlesForCountry(lang, country);
  // The reader profiles and the questions are about Italy
  const italy = country === "italy";
  const switcherPaths = Object.fromEntries(
    LANGS.map((l) => [l, liveCountries(l).includes(country) ? countryPath(l, EUROPE_TOPIC, country) : blogPath(l)]),
  ) as Record<Lang, string>;
  const dateFmt = new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: "long", timeZone: "UTC" });
  const faq = dict.landing.faq;
  if (italy) checkFaqLinks(lang, faq.items);

  return (
    <>
      <a href="#main" className="blog-skip">{dict.nav.skip}</a>
      <BlogHeader lang={lang} dict={dict} switcherPaths={switcherPaths} />
      <main id="main" className="blog-landing">
        {/* Hero: satellite view of Italy (NASA MODIS, public domain) behind the title, via CSS */}
        <section className={italy ? "blog-hero blog-hero--italy" : "blog-hero"}>
          <div className="blog-hero-inner">
            <p className="blog-eyebrow">
              <a href={blogPath(lang)}><BidiText lang={lang}>{dict.blogName}</BidiText></a> <span aria-hidden="true">/</span>{" "}
              <a href={topicPath(lang, topic.id)}>{topic.name[lang]}</a>
            </p>
            <h1 className="blog-h1"><BidiText lang={lang}>{intro.heading}</BidiText></h1>
            <p className="blog-lead"><BidiText lang={lang}>{intro.lead}</BidiText></p>
          </div>
          {italy && (
            <a
              className="blog-hero-credit"
              href="https://commons.wikimedia.org/wiki/File:Late_Summer_in_Italy_(MODIS_2025-09-21).jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {dict.landing.imageCredit}
            </a>
          )}
        </section>

        <div className="blog-main">
          {/* One card per post (newest first, series parts kept together in reading order), with a
              small search field above the cards. Every card is in the static HTML for crawlers. */}
          <BlogCardList
            lang={lang}
            items={items.map(({ article, translation }): BlogCardItem => {
              const series = seriesPosition(article, lang);
              const part = series ? dict.series.part(series.part, series.total) : undefined;
              const category = dict.categories[article.category];
              return {
                id: article.id,
                href: articlePath(lang, translation.slug),
                title: translation.title,
                description: translation.metaDescription,
                category,
                date: article.publishedAt,
                dateText: dateFmt.format(new Date(article.publishedAt)),
                part,
                search: searchDoc(translation, [category, part ?? ""]),
              };
            })}
            labels={{ ...dict.landing.search, read: dict.landing.read, allGuides: dict.landing.allGuides }}
            between={italy ? <BlogPersonas lang={lang} dict={dict} /> : null}
          />
          {italy && <BlogFaq lang={lang} title={faq.title} items={faq.items} />}
        </div>
      </main>
      <BlogFooter lang={lang} dict={dict} />
      <JsonLd
        data={[
          personLd(),
          breadcrumbLd([
            { name: SITE_NAME, path: "/" },
            { name: dict.blogName, path: blogPath(lang) },
            { name: topic.name[lang], path: topicPath(lang, topic.id) },
            { name: COUNTRIES[country][lang], path },
          ]),
          collectionPageLd({
            lang,
            path,
            name: intro.heading,
            description: intro.metaDescription,
            // Same order as the cards
            items: items.map(({ translation }) => ({ name: translation.title, path: articlePath(lang, translation.slug) })),
          }),
          ...(italy ? [faqLd(faq.items.map(({ q, a }) => ({ q, a: stripMarkup(a) })))] : []),
        ].filter((d) => d !== null)}
      />
    </>
  );
}

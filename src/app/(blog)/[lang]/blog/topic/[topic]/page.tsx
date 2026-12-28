import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, DEFAULT_LANG, LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { articlePath, blogPath, countryPath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { liveCountries, liveTopics, seriesPosition, topicSections } from "@/content/articles";
import { COUNTRIES, EUROPE_TOPIC } from "@/content/articles/topics";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/seo/site";
import { JsonLd, personLd, breadcrumbLd, collectionPageLd } from "@/lib/seo/jsonld";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import BidiText from "@/components/blog/BidiText";
import { CountryCards } from "@/components/blog/ChoiceCards";

export const dynamicParams = false;

// Only topics with posts get a page, so there is never an empty one
export function generateStaticParams() {
  return LANGS.flatMap((lang) => liveTopics(lang).map((t) => ({ lang, topic: t.id })));
}

type Props = { params: Promise<{ lang: string; topic: string }> };

const isLive = (lang: Lang, topicId: string) => liveTopics(lang).some((t) => t.id === topicId);

async function load({ params }: Props) {
  const { lang, topic: id } = await params;
  if (!isLang(lang)) notFound();
  const topic = liveTopics(lang).find((t) => t.id === id);
  if (!topic) notFound();
  return { lang: lang as Lang, topic };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, topic } = await load(props);
  const pathFor = (l: Lang) => (isLive(l, topic.id) ? topicPath(l, topic.id) : null);
  return buildMetadata({
    lang,
    path: topicPath(lang, topic.id),
    title: topic.seoTitle[lang],
    description: topic.metaDescription[lang],
    languages: languageAlternates(pathFor, preferredPath(pathFor, blogPath(DEFAULT_LANG))),
  });
}

export default async function TopicPage(props: Props) {
  const { lang, topic } = await load(props);
  const dict = getDictionary(lang);
  const path = topicPath(lang, topic.id);
  const sections = topicSections(lang, topic.id);
  const posts = sections.flatMap((s) => s.groups.flatMap((g) => g.posts));
  const switcherPaths = Object.fromEntries(
    LANGS.map((l) => [l, isLive(l, topic.id) ? topicPath(l, topic.id) : blogPath(l)]),
  ) as Record<Lang, string>;
  const dateFmt = new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: "long", timeZone: "UTC" });

  return (
    <>
      <a href="#main" className="blog-skip">{dict.nav.skip}</a>
      <BlogHeader lang={lang} dict={dict} switcherPaths={switcherPaths} />
      <main id="main" className="blog-main">
        <a href={blogPath(lang)} className="blog-back">
          <span className="blog-arrow" aria-hidden="true">→</span>
          {dict.topics.all}
        </a>
        <h1 className="blog-h1 blog-topic-h1"><BidiText lang={lang}>{topic.heading[lang]}</BidiText></h1>
        <p className="blog-lead"><BidiText lang={lang}>{topic.lead[lang]}</BidiText></p>

        {topic.id === EUROPE_TOPIC ? (
          <CountryCards lang={lang} dict={dict} />
        ) : (
          <section className="blog-topic-section">
            {sections.flatMap((s) => s.groups).map((group, _, all) => (
              <div key={group.id}>
                <h2 className="blog-section-title">
                  <BidiText lang={lang}>{group.title ?? (all.length > 1 ? dict.topics.more : dict.landing.allGuides)}</BidiText>
                </h2>
                <ul className="blog-list blog-cards">
                  {group.posts.map(({ article, translation }) => {
                    const series = seriesPosition(article, lang);
                    return (
                      <li key={article.id} className="blog-card">
                        <a href={articlePath(lang, translation.slug)}>
                          <span className="blog-meta">
                            <span className="blog-cat">{dict.categories[article.category]}</span>
                            <time dateTime={article.publishedAt}>{dateFmt.format(new Date(article.publishedAt))}</time>
                            {series && <span className="blog-part">{dict.series.part(series.part, series.total)}</span>}
                          </span>
                          <h3><BidiText lang={lang}>{translation.title}</BidiText></h3>
                          <p><BidiText lang={lang}>{translation.metaDescription}</BidiText></p>
                          <span className="blog-meta">
                            {dict.landing.read} <span className="blog-arrow" aria-hidden="true">→</span>
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        )}
      </main>
      <BlogFooter lang={lang} dict={dict} />
      <JsonLd
        data={[
          personLd(),
          breadcrumbLd([
            { name: SITE_NAME, path: "/" },
            { name: dict.blogName, path: blogPath(lang) },
            { name: topic.name[lang], path },
          ]),
          collectionPageLd({
            lang,
            path,
            name: topic.heading[lang],
            description: topic.metaDescription[lang],
            // The Europe page lists its countries, the others their posts
            items: topic.id === EUROPE_TOPIC
              ? liveCountries(lang).map((c) => ({ name: COUNTRIES[c][lang], path: countryPath(lang, topic.id, c) }))
              : posts.map(({ translation }) => ({ name: translation.title, path: articlePath(lang, translation.slug) })),
          }),
        ]}
      />
    </>
  );
}

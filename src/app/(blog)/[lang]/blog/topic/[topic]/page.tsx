import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, DEFAULT_LANG, LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { articlePath, blogPath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { liveTopics, seriesPosition, topicIndexed, topicSections } from "@/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/seo/site";
import { JsonLd, personLd, breadcrumbLd, collectionPageLd } from "@/lib/seo/jsonld";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import BidiText from "@/components/blog/BidiText";

export const dynamicParams = false;

// Only topics with posts get a page, so there is never an empty one
export function generateStaticParams() {
  return LANGS.flatMap((lang) => liveTopics(lang).map((t) => ({ lang, topic: t.id })));
}

type Props = { params: Promise<{ lang: string; topic: string }> };

async function load({ params }: Props) {
  const { lang, topic: id } = await params;
  if (!isLang(lang)) notFound();
  const topic = liveTopics(lang).find((t) => t.id === id);
  if (!topic) notFound();
  return { lang: lang as Lang, topic };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { lang, topic } = await load(props);
  const pathFor = (l: Lang) => (l === lang || topicIndexed(l, topic.id) ? topicPath(l, topic.id) : null);
  const meta = buildMetadata({
    lang,
    path: topicPath(lang, topic.id),
    title: topic.seoTitle[lang],
    description: topic.metaDescription[lang],
    languages: languageAlternates(pathFor, preferredPath(pathFor, blogPath(DEFAULT_LANG))),
  });
  // With a single topic this page repeats the blog index, so it stays out of search results
  return topicIndexed(lang, topic.id) ? meta : { ...meta, robots: { index: false, follow: true } };
}

export default async function TopicPage(props: Props) {
  const { lang, topic } = await load(props);
  const dict = getDictionary(lang);
  const path = topicPath(lang, topic.id);
  const sections = topicSections(lang, topic.id);
  const posts = sections.flatMap((s) => s.groups.flatMap((g) => g.posts));
  const switcherPaths = Object.fromEntries(
    LANGS.map((l) => [l, l === lang || topicIndexed(l, topic.id) ? topicPath(l, topic.id) : blogPath(l)]),
  ) as Record<Lang, string>;
  const dateFmt = new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: "long", timeZone: "UTC" });

  return (
    <>
      <a href="#main" className="blog-skip">{dict.nav.skip}</a>
      <BlogHeader lang={lang} dict={dict} switcherPaths={switcherPaths} />
      <main id="main" className="blog-main">
        <a href={blogPath(lang)} className="blog-back">
          <span className="blog-arrow" aria-hidden="true">→</span>
          {dict.article.back}
        </a>
        <h1 className="blog-h1 blog-topic-h1"><BidiText lang={lang}>{topic.heading[lang]}</BidiText></h1>
        <p className="blog-lead"><BidiText lang={lang}>{topic.lead[lang]}</BidiText></p>

        {/* Jump links, useful once the topic covers several countries */}
        {sections.length > 1 && (
          <nav aria-label={topic.name[lang]} className="blog-topic-nav">
            <ul className="blog-chips">
              {sections.map((s) => (
                <li key={s.country}><a className="blog-chip blog-chip-link" href={`#${s.country}`}>{s.name}</a></li>
              ))}
            </ul>
          </nav>
        )}

        {sections.map((section) => {
          // Country > series > post, or series > post when the topic has no countries
          const GroupTitle = section.name ? "h3" : "h2";
          return (
            <section key={section.country ?? topic.id} id={section.country ?? undefined} className="blog-topic-section">
              {section.name && <h2 className="blog-topic-country"><BidiText lang={lang}>{section.name}</BidiText></h2>}
              {section.groups.map((group) => {
                const CardTitle = section.name ? "h4" : "h3";
                return (
                  <div key={group.id}>
                    <GroupTitle className="blog-section-title">
                      <BidiText lang={lang}>{group.title ?? (section.groups.length > 1 ? dict.topics.more : dict.landing.allGuides)}</BidiText>
                    </GroupTitle>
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
                              <CardTitle><BidiText lang={lang}>{translation.title}</BidiText></CardTitle>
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
                );
              })}
            </section>
          );
        })}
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
            items: posts.map(({ translation }) => ({ name: translation.title, path: articlePath(lang, translation.slug) })),
          }),
        ]}
      />
    </>
  );
}

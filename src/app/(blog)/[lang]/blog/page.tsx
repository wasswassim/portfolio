import type { Metadata } from "next";
import { LANGS, DEFAULT_LANG, type Lang } from "@/lib/i18n/config";
import { langStaticParams, toLang, type LangPageProps as Props } from "@/lib/i18n/params";
import { getDictionary } from "@/lib/i18n";
import { blogPath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { langsWithArticles, liveTopics } from "@/content/articles";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/seo/site";
import { JsonLd, personLd, blogLd, breadcrumbLd, collectionPageLd } from "@/lib/seo/jsonld";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import BidiText from "@/components/blog/BidiText";
import { TopicCards } from "@/components/blog/ChoiceCards";

export const dynamicParams = false;

export function generateStaticParams() {
  return langStaticParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = toLang((await params).lang);
  const intro = getDictionary(lang).topics;
  // Only languages with articles are alternates; an empty language is kept out of the index
  const live = langsWithArticles();
  const pathFor = (l: Lang) => (live.includes(l) ? blogPath(l) : null);
  const meta = buildMetadata({
    lang,
    path: blogPath(lang),
    title: intro.seoTitle,
    description: intro.metaDescription,
    languages: languageAlternates(pathFor, preferredPath(pathFor, blogPath(DEFAULT_LANG))),
  });
  return live.includes(lang) ? meta : { ...meta, robots: { index: false, follow: true } };
}

/** Blog index: what the blog covers and one card per topic. The posts are listed on the topic and country pages. */
export default async function BlogIndexPage({ params }: Props) {
  const lang = toLang((await params).lang);
  const dict = getDictionary(lang);
  const intro = dict.topics;
  const switcherPaths = Object.fromEntries(LANGS.map((l) => [l, blogPath(l)])) as Record<Lang, string>;

  return (
    <>
      <a href="#main" className="blog-skip">{dict.nav.skip}</a>
      <BlogHeader lang={lang} dict={dict} switcherPaths={switcherPaths} />
      <main id="main" className="blog-main">
        <p className="blog-eyebrow"><BidiText lang={lang}>{dict.blogName}</BidiText></p>
        <h1 className="blog-h1 blog-topic-h1"><BidiText lang={lang}>{intro.heading}</BidiText></h1>
        <p className="blog-lead"><BidiText lang={lang}>{intro.lead}</BidiText></p>
        <TopicCards lang={lang} dict={dict} />
      </main>
      <BlogFooter lang={lang} dict={dict} />
      <JsonLd
        data={[
          personLd(),
          blogLd(lang, blogPath(lang), dict.blogName, intro.metaDescription),
          breadcrumbLd([
            { name: SITE_NAME, path: "/" },
            { name: dict.blogName, path: blogPath(lang) },
          ]),
          collectionPageLd({
            lang,
            path: blogPath(lang),
            name: intro.heading,
            description: intro.metaDescription,
            items: liveTopics(lang).map((t) => ({ name: t.name[lang], path: topicPath(lang, t.id) })),
          }),
        ]}
      />
    </>
  );
}

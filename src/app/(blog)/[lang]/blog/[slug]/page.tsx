import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, DEFAULT_LANG, LOCALE, isLang, type Lang } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { aboutPath, articlePath, blogPath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { allArticleParams, articleBySlug, formerArticleParams, multiTopic, seriesPosition, slugForFormerSlug } from "@/content/articles";
import { topicOfCategory } from "@/content/articles/topics";
import { buildMetadata } from "@/lib/seo/metadata";
import { JsonLd, personLd, blogPostingLd, breadcrumbLd, faqLd, videoLd } from "@/lib/seo/jsonld";
import { faqPairsOf, hasReferral, headingsOf, readingMinutes, sourcesOf, videosOf, wordCountOf } from "@/content/articles/blocks";
import { SITE_NAME, SITE_URL } from "@/lib/seo/site";
import BlogHeader from "@/components/blog/BlogHeader";
import BlogFooter from "@/components/blog/BlogFooter";
import BidiText from "@/components/blog/BidiText";
import GuideCard from "@/components/blog/GuideCard";
import ArticleBody from "@/components/blog/ArticleBody";
import { SeriesNav, SeriesStrip } from "@/components/blog/SeriesNav";
import QuickGuide from "@/components/blog/QuickGuide";
import NewsletterCard from "@/components/blog/NewsletterCard";
import AuthorBox from "@/components/blog/AuthorBox";
import OfferButtons from "@/components/blog/OfferButtons";
import { RatingBadge, ReviewsCarousel, ReviewsSection } from "@/components/blog/Reviews";
import SideColumn from "@/components/blog/SideColumn";
import AdSlot from "@/components/blog/AdSlot";
import { articleHasAds, inArticleAdPositions } from "@/lib/ads";

export const dynamicParams = false;

// Slugs are per-language, so params are validated (lang, slug) pairs from the registry.
// Former (renamed) slugs get a page too: it only forwards to the current URL
export function generateStaticParams() {
  return [...allArticleParams(), ...formerArticleParams()];
}

type Props = { params: Promise<{ lang: string; slug: string }> };

/** Current path when the URL uses a former slug of a post, else null. */
async function movedTo({ params }: Props): Promise<string | null> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return null;
  const current = slugForFormerSlug(lang, decodeURIComponent(slug));
  return current ? articlePath(lang, current) : null;
}

async function load({ params }: Props) {
  const { lang: raw, slug } = await params;
  if (!isLang(raw)) notFound();
  const found = articleBySlug(raw, decodeURIComponent(slug));
  if (!found) notFound();
  return { lang: raw as Lang, ...found };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const to = await movedTo(props);
  // Static export can't send a 301: the old URL points crawlers at the new one (canonical + meta refresh)
  if (to) return { robots: { index: false, follow: true }, alternates: { canonical: to } };
  const { lang, article, translation } = await load(props);
  const pathFor = (l: Lang) => {
    const t = article.translations[l];
    return t ? articlePath(l, t.slug) : null;
  };
  // x-default: the first language the article exists in (English first), else the English blog home
  const xDefault = preferredPath(pathFor, blogPath(DEFAULT_LANG));
  return buildMetadata({
    lang,
    path: articlePath(lang, translation.slug),
    title: translation.seoTitle,
    description: translation.metaDescription,
    languages: languageAlternates(pathFor, xDefault),
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    section: getDictionary(lang).categories[article.category],
    image: article.image && { ...article.image, alt: translation.imageAlt ?? translation.title },
  });
}

export default async function ArticlePage(props: Props) {
  const to = await movedTo(props);
  if (to) {
    // React hoists this meta into <head>; an instant refresh is read as a permanent redirect
    return (
      <main className="blog-main">
        <meta httpEquiv="refresh" content={`0; url=${to}`} />
        {/* Script fallback, also followed by Google; `to` is a registry path, not user input */}
        <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(to)}+location.hash)` }} />
        <p><a href={to} className="blog-back">{SITE_URL + to}</a></p>
      </main>
    );
  }
  const { lang, article, translation } = await load(props);
  const dict = getDictionary(lang);
  const path = articlePath(lang, translation.slug);
  // Equivalent page in each language, falling back to that language's blog home
  const switcherPaths = Object.fromEntries(
    LANGS.map((l) => {
      const t = article.translations[l];
      return [l, t ? articlePath(l, t.slug) : blogPath(l)];
    }),
  ) as Record<Lang, string>;
  const dateFmt = new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: "long", timeZone: "UTC" });
  const fmt = (iso: string) => dateFmt.format(new Date(iso));
  const guide = translation.guide ?? [];
  const minutes = readingMinutes(lang, "", translation.body);
  const words = wordCountOf(translation.summary, translation.body);
  const headings = headingsOf(translation.body).filter((h) => h.level === 2);
  const faq = faqLd(faqPairsOf([...translation.body, ...guide]));
  const series = seriesPosition(article, lang);
  const topic = topicOfCategory(article.category);
  const linkTopic = multiTopic(lang);
  const referral = hasReferral([...translation.body, ...guide]);
  const videos = videosOf([...translation.body, ...guide])
    .map((v) => videoLd(v))
    .filter((v): v is NonNullable<typeof v> => v !== null);

  return (
    <>
      <a href="#main" className="blog-skip">{dict.nav.skip}</a>
      <div className="blog-paper">
        <BlogHeader lang={lang} dict={dict} switcherPaths={switcherPaths} />
        <main id="main" className="blog-main blog-main--article">
          <div className="blog-article-layout">
            <article className="blog-article">
              <a href={blogPath(lang)} className="blog-back">
                <span className="blog-arrow" aria-hidden="true">→</span>
                {dict.article.back}
              </a>
              <p className="blog-eyebrow" style={{ marginBlockStart: "1.5rem" }}>
                {linkTopic && <><a href={topicPath(lang, topic.id)}>{topic.name[lang]}</a> <span aria-hidden="true">/</span> </>}
                {dict.categories[article.category]}
              </p>
              <h1 className="blog-h1">
                <BidiText lang={lang}>{translation.title}</BidiText>
              </h1>
              {translation.subtitle && (
                <p className="blog-subtitle"><BidiText lang={lang}>{translation.subtitle}</BidiText></p>
              )}
              <p className="blog-meta">
                <span>{dict.article.by} <a href={aboutPath(lang)} rel="author">{SITE_NAME}</a></span>
                <span>{dict.article.published} <time dateTime={article.publishedAt}>{fmt(article.publishedAt)}</time></span>
                <span>{dict.article.updated} <time dateTime={article.updatedAt}>{fmt(article.updatedAt)}</time></span>
                <span>{dict.article.readTime(minutes)}</span>
                {article.lastVerified && (
                  <span>{dict.article.verified} <time dateTime={article.lastVerified}>{fmt(article.lastVerified)}</time></span>
                )}
                <a href="#guide" className="blog-guide-jump">{dict.article.guide} <span aria-hidden="true">↓</span></a>
              </p>
              {series && <SeriesStrip position={series} lang={lang} dict={dict} />}
              {referral && <p className="blog-disclosure" role="note">{dict.referral.disclosure}</p>}
              <ReviewsCarousel lang={lang} />
              <QuickGuide summary={translation.summary} headings={headings} lang={lang} dict={dict} />
              <ArticleBody body={translation.body} lang={lang} dict={dict} adPositions={inArticleAdPositions(article.id, translation.body, words)} />
              {/* End-of-post in-article ad, after the last block and before the "Next step" card */}
              {articleHasAds(article.id) && <AdSlot kind="inArticle" />}
              {series && <SeriesNav position={series} lang={lang} dict={dict} />}
              <AuthorBox lang={lang} />
              <NewsletterCard lang={lang} dict={dict} idPrefix="newsletter-end" className="blog-newsletter--end" />
              {!article.lastVerified && <p className="blog-unverified">{dict.article.notVerified}</p>}
            </article>
            <SideColumn>
              <RatingBadge lang={lang} />
              <GuideCard summary={translation.summary} headings={headings} guide={guide} lang={lang} dict={dict} />
              <OfferButtons lang={lang} dict={dict} topicId={topic.id} />
              <NewsletterCard lang={lang} dict={dict} idPrefix="newsletter-side" className="blog-newsletter--side" />
              {articleHasAds(article.id) && <AdSlot kind="side" />}
            </SideColumn>
          </div>
          <ReviewsSection lang={lang} path={path} />
        </main>
        <BlogFooter lang={lang} dict={dict} />
      </div>
      <JsonLd
        data={[
          personLd(),
          blogPostingLd({
            lang,
            path,
            headline: translation.subtitle ? `${translation.title}: ${translation.subtitle}` : translation.title,
            description: translation.metaDescription,
            abstract: translation.summary,
            image: article.image,
            keywords: translation.keywords,
            section: dict.categories[article.category],
            wordCount: wordCountOf(translation.summary, [...translation.body, ...guide]),
            minutes,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
            series: series && {
              name: series.series.title[lang],
              hubPath: articlePath(lang, series.hub.translation.slug),
              position: series.part,
            },
            citations: sourcesOf([...translation.body, ...guide]),
          }),
          breadcrumbLd([
            { name: SITE_NAME, path: "/" },
            { name: dict.blogName, path: blogPath(lang) },
            ...(linkTopic ? [{ name: topic.name[lang], path: topicPath(lang, topic.id) }] : []),
            // Parts after the first sit under their series hub
            ...(series && series.part > 1
              ? [{ name: series.hub.translation.title, path: articlePath(lang, series.hub.translation.slug) }]
              : []),
            { name: translation.title, path },
          ]),
          ...(faq ? [faq] : []),
          ...videos,
        ]}
      />
    </>
  );
}

import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/i18n/config";
import { aboutPath, articlePath, blogPath, countryPath, homePath, languageAlternates, preferredPath, topicPath } from "@/lib/i18n/routes";
import { ARTICLES, articlesForCountry, articlesForTopic, langsWithArticles } from "@/content/articles";
import { COUNTRIES, EUROPE_TOPIC, TOPICS, type CountryId } from "@/content/articles/topics";
import { absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const abs = (path: string) => absoluteUrl(path);
  const absAll = (map: Record<string, string>) =>
    Object.fromEntries(Object.entries(map).map(([k, v]) => [k, abs(v)]));

  const latestUpdate = ARTICLES.map((a) => a.updatedAt).sort().at(-1);

  const entries: MetadataRoute.Sitemap = [{ url: abs(homePath()) }, { url: abs("/stack/") }, { url: abs("/links/") }];

  const live = langsWithArticles();
  const landingFor = (l: (typeof LANGS)[number]) => (live.includes(l) ? blogPath(l) : null);
  const landingAlternates = absAll(languageAlternates(landingFor, preferredPath(landingFor, blogPath("en"))));
  for (const lang of live) {
    entries.push({
      url: abs(blogPath(lang)),
      lastModified: latestUpdate,
      alternates: { languages: landingAlternates },
    });
  }

  // Topic pages with posts
  for (const topic of TOPICS) {
    const pathFor = (l: (typeof LANGS)[number]) => (articlesForTopic(l, topic.id).length > 0 ? topicPath(l, topic.id) : null);
    const languages = absAll(languageAlternates(pathFor, preferredPath(pathFor, blogPath("en"))));
    for (const lang of LANGS) {
      const path = pathFor(lang);
      if (!path) continue;
      const lastModified = articlesForTopic(lang, topic.id).map(({ article }) => article.updatedAt).sort().at(-1);
      entries.push({ url: abs(path), lastModified, alternates: { languages } });
    }
  }

  // Country pages of the Europe topic
  for (const country of Object.keys(COUNTRIES) as CountryId[]) {
    const pathFor = (l: (typeof LANGS)[number]) =>
      articlesForCountry(l, country).length > 0 ? countryPath(l, EUROPE_TOPIC, country) : null;
    const languages = absAll(languageAlternates(pathFor, preferredPath(pathFor, blogPath("en"))));
    for (const lang of LANGS) {
      const path = pathFor(lang);
      if (!path) continue;
      const lastModified = articlesForCountry(lang, country).map(({ article }) => article.updatedAt).sort().at(-1);
      entries.push({ url: abs(path), lastModified, alternates: { languages } });
    }
  }

  // Author page (E-E-A-T): every byline links to it
  const aboutAlternates = absAll(languageAlternates(aboutPath, aboutPath("en")));
  for (const lang of LANGS) entries.push({ url: abs(aboutPath(lang)), alternates: { languages: aboutAlternates } });

  for (const article of ARTICLES) {
    const pathFor = (l: (typeof LANGS)[number]) => {
      const t = article.translations[l];
      return t ? articlePath(l, t.slug) : null;
    };
    const xDefault = preferredPath(pathFor, blogPath("en"));
    const languages = absAll(languageAlternates(pathFor, xDefault));
    for (const lang of LANGS) {
      const t = article.translations[lang];
      if (!t) continue;
      entries.push({
        url: abs(articlePath(lang, t.slug)),
        lastModified: article.updatedAt,
        alternates: { languages },
      });
    }
  }
  return entries;
}

import { LANGS, type Lang } from "./config";

// Every URL ends in "/" because next.config.ts sets trailingSlash: true.
export const homePath = (): string => "/";
export const blogPath = (lang: Lang): string => `/${lang}/blog/`;
export const articlePath = (lang: Lang, slug: string): string => `/${lang}/blog/${slug}/`;
/** Topic page, e.g. /fr/blog/topic/crypto/ (topic ids are in src/content/articles/topics.ts) */
export const topicPath = (lang: Lang, topicId: string): string => `/${lang}/blog/topic/${topicId}/`;
/** Country page of the Europe topic, e.g. /fr/blog/topic/study-work-europe/italy/ */
export const countryPath = (lang: Lang, topicId: string, country: string): string => `${topicPath(lang, topicId)}${country}/`;
export const aboutPath = (lang: Lang): string => `/${lang}/about/`;

/** hreflang map ("en" | "fr" | "ar" | "x-default") from a per-language path builder. */
export function languageAlternates(
  pathFor: (lang: Lang) => string | null,
  xDefault: string,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of LANGS) {
    const path = pathFor(lang);
    if (path) out[lang] = path;
  }
  out["x-default"] = xDefault;
  return out;
}

/** x-default for an article: the first language it exists in (en, fr, ar order), else the fallback. */
export function preferredPath(pathFor: (lang: Lang) => string | null, fallback: string): string {
  for (const lang of LANGS) {
    const path = pathFor(lang);
    if (path) return path;
  }
  return fallback;
}

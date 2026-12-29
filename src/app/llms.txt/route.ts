import { LANGS, type Lang } from "@/lib/i18n/config";
import { articlePath, blogPath, countryPath, topicPath } from "@/lib/i18n/routes";
import { langsWithArticles, liveTopics, topicSections } from "@/content/articles";
import { getDictionary } from "@/lib/i18n";
import { AUTHOR, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain-Markdown map of the site for language models, built from the
// same article data as the pages, so it never drifts. One section per language, posts grouped by topic, country and series.
const LANG_NAME: Record<Lang, string> = { en: "English", fr: "Français", ar: "العربية" };

function section(lang: Lang): string {
  const lines: string[] = [`## ${LANG_NAME[lang]}: ${absoluteUrl(blogPath(lang))}`];
  for (const topic of liveTopics(lang)) {
    lines.push("", `### ${topic.name[lang]}: ${absoluteUrl(topicPath(lang, topic.id))}`);
    const sections = topicSections(lang, topic.id);
    for (const { country, name, groups } of sections) {
      if (country) lines.push("", `${name}: ${absoluteUrl(countryPath(lang, topic.id, country))}`);
      for (const { title, posts } of groups) {
        const label = title ?? getDictionary(lang).topics.more;
        lines.push("", `#### ${name ? `${name}: ` : ""}${label}`, "");
        for (const { translation } of posts) {
          const heading = translation.subtitle ? `${translation.title}: ${translation.subtitle}` : translation.title;
          lines.push(`- [${heading}](${absoluteUrl(articlePath(lang, translation.slug))}): ${translation.summary}`);
        }
      }
    }
  }
  return lines.join("\n");
}

export function GET() {
  const live = LANGS.filter((l) => langsWithArticles().includes(l));
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${AUTHOR.description} Guides are written in Arabic, French and English, with each fact checked against an official source and dated.`,
    "",
    `Author: ${SITE_NAME}, ${AUTHOR.jobTitle} (${SITE_URL}). Each guide lists its official sources at the end and shows when it was last verified.`,
    "",
    "## Work with me",
    "",
    `- [Homepage](${SITE_URL}/): who I am, my projects (current project: Quran Edits, an AI studio for Quran recitation videos) and how we can work together: web and app design, e-commerce product pages, campaign analysis, Meta and TikTok ads, SEO, AEO and GEO, agentic AI automation and partnerships.`,
    `- [My stack](${SITE_URL}/stack/): the AI, development, design and marketing tools and the devices I work with.`,
    "",
    ...live.map(section),
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

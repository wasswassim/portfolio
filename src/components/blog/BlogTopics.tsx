import type { Lang } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { topicPath } from "@/lib/i18n/routes";
import { articlesForTopic, liveTopics, multiTopic } from "@/content/articles";
import BidiText from "./BidiText";

/** "Browse by topic" on the blog index: one card per topic that has posts. Hidden while there is only one topic. */
export default function BlogTopics({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  if (!multiTopic(lang)) return null;
  return (
    <section aria-labelledby="blog-topics-title">
      <h2 id="blog-topics-title" className="blog-section-title"><BidiText lang={lang}>{dict.topics.title}</BidiText></h2>
      <ul className="blog-list blog-cards">
        {liveTopics(lang).map((topic) => (
          <li key={topic.id} className="blog-card">
            <a href={topicPath(lang, topic.id)}>
              <h3><BidiText lang={lang}>{topic.name[lang]}</BidiText></h3>
              <p><BidiText lang={lang}>{topic.lead[lang]}</BidiText></p>
              <span className="blog-meta">
                {dict.topics.guides(articlesForTopic(lang, topic.id).length)} <span className="blog-arrow" aria-hidden="true">→</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { countryPath, topicPath } from "@/lib/i18n/routes";
import { articlesForCountry, articlesForTopic } from "@/content/articles";
import { COUNTRIES, COUNTRY_LEADS, EUROPE_TOPIC, TOPICS, type CountryId, type TopicId } from "@/content/articles/topics";
import BidiText from "./BidiText";

type Choice = { id: string; name: string; text: string; href: string; count: number; icon?: ReactNode };

const ICONS: Record<TopicId, ReactNode> = {
  "study-work-europe": <><path d="M2 9.5 12 5l10 4.5L12 14 2 9.5Z" /><path d="M6 11.5V16c0 1.2 2.7 2.5 6 2.5s6-1.3 6-2.5v-4.5M22 9.5V15" /></>,
  crypto: <><circle cx="12" cy="12" r="9.5" /><path d="M9.5 7.5v9M9.5 7.5h3.6a2.2 2.2 0 0 1 0 4.4H9.5h4.1a2.3 2.3 0 0 1 0 4.6H9.5M11 5.8v1.7M13 5.8v1.7M11 16.5v1.7M13 16.5v1.7" /></>,
  "ai-app-development": <><path d="m8 8-4.5 4L8 16M16 8l4.5 4L16 16M13.5 5.5l-3 13" /></>,
};

/** Big cards to choose from. A choice without posts yet is shown as "coming soon", without a link. */
function ChoiceCards({ lang, dict, title, choices }: { lang: Lang; dict: Dictionary; title: string; choices: Choice[] }) {
  return (
    <section aria-labelledby="blog-choices-title">
      <h2 id="blog-choices-title" className="blog-section-title"><BidiText lang={lang}>{title}</BidiText></h2>
      <ul className="blog-list blog-cards blog-choices">
        {choices.map((c) => {
          const body = (
            <>
              {c.icon && (
                <svg className="blog-choice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {c.icon}
                </svg>
              )}
              <h3><BidiText lang={lang}>{c.name}</BidiText></h3>
              <p><BidiText lang={lang}>{c.text}</BidiText></p>
              <span className="blog-meta">
                {c.count > 0 ? <>{dict.topics.guides(c.count)} <span className="blog-arrow" aria-hidden="true">→</span></> : dict.topics.soon}
              </span>
            </>
          );
          return (
            <li key={c.id} className="blog-card">
              {c.count > 0 ? <a href={c.href}>{body}</a> : <div className="blog-choice-soon">{body}</div>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The blog's topics, on the blog index. */
export function TopicCards({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  return (
    <ChoiceCards
      lang={lang}
      dict={dict}
      title={dict.topics.title}
      choices={TOPICS.map((t) => ({
        id: t.id, name: t.name[lang], text: t.lead[lang], href: topicPath(lang, t.id),
        count: articlesForTopic(lang, t.id).length, icon: ICONS[t.id],
      }))}
    />
  );
}

/** The countries of the Europe topic, on its page. */
export function CountryCards({ lang, dict }: { lang: Lang; dict: Dictionary }) {
  return (
    <ChoiceCards
      lang={lang}
      dict={dict}
      title={dict.topics.country}
      choices={(Object.keys(COUNTRIES) as CountryId[]).map((c) => ({
        id: c, name: COUNTRIES[c][lang], text: COUNTRY_LEADS[c][lang], href: countryPath(lang, EUROPE_TOPIC, c),
        count: articlesForCountry(lang, c).length,
      }))}
    />
  );
}

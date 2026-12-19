import type { Article, CollectionPage, ProfilePage, WithContext } from "schema-dts";
import { siteConfig } from "@/lib/config/site";
import { canonicalUrl } from "@/lib/seo/metadata";
import { FOUNDER_ID, ORG_ID, SOFTWARE_ID, WEBSITE_ID, founderSchema } from "@/lib/seo/schemas";
import { ogImageForPath } from "@/lib/seo/og-cards";
import {
  GUIDES_HUB,
  POSTS_BY_DATE,
  guideWordCount,
  plainText,
  postKind,
  topicOf,
  topicPath,
  type Guide,
  type Topic,
} from "@/content/guides";
import { authorBio, authorPath } from "@/content/guides/author";
import { checkedOn, type Comparison } from "@/content/compare";

/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * The byline on every guide and comparison: the founder as a Person when the
 * brand names one (Google prefers a named author), else the team.
 */
const AUTHOR = (founderSchema() ?? {
  "@type": "Organization",
  name: `${siteConfig.name} team`,
  url: `${siteConfig.url}/about`,
  parentOrganization: { "@id": ORG_ID },
}) as any;

function imageFor(path: string): string {
  return `${siteConfig.url}${ogImageForPath(path) ?? siteConfig.ogImage}`;
}

/**
 * One post: a guide as an Article, a news post as a BlogPosting. The URL is
 * the canonical for `locale`: the /ur URL for a guide with an Urdu copy, else
 * the English one (an untranslated /ur or /ar copy canonicalises to it).
 */
export function guideArticleSchema(guide: Guide, locale: string): WithContext<Article> {
  const path = `/guides/${guide.slug}`;
  const url = canonicalUrl(path, locale);
  return {
    "@context": "https://schema.org",
    // schema-dts types BlogPosting as a subtype; the shape is the same.
    "@type": (postKind(guide) === "news" ? "BlogPosting" : "Article") as "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.seoDescription,
    abstract: plainText(guide.shortAnswer),
    url,
    mainEntityOfPage: url,
    image: imageFor(path),
    // The language the reader gets at `url`: Urdu on an Urdu guide's /ur URL.
    inLanguage: url.includes("/ur/") ? "ur" : "en",
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    author: AUTHOR,
    publisher: { "@id": ORG_ID } as any,
    isPartOf: { "@id": WEBSITE_ID } as any,
    articleSection: topicOf(guide).name,
    keywords: guide.keywords.join(", "),
    wordCount: guideWordCount(guide),
    // Official sources the guide relies on (laws, deadlines, penalties).
    ...(guide.sources?.length
      ? {
          citation: guide.sources.map((s) => ({
            "@type": "CreativeWork",
            name: s.label,
            url: s.url,
            publisher: { "@type": "Organization", name: s.publisher },
          })) as any,
        }
      : {}),
  };
}

/**
 * One comparison page as an Article: same byline as the guides, dated by the
 * day its competitor facts were checked, citing the competitor pages those
 * facts came from (SEO audit 4 Nov 2026). English only, like the guides.
 */
export function comparisonArticleSchema(c: Comparison, locale: string): WithContext<Article> {
  const path = `/compare/${c.slug}`;
  const url = canonicalUrl(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: c.hero.h1,
    description: c.seo.description,
    url,
    mainEntityOfPage: url,
    image: imageFor(path),
    inLanguage: "en",
    datePublished: checkedOn(c).iso,
    dateModified: checkedOn(c).iso,
    author: AUTHOR,
    publisher: { "@id": ORG_ID } as any,
    isPartOf: { "@id": WEBSITE_ID } as any,
    keywords: c.seo.keywords.join(", "),
    about: { "@id": SOFTWARE_ID } as any,
    ...(c.sources.length
      ? {
          citation: c.sources.map((s) => ({
            "@type": "CreativeWork",
            name: s.label,
            url: s.url,
          })) as any,
        }
      : {}),
  };
}

/** The /guides hub (the blog) as a CollectionPage listing every post, newest first. */
export function guidesHubSchema(locale: string): WithContext<CollectionPage> {
  const url = canonicalUrl(GUIDES_HUB.path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: GUIDES_HUB.title,
    description: GUIDES_HUB.seoDescription,
    url,
    inLanguage: "en",
    image: imageFor(GUIDES_HUB.path),
    isPartOf: { "@id": WEBSITE_ID } as any,
    publisher: { "@id": ORG_ID } as any,
    dateModified: GUIDES_HUB.updated,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: POSTS_BY_DATE.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: canonicalUrl(`/guides/${g.slug}`, locale),
        name: g.title,
      })),
    } as any,
  };
}

/** One blog category page as a CollectionPage of its posts. */
export function topicSchema(
  topic: Topic,
  posts: readonly Guide[],
  locale: string
): WithContext<CollectionPage> {
  const url = canonicalUrl(topicPath(topic), locale);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    name: topic.name,
    description: topic.seoDescription,
    url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID } as any,
    publisher: { "@id": ORG_ID } as any,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: canonicalUrl(`/guides/${g.slug}`, locale),
        name: g.title,
      })),
    } as any,
  };
}

/** The author page as a ProfilePage about the founder (same @id as everywhere). */
export function authorProfileSchema(locale: string): WithContext<ProfilePage> | null {
  const path = authorPath();
  const person = founderSchema();
  if (!path || !person) return null;
  const url = canonicalUrl(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID } as any,
    mainEntity: {
      ...person,
      "@id": FOUNDER_ID,
      description: authorBio()[0],
    } as any,
    hasPart: POSTS_BY_DATE.map((g) => ({
      "@type": postKind(g) === "news" ? "BlogPosting" : "Article",
      headline: g.title,
      url: canonicalUrl(`/guides/${g.slug}`, locale),
      datePublished: g.datePublished,
    })) as any,
  };
}

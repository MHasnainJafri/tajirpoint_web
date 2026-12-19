import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/marketing/guides/PostCard";
import { TopicNav } from "@/components/marketing/guides/TopicNav";
import {
  GUIDES_HUB,
  TOPICS_WITH_POSTS,
  getTopic,
  postsInTopic,
  topicPath,
  withBlogAlternates,
} from "@/content/guides";
import { topicSchema } from "@/lib/marketing/guide-schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { pageBreadcrumbs } from "@/lib/seo/schemas";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

export const dynamicParams = false;

/** Only categories with at least one post get a page. */
export function generateStaticParams() {
  return TOPICS_WITH_POSTS.map((t) => ({ topic: t.slug }));
}

type Params = Promise<{ locale: string; topic: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return withBlogAlternates(
    buildMetadata({
      title: topic.seoTitle,
      description: topic.seoDescription,
      path: topicPath(topic),
      locale,
    })
  );
}

export default async function TopicPage({ params }: { params: Params }) {
  const { locale, topic: slug } = await params;
  setRequestLocale(locale);
  assertPageShown(GUIDES_HUB.path);
  const topic = getTopic(slug);
  if (!topic) notFound();
  const posts = postsInTopic(topic.slug).filter((g) => isPageShown(`/guides/${g.slug}`));
  if (posts.length === 0) notFound();

  return (
    <div lang={locale === "en" ? undefined : "en"} dir={locale === "en" ? undefined : "ltr"}>
      <JsonLd
        schema={[
          topicSchema(topic, posts, locale),
          pageBreadcrumbs(locale, [
            ["Blog", GUIDES_HUB.path],
            [topic.name, topicPath(topic)],
          ]),
        ]}
      />

      <div className="mx-auto max-w-[1180px] px-4 pb-[90px] md:px-6" style={{ overflowX: "clip" }}>
        <nav aria-label="Breadcrumb" className="pt-5 text-[12.5px] text-[var(--color-muted)]">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/"
                className="max-md:inline-flex max-md:min-h-[44px] max-md:items-center hover:text-[var(--color-ink)]"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={GUIDES_HUB.path}
                className="max-md:inline-flex max-md:min-h-[44px] max-md:items-center hover:text-[var(--color-ink)]"
              >
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-[var(--color-ink)]">
              {topic.name}
            </li>
          </ol>
        </nav>

        <header className="max-w-[760px] pb-[clamp(24px,4vw,36px)] pt-[clamp(24px,4vw,48px)]">
          <div className="eyebrow">
            Blog · {posts.length} {posts.length === 1 ? "post" : "posts"}
          </div>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,48px)] font-extrabold leading-[1.08] tracking-[-0.035em] text-balance">
            {topic.name}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[17px] leading-[1.6] text-[var(--color-body)]">
            {topic.intro}
          </p>
        </header>

        <TopicNav current={topic.slug} />

        <ul className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(min(100%,320px),1fr))] gap-4">
          {posts.map((g) => (
            <li key={g.slug}>
              <PostCard post={g} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

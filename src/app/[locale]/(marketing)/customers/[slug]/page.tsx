import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { StoryView } from "@/components/marketing/customers/StoryView";
import { CUSTOMER_STORIES, getCustomerStory, storyPath } from "@/content/customers";
import { buildMetadata } from "@/lib/seo/metadata";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return CUSTOMER_STORIES.filter((s) => isPageShown(storyPath(s.slug))).map((s) => ({
    slug: s.slug,
  }));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const story = getCustomerStory(slug);
  if (!story || !isPageShown(storyPath(story.slug))) return {};
  return buildMetadata({
    title: story.seo.title,
    description: story.seo.description,
    path: storyPath(story.slug),
    locale,
    keywords: story.seo.keywords,
  });
}

export default async function CustomerStoryPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  assertPageShown(storyPath(slug));
  const story = getCustomerStory(slug);
  if (!story) notFound();
  return <StoryView story={story} locale={locale} />;
}

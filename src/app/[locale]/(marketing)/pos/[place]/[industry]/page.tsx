import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { IndustryView } from "@/components/marketing/industries/IndustryView";
import { INDUSTRY_PAGES, getIndustryPage, industryPath } from "@/content/industries";
import { getAddonCatalogue } from "@/lib/marketing/addons";
import { buildMetadata } from "@/lib/seo/metadata";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

/** Only the listed pages exist; anything else is a 404, not a render. */
export const dynamicParams = false;

// Add-on statuses come from the backend catalogue (same 10 minutes as the
// location pages; segment config must be a literal).
export const revalidate = 600;

export function generateStaticParams() {
  return INDUSTRY_PAGES.filter((p) => isPageShown(industryPath(p))).map((p) => ({
    place: p.place,
    industry: p.slug,
  }));
}

type Params = Promise<{ locale: string; place: string; industry: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, place, industry } = await params;
  const page = getIndustryPage(place, industry);
  if (!page) return {};
  return buildMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: industryPath(page),
    locale,
    keywords: page.seo.keywords,
  });
}

export default async function IndustryPageRoute({ params }: { params: Params }) {
  const { locale, place, industry } = await params;
  setRequestLocale(locale);
  const page = getIndustryPage(place, industry);
  if (!page) notFound();
  // Left out of builds for another market (src/lib/config/pages.ts: /pos is Pakistan-only).
  assertPageShown(industryPath(page));

  const { addons } = await getAddonCatalogue();
  const bySlug = new Map(addons.map((a) => [a.slug, a]));

  return <IndustryView page={page} locale={locale} addons={bySlug} />;
}

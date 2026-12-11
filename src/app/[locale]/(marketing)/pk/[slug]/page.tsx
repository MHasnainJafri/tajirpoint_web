import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LocationView } from "@/components/marketing/locations/LocationView";
import { IndustryView } from "@/components/marketing/industries/IndustryView";
import { LOCATIONS, getLocation, locationPath, type LocationPage } from "@/content/locations";
import {
  INDUSTRY_PAGES,
  getIndustryPage,
  industryPath,
  type IndustryPage,
} from "@/content/industries";
import { getAddonCatalogue } from "@/lib/marketing/addons";
import { buildMetadata } from "@/lib/seo/metadata";
import { assertPageShown, isPageShown } from "@/lib/config/pages";

/**
 * Everything under Tajir Point Pakistan: a province or city (/pk/lahore,
 * /pk/punjab) or one kind of business (/pk/restaurants). Both lists share the
 * one /pk/<slug> space; their slugs never overlap (checked below at build).
 * Were /pos/<place> and /pos/pakistan/<industry> until 12 Dec 2026.
 */
export const dynamicParams = false;

// Add-on statuses come from the backend catalogue (same 10 minutes as
// ADDON_REVALIDATE; segment config must be a literal).
export const revalidate = 600;

const PK_PLACES = LOCATIONS.filter(
  (l) => l.kind !== "country" && locationPath(l.slug) === `/pk/${l.slug}`
);
const PK_INDUSTRIES = INDUSTRY_PAGES.filter((p) => p.place === "pakistan");

type Hit = { industry: IndustryPage } | { place: LocationPage };

function resolve(slug: string): Hit | undefined {
  const industry = getIndustryPage("pakistan", slug);
  if (industry) return { industry };
  const place = PK_PLACES.find((l) => l.slug === slug);
  const page = place && getLocation(place.slug);
  return page ? { place: page } : undefined;
}

export function generateStaticParams() {
  const slugs = [...PK_PLACES.map((l) => l.slug), ...PK_INDUSTRIES.map((p) => p.slug)];
  if (new Set(slugs).size !== slugs.length) {
    throw new Error("/pk/<slug>: a place and an industry share a slug");
  }
  return slugs.filter((slug) => isPageShown(`/pk/${slug}`)).map((slug) => ({ slug }));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const hit = resolve(slug);
  if (!hit) return {};
  const page = "industry" in hit ? hit.industry : hit.place;
  return buildMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: "industry" in hit ? industryPath(hit.industry) : locationPath(hit.place.slug),
    locale,
    keywords: page.seo.keywords,
  });
}

export default async function PakistanSubPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const hit = resolve(slug);
  if (!hit) notFound();
  // Left out of builds for another market (src/lib/config/pages.ts).
  assertPageShown(`/pk/${slug}`);

  const { addons } = await getAddonCatalogue();
  const bySlug = new Map(addons.map((a) => [a.slug, a]));

  return "industry" in hit ? (
    <IndustryView page={hit.industry} locale={locale} addons={bySlug} />
  ) : (
    <LocationView page={hit.place} locale={locale} addons={bySlug} />
  );
}

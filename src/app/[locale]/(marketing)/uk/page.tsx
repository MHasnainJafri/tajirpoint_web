import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LocationView } from "@/components/marketing/locations/LocationView";
import { getLocation, locationPath } from "@/content/locations";
import { getAddonCatalogue } from "@/lib/marketing/addons";
import { buildMetadata } from "@/lib/seo/metadata";
import { assertPageShown } from "@/lib/config/pages";

/**
 * The UK page (/uk). Was /pos/uk until 12 Dec 2026 (301 in next.config.ts).
 */
export const revalidate = 600;

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const page = getLocation("uk");
  if (!page) return {};
  return buildMetadata({
    title: page.seo.title,
    description: page.seo.description,
    path: locationPath(page.slug),
    locale,
    keywords: page.seo.keywords,
  });
}

export default async function UkPage({ params }: { params: Params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  assertPageShown("/uk");
  const page = getLocation("uk");
  if (!page) notFound();

  const { addons } = await getAddonCatalogue();
  const bySlug = new Map(addons.map((a) => [a.slug, a]));

  return <LocationView page={page} locale={locale} addons={bySlug} />;
}

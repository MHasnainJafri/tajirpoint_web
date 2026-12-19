import { BRAND_NAME, brand } from "@/lib/config/brand";

/**
 * The blog's author page (/authors/<slug>): the founder, who signs every
 * guide, comparison and news post. No founder in this brand's build → no page.
 * A photo can be added at /public/media/authors/<slug>.webp later (owner).
 */
export function authorSlug(): string | null {
  if (!brand.founderName) return null;
  return brand.founderName
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function authorPath(): string | null {
  const slug = authorSlug();
  return slug ? `/authors/${slug}` : null;
}

/** Only facts already published elsewhere on the site (About page, brand.ts). */
export function authorBio(): string[] {
  return [
    `${brand.founderName} is the ${brand.founderTitle.toLowerCase()} of ${BRAND_NAME}, which started in March 2025 in ${brand.city} to give small and medium businesses one place to run the day: the counter, stock, customer credit (khata), online orders and deliveries.`,
    `${brand.founderName} writes and checks the guides, comparisons and product news on this blog. Guides that mention a law, deadline or penalty link to the official source and say when it was checked, and anything not yet released is marked "coming soon".`,
  ];
}

export function authorInitials(): string {
  return (brand.founderName || BRAND_NAME)
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

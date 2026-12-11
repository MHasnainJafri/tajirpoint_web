import type { IndustryPage } from "./types";
import { INDUSTRY_SLUGS } from "./types";
import { locationPath } from "@/content/locations";
import restaurants from "./restaurants-pakistan";
import laptopShops from "./laptop-shops-pakistan";
import mobileShops from "./mobile-shops-pakistan";

export type * from "./types";
export { INDUSTRY_SLUGS } from "./types";

/** Every industry page, in the order hubs list them. */
export const INDUSTRY_PAGES: readonly IndustryPage[] = [restaurants, laptopShops, mobileShops];

export function industryPath(page: Pick<IndustryPage, "place" | "slug">): string {
  return `${locationPath(page.place)}/${page.slug}`;
}

export function getIndustryPage(place: string, slug: string): IndustryPage | undefined {
  return INDUSTRY_PAGES.find((p) => p.place === place && p.slug === slug);
}

/** The industry pages under one location page (shown on that page). */
export function industriesFor(place: string): IndustryPage[] {
  return INDUSTRY_PAGES.filter((p) => p.place === place);
}

export function isIndustrySlug(value: string): boolean {
  return (INDUSTRY_SLUGS as readonly string[]).includes(value);
}

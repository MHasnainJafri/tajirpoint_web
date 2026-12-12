import type { BrandMarkId } from "@/components/marketing/BrandMarks";
import type { BusinessSlug } from "@/lib/marketing/businesses";

/**
 * Location pages (hub /pos; markets /pk, /uk; Pakistani places /pk/<place>).
 *
 * These are NOT "swap the city name" doorway pages. Each page carries what is
 * actually different for a shop there: the currency, which tax authority
 * applies and whether TajirPoint connects to it (honestly — most do not yet),
 * the payment methods people use and the live status of our add-ons for them,
 * the kinds of business common there, and a local FAQ.
 *
 * Rules for anyone editing these files:
 *  - Every product claim must be true in the backend today (or already on the
 *    live site). Say "coming soon" or "not connected" when that is the truth.
 *  - No addresses, offices, customers, reviews, counters or prices. We publish
 *    no street address, so there is no LocalBusiness markup on these pages.
 *  - Add-on statuses are NOT written into the copy: list the add-on slug in an
 *    `addons` block and the page shows the backend's live status badge. A
 *    FAQ answer that must name a status is a function of `status(slug)`.
 */

export const LOCATION_SLUGS = [
  "pakistan",
  "punjab",
  "sindh",
  "khyber-pakhtunkhwa",
  "lahore",
  "karachi",
  "islamabad-rawalpindi",
  "faisalabad",
  "peshawar",
  "sialkot",
  "uk",
] as const;

export type LocationSlug = (typeof LOCATION_SLUGS)[number];

/** Site locales the footer and hub labels are written in. */
export type LabelLocale = "en" | "ur" | "ar";

export interface LocationFact {
  label: string;
  value: string;
}

/** How far TajirPoint goes with one tax authority, when it is not an add-on. */
export type SupportTone = "ready" | "partial" | "no";

export interface TaxRow {
  /** Short name as people say it: "FBR", "PRA", "HMRC". */
  short: string;
  /** Full name: "Federal Board of Revenue". */
  name: string;
  /** What it taxes for a business here, in one line. */
  covers: string;
  /** When set, our status is this add-on's live status from the backend. */
  addon?: string;
  /** Otherwise a fixed, honest status. */
  ours?: { tone: SupportTone; label: string };
  /** What that means for the owner, in one or two sentences. */
  note: string;
}

/** Things that work today, then add-ons shown with their live status. */
export interface AddonBlock {
  id: string;
  heading: string;
  intro: string;
  /** Works today with no add-on. */
  now: string[];
  /** Add-on slugs from the backend catalogue; unknown slugs are skipped. */
  addons: string[];
  /** Real logos of what `now` names (ways to pay), shown as a row of chips. */
  marks?: BrandMarkId[];
}

export interface LocationBusiness {
  slug: BusinessSlug;
  /** Why this kind of business here, in one sentence. */
  why: string;
}

export interface LocationSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  /** Real logos of what the section names, shown under the text. */
  marks?: { label: string; ids: BrandMarkId[] };
}

/** `status("fbr-integration")` → "coming soon", "available now", … */
export type StatusPhrase = (slug: string) => string;

export interface LocationFaq {
  q: string;
  a: string | ((status: StatusPhrase) => string);
}

/** An official page a tax fact on a location page comes from. */
export interface LocationSource {
  label: string;
  url: string;
  /** Who publishes it, e.g. "PRA". */
  publisher: string;
}

/** A city page linked from its province page, with why it has a page of its own. */
export interface LocationCity {
  slug: LocationSlug;
  why: string;
}

export interface LocationPage {
  slug: LocationSlug;
  /**
   * "province" pages (SEO audit 4 Nov 2026, content plan item 17) group a
   * province's cities by the tax authority they share, so smaller cities get
   * a section there instead of a thin page of their own.
   */
  kind: "country" | "province" | "city";
  /** ISO 3166-1 alpha-2. */
  countryCode: "PK" | "GB";
  /** The page above this one in the breadcrumb trail: a province or the country. */
  parent?: LocationSlug;
  /** Name in English, as used in headings: "Lahore". */
  name: string;
  /** Footer and hub link label per site locale. */
  label: Record<LabelLocale, string>;
  /** One line for the hub card and llms.txt. */
  summary: string;
  seo: { title: string; description: string; keywords: string[] };
  /** Share card (1200×630) — see src/lib/seo/og-cards.ts. */
  og: { eyebrow: string; title: string; sub: string; pills: string[] };
  hero: { eyebrow: string; headline: string; sub: string };
  facts: LocationFact[];
  tax: { heading: string; intro: string; rows: TaxRow[]; note?: string };
  blocks: AddonBlock[];
  businesses: { heading: string; intro?: string; items: LocationBusiness[] };
  sections: LocationSection[];
  /** Province pages: the city pages under it. */
  cities?: { heading: string; intro?: string; items: LocationCity[] };
  faqs: LocationFaq[];
  /** Official pages behind the tax facts, and the day we read them. */
  sources?: LocationSource[];
  checked?: { label: string; iso: string };
  cta: { headline: string; sub: string };
  related: LocationSlug[];
  /** Date the page content last changed (sitemap <lastmod>). */
  updated: string;
}

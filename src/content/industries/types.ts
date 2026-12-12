import type { BrandMarkId } from "@/components/marketing/BrandMarks";
import type { BusinessSlug } from "@/lib/marketing/businesses";
import type {
  AddonBlock,
  LocationFact,
  LocationFaq,
  LocationSection,
  LocationSlug,
  LocationSource,
  TaxRow,
} from "@/content/locations/types";

/**
 * One kind of business in one country: /pk/<industry>
 * (SEO content plan, 4 Nov 2026: "restaurant POS Pakistan", "mobile shop
 * software Pakistan"; laptop shops added by the owner on 2 Dec 2026).
 *
 * A business page (/business/<slug>) says what the product does anywhere. This
 * page says what is different for that business in that country: how the
 * trade works there, the tax authority, payments, and an honest list of what
 * we have not built yet. Same rules as the location pages (types.ts there):
 * every claim true in the backend today, no invented customers or numbers,
 * add-on statuses shown live from the catalogue.
 */

export const INDUSTRY_SLUGS = ["restaurants", "laptop-shops", "mobile-shops"] as const;
export type IndustrySlug = (typeof INDUSTRY_SLUGS)[number];

export interface IndustryFeature {
  id: string;
  title: string;
  /** One sentence: what it means for the owner. */
  benefit: string;
  bullets: string[];
  /** Real logos of what the card names, shown under the benefit. */
  marks?: { label: string; ids: BrandMarkId[] };
}

/** One step of a real walkthrough: a true screen from a demo shop. */
export interface WalkthroughStep {
  title: string;
  /** What happens on this screen, in one or two plain sentences. */
  text: string;
  image: {
    /** Under /public, named for what it shows (tajir-point-kitchen-display-…). */
    src: string;
    /** Describes the screen itself, not "screenshot". */
    alt: string;
    width: number;
    height: number;
    /** "phone" draws a narrow column; "wide" fills the card. */
    frame: "phone" | "wide";
  };
}

export interface IndustryPage {
  /** The country page this sits under. */
  place: Extract<LocationSlug, "pakistan">;
  slug: IndustrySlug;
  /** The general business page it links to for the full feature tour. */
  business: BusinessSlug;
  /** Short label for links and the breadcrumb: "Restaurants". */
  label: string;
  /** One line for hub cards and llms.txt. */
  summary: string;
  seo: { title: string; description: string; keywords: string[] };
  /** Share card (1200×630), see src/lib/seo/og-cards.ts. */
  og: { eyebrow: string; title: string; sub: string; pills: string[] };
  hero: { eyebrow: string; headline: string; sub: string };
  facts: LocationFact[];
  /**
   * One order followed across real screens (SEO plan 12 Dec 2026: show the
   * product, not only describe it). Screens come from a demo shop, never a
   * real customer's orders.
   */
  walkthrough?: { heading: string; intro?: string; steps: WalkthroughStep[] };
  features: { heading: string; intro?: string; items: IndustryFeature[] };
  tax?: { heading: string; intro: string; rows: TaxRow[]; note?: string };
  blocks?: AddonBlock[];
  sections: LocationSection[];
  /** What we have not built yet, said plainly. */
  notYet: { heading: string; intro?: string; items: string[] };
  /** A customer story (src/content/customers) to link from the page. */
  story?: { slug: string; line: string };
  faqs: LocationFaq[];
  sources?: LocationSource[];
  checked?: { label: string; iso: string };
  cta: { headline: string; sub: string };
  /** City pages to link under "In your city". */
  cities: LocationSlug[];
  /** Date the content last changed (sitemap <lastmod>). */
  updated: string;
}

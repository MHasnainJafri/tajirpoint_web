/**
 * Markets with their own home page (SEO plan 12 Dec 2026). The global site is
 * the root; a market lives under its ISO 3166-1 alpha-2 code. To add one: a
 * line here, its home page file, and its hreflang pair in MARKET_VERSIONS
 * (src/lib/seo/metadata.ts).
 */
export const COUNTRY_HOMES: Readonly<Record<string, string>> = {
  PK: "/pk",
};

/** The visitor's own choice from the footer region links ("global" | "pk"). */
export const REGION_COOKIE = "tp_region";
export const REGION_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
